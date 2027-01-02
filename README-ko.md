# dsh-academic-workbench

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | **한국어** | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness용 감사 가능한 학술 연구 워크벤치(skill-only 플러그인)입니다. `/science` 명령, `Academic research` 프리셋 및 3종의 연구 워크플로 스킬을 제공합니다.**

> 호환성: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 스킬 전용

## 빠른 시작

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

필요한 하위 연구 플러그인(`dsh-research-pack` 등)을 함께 설치한 뒤 `Academic research` 프리셋이나 `/science` 명령으로 실행하세요.

## 핵심 기능

- **논문 투고 전 점검(`academic-submission`)**: 인용 검증, 주장 대조, 통계 재검산 및 철회 경고 오케스트레이션.
- **연구비·윤리 준수(`academic-grant-ethics`)**: 연구비 신청 검토, IRB 체크리스트, DMP 및 데이터셋 카드.
- **체계적 문헌고찰(`academic-sr-meta`)**: PRISMA 검색 로그, 스크리닝 대장 및 메타분석 재계산 안내.

## 명령어 및 도구

| 유형 | 이름 | 설명 |
| --- | --- | --- |
| 슬래시 명령 | `/science` | 학술 연구 워크벤치 워크플로 실행 |
| 프리셋 | `Academic research` | 감사 가능한 연구 오케스트레이션 프리셋 |
| 스킬 | `academic-submission` | 논문 투고 전 사전 점검 워크플로 |
| 스킬 | `academic-grant-ethics` | 연구비·윤리·DMP·데이터셋 카드 워크플로 |
| 스킬 | `academic-sr-meta` | 체계적 문헌고찰 및 메타분석 워크플로 |

## 설정

추가 설정 키가 필요 없습니다. 자세한 내용은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계 및 제한 사항

- 새 도구를 등록하지 않으며 파일 I/O, 네트워크 통신, 외부 모델 호출을 수행하지 않습니다.
- 하위 플러그인이 누락된 단계는 결과를 꾸며내지 않고 명확히 `not run`으로 표시합니다.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다. Community plugin, not affiliated with DeepSeek.
