# PrepBench 本地评测复现

2026-11-30 在 macOS arm64 上核验，使用 Python 3.12.14、pandas 2.2.3、NumPy 2.3.5。作者代码固定于 `993a3139da932e144d588f7b775d092827fc89c8`。运行前按 Git 对象校验了最小样例所用代码和数据。评测命令在隔离环境执行，没有调用模型 API。 [论文](https://www.vldb.org/pvldb/vol19/p2866-wang.pdf) · [固定代码](https://github.com/TsinghuaDatabaseGroup/prepbench/tree/993a3139da932e144d588f7b775d092827fc89c8)

## 输入与运行

使用 `clarified` 模式的 `case_001`。作者的正例脚本把该案例的参考答案 `output_01.csv` 复制到提交目录。负例在另一份运行目录留空该案例的结果文件夹。 [作者样例脚本](https://github.com/TsinghuaDatabaseGroup/prepbench/blob/993a3139da932e144d588f7b775d092827fc89c8/examples/evaluate_demo.py) · [案例参考答案和评分配置](https://github.com/TsinghuaDatabaseGroup/prepbench/tree/993a3139da932e144d588f7b775d092827fc89c8/src/evaluate/gt/case_001)

在固定版本的代码目录中，使用已配置上述 Python 依赖的环境执行以下命令。

```sh
python -IB examples/evaluate_demo.py --case case_001 --mode clarified
mkdir -p @runs/no_submission/clarified/case_001/result
python -IB scripts/evaluate_submission.py \
  --mode clarified --run-root @runs/no_submission/clarified --case case_001
```

## 实际结果

| 输入 | 退出码 | 评测结果 |
|---|---:|---|
| 参考答案副本 | 0 | `correct=1`，`missing=0`，`passed=true` |
| 空结果目录 | 1 | `correct=0`，`missing=1`，`passed=false`，案例错误类型为 `NOT_FOUND` |

输出保存在各自运行目录的 `evaluation/case_001.summary.json` 和 `evaluation/case_001.summary.csv`。本次覆盖评测器接收已知正确 CSV 和拒绝缺失输出两种情况。Agent 生成、用户模拟器和论文全量结果未运行。 [作者评测说明](https://github.com/TsinghuaDatabaseGroup/prepbench/blob/993a3139da932e144d588f7b775d092827fc89c8/docs/EVALUATION.md)
