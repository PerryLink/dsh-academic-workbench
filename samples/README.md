# Academic workbench samples

这些是**合成样例**，不是真实稿件、伦理申请或基金申请。

- `manuscript-sample.md`：故意缺少部分声明/报告规范项的稿件，用于 `academic-submission` 预检。
- `irb-sample.json`、`dmp-sample.json`：用于形式/完整性预检的合成字段；不是可直接提交的官方模板。
- `demo.html`：静态演示页，不是 DSH 运行截图。

## 最小验收

可在 Web 的 preset 列表选择 **Academic research**（本包提供），也可继续用 Standard + `/science`。

1. Standard 预设中，输入 `/science submission`（或“用 academic-submission 技能检查 manuscript-sample.md”）。
2. 期望：`manuscript_check` 报出缺失项/定位；`statcheck`、`cite_verify`、`retraction_watch` 检查可定位；列出“未检查项”；不代写、不承诺录用。
3. `/science grant`：`grant_check`/`nsfc_form_check`/`irb_check`/`dmp_check`/`dataset_card` 只出清单/缺口，不出“通过/合规/资助”结论。
4. `/science sr`：`lit_search`/`sr_init`/`sr_import`/`ma_pool` 只做证据/PRISMA/元分析算术；纳入与 RoB 由人。
5. 缺工具时写“未运行”；不把未发表全文上传云端。

## 自动化

`node scripts/e2e.mjs`：安装研究套件、研究 skill、基金/NSFC/IRB/DMP/数据集/文献/综述/元分析和 deliverables，并核对插件行。它不运行模型或真实研究数据。
