/**
 * Minimal Research Provenance (v0.1.0) & DeliveryDossier / REP v1 bridge for
 * `dsh-academic-workbench`.
 *
 * Separates three normative layers without conflating them:
 * 1. Academic reporting & reproducibility (PRISMA 2020 + ICMJE 2026 Section V)
 * 2. Public-law AI synthesis labeling (GB 45438-2025)
 * 3. Private-law copyright factual proof (PRC Copyright Law 2020 Amendment:
 *    Art. 14 governs joint works / 合作作品; Art. 15 governs compilations / 汇编作品)
 *
 * Stores ONLY IDs, SHA-256 hashes, timestamps, and pointers — never raw prompts
 * or real patient records.
 */

import { createHash } from 'node:crypto'

export const PROVENANCE_SCHEMA_VERSION = '0.1.0'
export const DELIVERY_DOSSIER_SCHEMA = 'dsh-delivery-dossier-rep/1.0'

export const NON_COPYRIGHT_DISCLAIMER =
  'Public-law AI labeling fulfills regulatory transparency only and does not determine private-law copyrightability or authorship.'

export const EVIDENTIARY_SCOPE_NOTICE =
  'Orchestration and override logs record factual human choices only; they do not by themselves establish statutory originality or copyright ownership.'

const VALID_DATA_ORIGINS = new Set([
  'public_literature_metadata_only',
  'synthetic_test_samples_only',
  'mixed_public_and_synthetic',
])

const VALID_STEP_STATUSES = new Set(['pass', 'fail', 'not-run', 'unverified'])
const RECORD_ID_RE = /^prov-[a-z0-9-]+$/
const SHA256_RE = /^sha256:[0-9a-f]{64}$/

export function sha256Text(text) {
  return `sha256:${createHash('sha256').update(String(text), 'utf8').digest('hex')}`
}

/**
 * Builds a schema-conformant v0.1.0 Minimal Research Provenance record.
 */
export function buildMinimalProvenanceRecord({
  recordId,
  createdAt = new Date().toISOString(),
  manuscriptOrStudyId,
  studyType = 'methodological_benchmark',
  dataOrigin = 'synthetic_test_samples_only',
  syntheticDataFlag = true,
  reportingBaseline = ['PRISMA_2020', 'ICMJE_2026_SECTION_V'],
  aiAssistedTasks = [],
  humanVerificationStatement,
  limitations = [],
  explicitLabelApplied = true,
  implicitMetadataRecorded = true,
  labelText = 'AI-assisted synthetic workflow output (GB 45438-2025)',
  humanSelectionAndArrangement = [],
  humanOverrides = [],
  mergerDoctrineRiskNote = 'Standardized clinical/scientific reporting structures narrow expression space (Merger Doctrine); logs serve only as factual trace for PRC Copyright Law 2020 Art. 15 compilation assessment (Art. 14 governs joint works).',
  executionTrace = [],
}) {
  return {
    schema_version: PROVENANCE_SCHEMA_VERSION,
    record_id: recordId,
    created_at: createdAt,
    project_context: {
      manuscript_or_study_id: manuscriptOrStudyId,
      study_type: studyType,
      data_origin: dataOrigin,
    },
    synthetic_data_flag: Boolean(syntheticDataFlag),
    academic_reporting_layer: {
      reporting_baseline: [...reportingBaseline],
      ai_assisted_tasks: [...aiAssistedTasks],
      human_verification_statement: humanVerificationStatement,
      limitations: [...limitations],
    },
    public_law_labeling_layer: {
      standard_ref: 'GB 45438-2025',
      explicit_label_applied: Boolean(explicitLabelApplied),
      implicit_metadata_recorded: Boolean(implicitMetadataRecorded),
      label_text: labelText,
      non_copyright_disclaimer: NON_COPYRIGHT_DISCLAIMER,
    },
    copyright_factual_proof_layer: {
      evidentiary_scope_notice: EVIDENTIARY_SCOPE_NOTICE,
      human_selection_and_arrangement: [...humanSelectionAndArrangement],
      human_overrides: [...humanOverrides],
      merger_doctrine_risk_note: mergerDoctrineRiskNote,
    },
    execution_trace: [...executionTrace],
  }
}

/**
 * Validates key structural and honest-degradation invariants of a
 * Minimal Research Provenance v0.1.0 record.
 */
