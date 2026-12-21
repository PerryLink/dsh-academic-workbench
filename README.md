# dsh-academic-workbench

DeepSeek Harness 的**科研工作台**（skill-only 插件）。它只注册三个 skill：`academic-submission`（论文预检/投稿）、`academic-grant-ethics`（课题/伦理/DMP/数据集）、`academic-sr-meta`（系统综述/元分析），以及 `/science` 命令和基于宿主既有插件的 `Academic research` 预设；所有实际计算和检查由现有科研工具完成，不新增工具、存储、网络或模型调用。

> **非官方声明**：社区插件，与 DeepSeek 官方无关，未经官方审核、认证或安全审计。它是“可审计科研工作台”，不是通用检索/PDF/LaTeX/实验/算力工作台。
> English: [README-en.md](README-en.md)

最近一次核验：2026-12-19 · DeepSeek Harness `0.3.0-rc.4`（`dsh --version`）· Node `v24.22.3`。

## 安装（npm）

0.1.3 起可从 npm 安装：

```sh
dsh plugin --profile <name> add dsh-academic-workbench@0.1.3
```

也可以下载 [最新 Release](https://github.com/PerryLink/dsh-academic-workbench/releases/latest) 的 `dsh-academic-workbench-0.1.2.tgz` 后离线安装：

```sh
dsh plugin --profile <name> add ./dsh-academic-workbench-0.1.2.tgz
```

前置包：

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-suite
dsh plugin --profile <name> add dsh-research-skills
dsh plugin --profile <name> add dsh-grant-cn
dsh plugin --profile <name> add dsh-nsfc-form-check
dsh plugin --profile <name> add dsh-irb
dsh plugin --profile <name> add dsh-dmp
dsh plugin --profile <name> add dsh-dataset-card
dsh plugin --profile <name> add dsh-lit-harvest
dsh plugin --profile <name> add dsh-sr-ledger
dsh plugin --profile <name> add dsh-meta-analysis
dsh plugin --profile <name> add dsh-deliverables
```

研究套件当前若未发布到 npm，按其 README 的固定 GitHub commit 安装。工具缺失时 skill 会明确“未运行”。

## 3–5 分钟快速开始

1. 安装本包和上面的前置包。
2. 启动 profile（例如 `dsh web`），在预设列表选择 **Academic research**（如果宿主显示该预设），或继续用 **Standard** + `/science`。
3. 输入 `/science submission 检查 samples/manuscript-sample.md`（投稿预检），或 `/science grant`、`/science sr`；对应的合成样例是 `samples/manuscript-sample.md`、`samples/irb-sample.json`、`samples/dmp-sample.json`。
4. 期望行为：`manuscript_check` 等工具输出带定位的缺失项/问题；统计、引文、撤稿、复现检查只报告可复核结果；逐项列出“未检查项”；工具缺失时写“未运行”。
5. 边界：伦理/基金/期刊只给清单、缺口和证据，不出“通过/合规/录用/资助”结论；不代写论文或申请书；不编造引用/数据；纳入/排除、RoB/GRADE 由人裁决。
6. `Academic research` 预设只组合宿主已有插件并追加角色约束（`cordis.patch.yml` 的 `preset-science`，`id: science`），不实现 UI，也不新增工具。更多合成样例与验收步骤见 [samples/README.md](samples/README.md)。

## 它做什么

- `academic-submission`：投稿前结构/报告规范/声明、统计、引文、撤稿、图像、复现清单、审稿回复覆盖；输出问题清单和复现报告卡。
- `academic-grant-ethics`：基金/NSFC 预检、伦理清单、DMP、数据集卡；只出清单/缺口，不出通过/合规结论。
- `academic-sr-meta`：系统综述与元分析；PRISMA 计数、双筛留痕、合并效应/异质性、证据包；不做检索/纳入裁决。
- 通过 `dsh-deliverables` 的 `research-deliver` 生成 HTML/Word/PPT。

## 安全、权限与数据

- **skill-only + 既有插件预设**：运行时代码只加载 skill、注册命令；预设只组合宿主已有插件，不定义新工具或存储，也没有外部端点。
- **权限**：只调用已安装的科研工具；不替代检索/投稿/伦理系统；实际权限由前置包与 DSH 权限模型决定。
- **凭据**：不读取、保存或传递密码、OTP、验证码、API key。
- **数据**：本包自身不向外发送数据；未发表全文、原始数据和个人信息不进入模型、日志或截图；PII 只在本地/脱敏处理；数据集只保存哈希与检测结果。预设复用的宿主 web/fs 等工具受 DSH 与 profile 权限控制。
- **遥测**：无。没有统计、分析、崩溃上报或外部端点。

## 边界

- 不替代检索/PDF/翻译/LaTeX/实验记录/ELN/LIMS/GPU/算力/通用润色。
- 不替代 IRB、资助方、期刊、导师或作者决定；不出“通过/合规/录用/资助”结论。
- 不代写论文/申请书；不编造引用/数据；不把未检查项藏起来。
- 不把未发表全文/原始数据上传云端；授权、脱敏、本地留存。
- 图像只报疑似/重复区域，不判断“造假”；统计/引文只报可定位结果。

## 兼容性与验证

- `engines.node`：`^22.19.0 || >=24.0.0`；`engines.dsh`：覆盖 `0.2.x` 到 `<0.4.0-0`。本机使用 DeepSeek Harness `0.3.0-rc.4`、Node `v24.22.3` 核验；截至 2026-12-19 未发布 `0.3.0` 正式版，因此不声称已验证 `0.3.0` final。
- 2026-12-19：`npm test` **11/11 通过**（skill 加载、frontmatter 边界、命令注册与回退、包元数据）。
- 2026-12-19：在临时 `DSH_HOME` 中安装本包 tarball 并核对 `--dump-config` 插件行；五个 workbench 包均可安装。
- 未在真实稿件/伦理/基金申请上运行；`samples/` 是合成样例，不是真实稿件或可直接提交的官方模板；`demo.html` 是静态演示页，不是 DSH 运行截图。仓库自带 `scripts/e2e.mjs` 可用于安装链冒烟。

## License

Apache-2.0
