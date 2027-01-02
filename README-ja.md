# dsh-academic-workbench

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | **日本語** | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness 向けの監査可能な研究ワークベンチ（skill-only プラグイン）。`/science` コマンド、`Academic research` プリセット、および 3 つの研究ワークフロースキルを提供します。**

> 互換性：DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · スキル専用

## クイックスタート

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

必要に応じて `dsh-research-pack` などの研究プラグインを導入し、`Academic research` プリセットまたは `/science` から利用します。

## コア機能

- **論文投稿前チェック（`academic-submission`）**：引用検証、主張照合、統計再計算、撤回監視を統合。
- **助成金・倫理審査（`academic-grant-ethics`）**：申請書確認、IRB チェックリスト、DMP、データセットカード生成。
- **システマティックレビュー（`academic-sr-meta`）**：PRISMA 検索ログ、スクリーニング台帳、メタ分析再計算。

## コマンドとツール

| 種別 | 名称 | 説明 |
| --- | --- | --- |
| スラッシュコマンド | `/science` | 研究ワークベンチを起動 |
| プリセット | `Academic research` | 監査可能な研究向け既定プリセット |
| スキル | `academic-submission` | 論文投稿前チェックのワークフロー |
| スキル | `academic-grant-ethics` | 助成金・倫理・DMP・データセットカード |
| スキル | `academic-sr-meta` | システマティックレビュー・メタ分析 |

## 設定

追加の設定キーは不要です。詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界と制限事項

- 新規ツールの追加・ファイル読み書き・ネットワーク通信・外部モデル呼び出しは一切行いません。
- 未導入の依存プラグインに対応する手順は明確に「not run」と報告します。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) ライセンスで公開されています。Community plugin, not affiliated with DeepSeek.