export function validateMinimalProvenanceRecord(record) {
  const errors = []
  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    return { ok: false, errors: ['record must be a JSON object'] }
  }

  if (record.schema_version !== PROVENANCE_SCHEMA_VERSION) {
    errors.push(`schema_version must be "${PROVENANCE_SCHEMA_VERSION}"`)
  }
  if (typeof record.record_id !== 'string' || !RECORD_ID_RE.test(record.record_id)) {
    errors.push('record_id must match ^prov-[a-z0-9-]+$')
  }
  if (!VALID_DATA_ORIGINS.has(record.project_context?.data_origin)) {
    errors.push('project_context.data_origin must be restricted to non-patient public metadata or labeled synthetic samples')
  }
  if (record.public_law_labeling_layer?.non_copyright_disclaimer !== NON_COPYRIGHT_DISCLAIMER) {
    errors.push('public_law_labeling_layer.non_copyright_disclaimer must match exact canonical notice')
  }
  if (record.copyright_factual_proof_layer?.evidentiary_scope_notice !== EVIDENTIARY_SCOPE_NOTICE) {
    errors.push('copyright_factual_proof_layer.evidentiary_scope_notice must match exact canonical notice')
  }

  if (!Array.isArray(record.execution_trace) || record.execution_trace.length === 0) {
    errors.push('execution_trace must be a non-empty array')
  } else {
    record.execution_trace.forEach((step, idx) => {
      if (!VALID_STEP_STATUSES.has(step.step_status)) {
        errors.push(`execution_trace[${idx}].step_status must be pass, fail, not-run, or unverified`)
      }
      if (
        step.step_status === 'pass' &&
        typeof step.skip_or_unverified_reason === 'string' &&
        step.skip_or_unverified_reason.trim().length > 0
      ) {
        errors.push(
          `execution_trace[${idx}]: honest-degradation violation — step_status is "pass" while skip_or_unverified_reason is non-empty`,
        )
      }
      if (step.input_sha256 != null && !SHA256_RE.test(step.input_sha256)) {
        errors.push(`execution_trace[${idx}].input_sha256 must be a valid sha256:<64 hex>`)
      }
      if (step.output_sha256 != null && !SHA256_RE.test(step.output_sha256)) {
        errors.push(`execution_trace[${idx}].output_sha256 must be a valid sha256:<64 hex>`)
      }
    })
  }

  return { ok: errors.length === 0, errors }
}

/**
 * Projects a validated Minimal Research Provenance record into a redaction-safe
 * `DeliveryDossier / REP v1` object (dsh-delivery-dossier-rep/1.0).
 */
export function bridgeProvenanceToDeliveryDossier(
  record,
  {
    dossierId,
    contractId = 'academic-workbench-rep-v1',
    anchorRef = 'academic-workbench:provenance',
    maxAttempts = 3,
    wallClockTimeoutMs = 120_000,
    elapsedMs = 0,
    artifacts = [],
  } = {},
) {
  const checkRes = validateMinimalProvenanceRecord(record)
  if (!checkRes.ok) {
    throw new Error(`invalid provenance record: ${checkRes.errors.join('; ')}`)
  }

  const checks = record.execution_trace.map((step) => ({
    checkId: step.step_id,
    status: step.step_status,
    deterministic: Boolean(step.deterministic_tool_used),
    rulepackId: null,
    rulepackVersion: null,
    rulepackSha256: null,
    skipReason: step.skip_or_unverified_reason ?? null,
    needsHumanReview: step.step_status === 'unverified' || step.step_status === 'not-run',
    timestamp: step.timestamp,
  }))

  const hasFail = checks.some((c) => c.status === 'fail')
  const hasHumanReview = checks.some((c) => c.needsHumanReview)
  const verdict = hasFail ? 'FAIL' : hasHumanReview ? 'NEEDS_HUMAN_REVIEW' : 'PASS'

  return {
    schema: DELIVERY_DOSSIER_SCHEMA,
    dossierId: dossierId ?? `dossier-${record.record_id.replace(/^prov-/, '')}`,
    createdAt: record.created_at,
    redactionBoundary: {
      containsRawPrompt: false,
      containsSensitiveBody: false,
      contentMode: 'ids_hashes_and_pointers_only',
    },
    acceptanceContract: {
      contractId,
      contractSha256: sha256Text(JSON.stringify(record)),
      anchorSource: 'native_session_log',
      anchorRef,
      maxAttempts,
      wallClockTimeoutMs,
      failHashCircuitBreaker: true,
    },
    verdict,
    blockedEnvCode: null,
    attemptCount: 1,
    elapsedMs: Math.max(0, Math.trunc(elapsedMs)),
    checks,
    feedbackHistory: [],
    artifacts: [...artifacts],
    bridges: {
      researchReportRepRef: null,
      provenanceRecordRef: record.record_id,
      officegenExportRef: null,
    },
  }
}
