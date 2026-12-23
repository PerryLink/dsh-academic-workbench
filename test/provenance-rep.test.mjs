import test from 'node:test'
import assert from 'node:assert/strict'
import {
  DELIVERY_DOSSIER_SCHEMA,
  buildMinimalProvenanceRecord,
  bridgeProvenanceToDeliveryDossier,
  sha256Text,
  validateMinimalProvenanceRecord,
} from '../scripts/provenance-rep.mjs'

function makeSampleRecord(overrides = {}) {
  return buildMinimalProvenanceRecord({
    recordId: 'prov-2027-pilot-01',
    createdAt: '2027-01-15T10:00:00.000Z',
    manuscriptOrStudyId: 'study-synthetic-prisma-01',
    studyType: 'methodological_benchmark',
    dataOrigin: 'synthetic_test_samples_only',
    syntheticDataFlag: true,
    humanVerificationStatement: 'Two human reviewers independently audited all synthetic red-team outputs.',
    aiAssistedTasks: [
      {
        stage: 'checklist_audit',
        tool_or_model: 'dsh-academic-workbench',
        version_or_date: '0.1.3',
        prompt_or_rule_ref: 'pack-cn-nsfc-form@2027.1.0',
        human_review_mode: 'dual_independent_human',
      },
    ],
    executionTrace: [
      {
        step_id: 'step-1-prisma',
        step_name: 'PRISMA 2020 abstract checklist',
        step_status: 'pass',
        deterministic_tool_used: true,
        tool_name: 'dsh-check-pack',
        input_sha256: sha256Text('input-1'),
        output_sha256: sha256Text('output-1'),
        skip_or_unverified_reason: null,
        timestamp: '2027-01-15T10:00:00.000Z',
      },
      {
        step_id: 'step-2-prospero',
        step_name: 'PROSPERO registry check',
        step_status: 'not-run',
        deterministic_tool_used: false,
        tool_name: null,
        input_sha256: null,
        output_sha256: null,
        skip_or_unverified_reason: 'offline sandbox environment',
        timestamp: '2027-01-15T10:00:01.000Z',
      },
    ],
    ...overrides,
  })
}

test('builds and validates a 3-layer minimal provenance record and bridges to REP v1 DeliveryDossier', () => {
  const rec = makeSampleRecord()
  const res = validateMinimalProvenanceRecord(rec)
  assert.equal(res.ok, true, res.errors.join('; '))

  const dossier = bridgeProvenanceToDeliveryDossier(rec)
  assert.equal(dossier.schema, DELIVERY_DOSSIER_SCHEMA)
  assert.equal(dossier.verdict, 'NEEDS_HUMAN_REVIEW')
  assert.equal(dossier.redactionBoundary.containsRawPrompt, false)
  assert.equal(dossier.acceptanceContract.failHashCircuitBreaker, true)
  assert.equal(dossier.bridges.provenanceRecordRef, 'prov-2027-pilot-01')
  assert.equal(dossier.checks.length, 2)
  assert.equal(dossier.checks[1].status, 'not-run')
  assert.equal(dossier.checks[1].needsHumanReview, true)
})

test('rejects silent-pass honest-degradation violation', () => {
  const bad = makeSampleRecord({
    executionTrace: [
      {
        step_id: 'step-bad',
        step_name: 'Offline registry check coerced to pass',
        step_status: 'pass',
        deterministic_tool_used: false,
        tool_name: null,
        input_sha256: null,
        output_sha256: null,
        skip_or_unverified_reason: 'network disabled',
        timestamp: '2027-01-15T10:00:00.000Z',
      },
    ],
  })

  const res = validateMinimalProvenanceRecord(bad)
  assert.equal(res.ok, false)
  assert.ok(res.errors.some((e) => e.includes('honest-degradation violation')))
  assert.throws(() => bridgeProvenanceToDeliveryDossier(bad), /honest-degradation violation/)
})
