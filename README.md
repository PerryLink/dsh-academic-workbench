# dsh-academic-workbench

[![npm version](https://img.shields.io/npm/v/dsh-academic-workbench?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-academic-workbench)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-academic-workbench?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-academic-workbench?ref=badge)

**DeepSeek Harness 的可审计科研工作台（skill-only 插件）：提供 `/science` 命令、`Academic research` 预设与 3 套科研工作流技能。**

[English](README-en.md)

<!-- automd:npm-downloads -->
> npm 累计下载量：**780**（2026-12-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-academic-workbench)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### 装完后第一句试试

> `/science` 帮我按投稿前预检清单核查当前目录的论文草稿。

## 简介

`dsh-academic-workbench` 是面向 DeepSeek Harness 的轻量级科研工作台插件。它采用纯技能（skill-only）架构，注册 `academic-submission`（论文预检与投稿）、`academic-grant-ethics`（课题、伦理、DMP 与数据集）和 `academic-sr-meta`（系统综述与元分析）三项工作流技能，以及 `/science` 快捷命令与 `Academic research` 预设。

所有实际核验、计算与证据记录均由宿主中已安装的科研插件完成；本插件不新增工具、不引入本地存储、不发起网络请求，也不额外调用模型接口。

## 快速上手

从 npm 安装到指定 DeepSeek Harness 配置：

```bash
dsh plugin --profile <name> add dsh-academic-workbench
```

或从 [最新 Release](https://github.com/PerryLink/dsh-academic-workbench/releases/latest) 下载 `.tgz` 离线安装。建议同时安装前置科研插件以获得完整工具链：

```bash
dsh plugin --profile <name> add dsh-research-pack
dsh plugin --profile <name> add dsh-research-skills
dsh plugin --profile <name> add dsh-grant-cn
dsh plugin --profile <name> add dsh-nsfc-form-check
```

> **使用前注意**：本插件为**纯技能编排层（CLI 安装，Desktop GUI 显示为 `not-bundle` 属正常现象）**。建议先安装核心科研套件 `dsh-research-pack`（旧名 `dsh-research-suite`）并在会话中运行一次 `research_doctor` 确认底层工具就绪；缺少的前置工具会被明确标为“未运行（not run）”。

挂载后在对话中切换至 `Academic research` 预设或输入 `/science`（例如直接发送：`/science 帮我按投稿前预检清单核查当前目录的论文草稿`）即可开始。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **论文预检与投稿技能（`academic-submission`）**：编排引用核验、论断核对、统计复核、撤稿预警与稿件规范检查。
- **课题与伦理合规技能（`academic-grant-ethics`）**：串联国内基金申请核查、伦理审查清单、数据管理计划（DMP）与数据集卡片生成。
- **系统综述与元分析技能（`academic-sr-meta`）**：引导 PRISMA 检索台账、筛选记录与定量元分析复算流程。
- **`/science` 命令与 `Academic research` 预设**：一键载入科研工作台提示词与工具调度规范。

## 工作原理

1. 用户通过 `/science` 命令或 `Academic research` 预设激活工作台，并选择对应科研场景。
2. 技能提示词检查当前宿主已挂载的科研工具列表，按既定顺序调度底层工具执行实际检查。
3. 若某项前置插件未安装，工作台会明确将该步骤标记为“未运行（not run）”，绝不凭空伪造检查结果。

## 命令、工具与界面

| 入口类型 | 名称 | 说明 |
| --- | --- | --- |
| 斜杠命令 | `/science` | 唤醒科研工作台工作流引导 |
| 预设 | `Academic research` | 启用面向可审计科研场景的默认编排预设 |
| 技能 | `academic-submission` | 论文预检与投稿全流程编排 |
| 技能 | `academic-grant-ethics` | 课题申报、伦理审查、DMP 与数据集卡片编排 |
| 技能 | `academic-sr-meta` | 系统综述台账与元分析流程编排 |

## 配置

本插件为纯技能编排层，无需额外配置项。完整挂载说明与前置包清单请参阅 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **零额外权限**：不注册新工具、不读写本地文件系统、不访问网络，也不直接调用外部模型 API。
- **诚实降级**：缺少对应底层插件时，相关步骤会明确报告“未运行”，不会跳过提示或伪造通过。
- **能力边界**：聚焦于基于现有插件的可审计科研工作流编排，不包含通用全网检索、PDF/LaTeX 编译引擎或外部算力调度。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node.js `^24.22.3 || >=26.13.1` · 系统：Windows / macOS / Linux · 许可证：Apache-2.0
<!-- /automd:compat -->

## 扩展与进阶

- **按需组合工具链**：可仅安装 `dsh-research-pack` 运行投稿与综述场景，或按需补充 `dsh-grant-cn`、`dsh-irb`、`dsh-dmp` 与 `dsh-dataset-card` 覆盖课题与伦理合规场景。

## FAQ

**未安装全部前置插件时还能使用吗？**
可以。已安装的工具会正常执行，缺失工具对应的步骤会如实标注为“未运行”。

**`dsh-academic-workbench` 会把论文或数据上传到第三方服务器吗？**
不会。本插件本身无任何网络代码；具体网络行为完全取决于你所安装的底层科研插件。

## 生态与互操作

`dsh-academic-workbench` 面向 `dsh-research-pack`、`dsh-research-skills`、`dsh-grant-cn`、`dsh-nsfc-form-check` 等 PerryLink 科研插件提供统一工作台入口。完整插件目录请参阅 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm build
```

基于 [Apache-2.0 许可证](LICENSE) 开源。社区插件，与 DeepSeek 官方无关，未经官方审核、认证或安全审计。

<!-- automd:footer -->
<!-- /automd:footer -->
