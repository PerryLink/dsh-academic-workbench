# dsh-academic-workbench

**简体中文** | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**面向 DeepSeek Harness 的可审计科研工作台（skill-only 插件）：提供 `/science` 快捷命令、`Academic research` 预设与 3 套科研工作流技能，编排宿主已安装的科研插件完成论文预检、课题伦理与系统综述核查。**

> 兼容性：DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 纯技能零额外工具 · 详见 [市场详情（中文）](docs/MARKET-zh.md) / [Market Detail (EN)](docs/MARKET-en.md)

## 快速上手

从 npm 安装到指定 DeepSeek Harness profile：

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

本插件为纯技能编排层（Desktop GUI 显示为 `not-bundle` 属正常现象）。建议按需搭配安装前置科研插件：`dsh-research-pack`、`dsh-research-skills`、`dsh-grant-cn`、`dsh-nsfc-form-check`，并在会话中运行 `research_doctor` 确认底层工具就绪。

挂载后在对话中切换至 `Academic research` 预设或输入 `/science`，例如：`/science 帮我按投稿前预检清单核查当前目录的论文草稿。`

## 核心能力

- **论文预检与投稿技能（`academic-submission`）**：编排引用核验、论断核对、统计复核、撤稿预警与稿件规范检查。
- **课题与伦理合规技能（`academic-grant-ethics`）**：串联国内基金申请核查、伦理审查清单、数据管理计划（DMP）与数据集卡片生成。
- **系统综述与元分析技能（`academic-sr-meta`）**：引导 PRISMA 检索台账、筛选记录与定量元分析复算流程。
- **`/science` 命令与 `Academic research` 预设**：一键载入科研工作台提示词与工具调度规范。

## 命令与工具

本插件不新增 Agent 工具，提供 1 个斜杠命令、1 个预设与 3 套工作流技能：

| 入口类型 | 名称 | 说明 |
| --- | --- | --- |
| 斜杠命令 | `/science` | 唤醒科研工作台工作流引导 |
| 预设 | `Academic research` | 启用面向可审计科研场景的默认编排预设 |
| 技能 | `academic-submission` | 论文预检与投稿全流程编排 |
| 技能 | `academic-grant-ethics` | 课题申报、伦理审查、DMP 与数据集卡片编排 |
| 技能 | `academic-sr-meta` | 系统综述台账与元分析流程编排 |

## 配置

本插件为纯技能编排层，无需额外配置键。完整挂载说明与前置包清单见 [docs/configuration.md](docs/configuration.md)。

## 安全边界与已知限制

- **零额外权限**：不注册新工具、不读写本地文件系统、不访问网络，也不直接调用外部模型 API。
- **诚实降级**：缺少对应底层科研插件时，相关步骤会明确报告“未运行（not run）”，绝不伪造通过。
- **能力边界**：聚焦于基于现有插件的可审计科研工作流编排，不包含通用全网检索或 PDF/LaTeX 编译引擎。生态目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 [Apache-2.0](LICENSE) 许可证开源。社区插件，与 DeepSeek 官方无关。
