# 可审计科研工作台（dsh-academic-workbench）

面向 DeepSeek Harness 的纯技能（skill-only）科研工作台插件，提供 `/science` 快捷命令、`Academic research` 预设与三套科研工作流技能，将宿主中已安装的科研插件统一编排为可审计流程。

## 三大工作流技能

- **`academic-submission`**：编排论文投稿前预检（引用核验、论断核对、统计复算、撤稿预警与稿件规范检查）。
- **`academic-grant-ethics`**：串联国内基金申报核查、伦理审查清单、数据管理计划（DMP）与数据集卡片生成。
- **`academic-sr-meta`**：引导 PRISMA 检索台账、筛选记录与定量元分析复算流程。

## 安全边界与诚实降级

- 本插件本身不新增工具、不读写本地文件、不发起网络请求、不额外调用外部模型 API。
- 实际核验由宿主已安装的科研插件（如 `dsh-research-pack`、`dsh-grant-cn` 等）执行；缺少前置插件的步骤会明确标注“未运行（not run）”，绝不伪造通过。
