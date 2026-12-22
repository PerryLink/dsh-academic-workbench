# Configuration / 配置说明

`dsh-academic-workbench` 是纯技能编排插件（skill-only），通过 `cordis.patch.yml` 注册三个科研技能、`/science` 命令与 `Academic research` 预设，**本身没有独立的运行时配置项**。

## 1. 注册的技能与入口

| 名称 | 类型 | 职责 |
|---|---|---|
| `academic-submission` | Agent 技能 | 编排论文预检、引用/断言核验与投稿前检查 |
| `academic-grant-ethics` | Agent 技能 | 编排课题申报、NSFC 形式审查、IRB 伦理、DMP 与数据集卡检查 |
| `academic-sr-meta` | Agent 技能 | 编排文献检索、系统综述账本与元分析流程 |
| `/science` | 快捷命令 | 在会话中快速唤起科研工作台编排流程 |

## 2. 配套前置插件

若某项底层工具尚未安装到当前 profile，对应技能会明确标注“未运行”而非跳过或虚构结果。推荐配套安装 `dsh-research-pack`、`dsh-research-skills`、`dsh-grant-cn`、`dsh-nsfc-form-check`、`dsh-irb`、`dsh-dmp`、`dsh-dataset-card`、`dsh-lit-harvest`、`dsh-sr-ledger`、`dsh-meta-analysis`、`dsh-deliverables`。
