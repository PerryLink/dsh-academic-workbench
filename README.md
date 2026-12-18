# dsh-academic-workbench

DeepSeek Harness 的**科研工作台**（skill-only 插件）。它只注册三个 skill：论文预检/投稿、课题/伦理/DMP/数据集、系统综述/元分析；所有实际计算和检查由现有科研工具完成，不新增工具、存储、网络或模型调用。

> 社区插件，与 DeepSeek 官方无关。它是“可审计科研工作台”，不是通用检索/PDF/LaTeX/实验/算力工作台。

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

## 安装（GitHub Release，当前可用）

从 [最新 Release](https://github.com/PerryLink/dsh-academic-workbench/releases/latest) 下载 `dsh-academic-workbench-0.1.1.tgz`，然后：

```sh
dsh plugin --profile <name> add ./dsh-academic-workbench-0.1.1.tgz
```

当前 npm 首版尚未发布；GitHub Release 提供可安装 tarball。前置包若也未在 npm，请按各自 README 的 GitHub Release/固定 commit 方式安装。

## 安装与前置

```sh
dsh plugin add @perrylink/dsh-research-suite
dsh plugin add dsh-research-skills
dsh plugin add dsh-grant-cn
dsh plugin add dsh-nsfc-form-check
dsh plugin add dsh-irb
dsh plugin add dsh-dmp
dsh plugin add dsh-dataset-card
dsh plugin add dsh-lit-harvest
dsh plugin add dsh-sr-ledger
dsh plugin add dsh-meta-analysis
dsh plugin add dsh-deliverables
dsh plugin add dsh-academic-workbench
```

研究套件当前若未发布到 npm，按其 README 的固定 GitHub commit 安装。工具缺失时 skill 会明确“未运行”。

## 它做什么

- `academic-submission`：投稿前结构/报告规范/声明、统计、引文、撤稿、图像、复现清单、审稿回复覆盖；输出问题清单和复现报告卡。
- `academic-grant-ethics`：基金/NSFC 预检、伦理清单、DMP、数据集卡；只出清单/缺口，不出通过/合规结论。
- `academic-sr-meta`：系统综述与元分析；PRISMA 计数、双筛留痕、合并效应/异质性、证据包；不做检索/纳入裁决。
- 通过 `dsh-deliverables` 的 `research-deliver` 生成 HTML/Word/PPT。

## 边界

- 不替代检索/PDF/翻译/LaTeX/实验记录/ELN/LIMS/GPU/算力/通用润色。
- 不替代 IRB、资助方、期刊、导师或作者决定；不出“通过/合规/录用/资助”结论。
- 不代写论文/申请书；不编造引用/数据；不把未检查项藏起来。
- 不把未发表全文/原始数据上传云端；授权、脱敏、本地留存。
- 图像只报疑似/重复区域，不判断“造假”；统计/引文只报可定位结果。

## 验证

```sh
npm test
```

2026-12-18：本机 Node `v24.22.3` 下 `npm test` **3/3 通过**；`engines.dsh` 已追加 `>=0.3.0-0 <0.4.0-0`，semver 实测接受 `0.3.0-rc.4`、拒绝 `0.4.0-0`。本包为 skill-only（无宿主运行时/无工具/无存储），未在真实 DSH profile 中验证安装/激活。

## License

Apache-2.0
