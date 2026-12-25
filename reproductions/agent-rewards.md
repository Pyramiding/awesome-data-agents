# 奖励核验实验 · 标签分布和评分阈值

[训练专题](../AGENT_TRAINING.md) · [GradeSQL 核对脚本](../examples/gradesql-audit.py) · [V-tableR1 测试脚本](../examples/table-rewards.py)

两项 CPU 实验分别回答「训练集里同一道题有多少种不同的候选」和「过程分如何改变最终奖励」。运行日期为 2026-12-25。两项实验都不依赖模型密钥。

## GradeSQL 训练集有多少对可比较的候选

[论文](https://arxiv.org/abs/2606.30851)研究如何用结果奖励模型重排 SQL。[作者代码](https://github.com/sisinflab/GradeSQL/blob/9b59d6ca2f5944d22f6d375e097779163c99da21/README.md)和下面两个训练集沿用较早的 GradeSQL 项目。这里核对输入数据，不测模型准确率。

**先定统计单位。** 对表结构文本和问题原文完全一致的记录分组。第一遍保留所有行，第二遍在每组内只保留不同的 SQL 原文。每组的异标签配对数等于标签 0 的数量乘以标签 1 的数量，表中给出各组之和。脚本不执行 SQL，也不把语义等价的不同写法合并。

| 数据版本与计数单位 | 总数 | 标签 0 | 标签 1 | 两类都有的题组 | 两类等量的题组 | 异标签配对数 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 平衡版 · 原始行 | 30,686 | 15,343 | 15,343 | 2,642 | 2,642 | 142,359 |
| 平衡版 · 同题唯一 SQL | 19,603 | 10,361 | 9,242 | 2,642 | 1,334 | 55,343 |
| 非平衡版 · 原始行 | 82,640 | 34,190 | 48,450 | 2,637 | 34 | 339,959 |
| 非平衡版 · 同题唯一 SQL | 39,841 | 19,300 | 20,541 | 2,637 | 150 | 116,431 |

- **候选频率会改变一题的权重。** 例如同一正确 SQL 出现三次，另一条错误 SQL 出现两次，逐行配对有六对，按不同 SQL 配对只有一对。若目标是覆盖不同错误，可先按题抽样再组对。若目标是保留生成器的原始频率，可保留重复并报告抽样方式。
- **两版题目也有差异。** 两版共有 2,632 组，平衡版独有 10 组，非平衡版独有 5 组。要估计平衡策略本身的作用，可以在共同题组上从同一候选池重新采样。不要把一个版本当训练集、另一个当独立测试集。
- **标签沿用发布值。** 同组相同 SQL 未发现相互矛盾的标签。没有核实每条参考答案，也没有据此判定数据质量或推断泛化收益。

### 复算命令

在本仓根目录运行。核验环境为 Python 3.11.18、PyArrow 27.0.0。下载[平衡版固定快照](https://huggingface.co/datasets/sisinflab-ai/GradeSQL-training-dataset-bird-balanced/tree/9517a7a85fb2140ae87e8a8019dd74d2d50060a9)和[非平衡版固定快照](https://huggingface.co/datasets/sisinflab-ai/GradeSQL-training-dataset-bird-unbalanced/tree/6bdf99a9543cc86fb082013845df88e64ae739a1)，共约 7.8 MB。脚本先校验文件，再按批读取四列。

```sh
workdir=$(mktemp -d)
python3.11 -m venv "$workdir/venv"
"$workdir/venv/bin/python" -m pip install pyarrow==27.0.0
base='https://huggingface.co/datasets/sisinflab-ai/GradeSQL-training-dataset-bird-'
curl -fLsS "${base}balanced/resolve/9517a7a85fb2140ae87e8a8019dd74d2d50060a9/train-00000-of-00001.parquet" -o "$workdir/balanced.parquet"
curl -fLsS "${base}unbalanced/resolve/6bdf99a9543cc86fb082013845df88e64ae739a1/train-00000-of-00001.parquet" -o "$workdir/unbalanced.parquet"
"$workdir/venv/bin/python" -IB examples/gradesql-audit.py "$workdir"
```

输出四行分布和一行题组交集，均为 JSON。`opposite_label_pairs` 只统计可构造的组合数，无需展开所有配对。

## V-tableR1 如何把过程分变成奖励

[论文](https://aclanthology.org/2026.findings-emnlp.2306/)用评估模型检查推理依据。[作者评分函数](https://github.com/JiangYubo4399/V-tableR1/blob/48f249a42276e0aea204ab046f6cd7f1e17f1ab0/recipe/v_table_r1/reward.py)允许直接传入过程分。本次实跑使用这一接口，给定虚构的答案 7，再改动答案或移除坐标标记。每个过程分测三种情形，共 12 次调用。

| 指定过程分 | 有坐标且答对 | 有坐标但答错 | 无坐标且答对 |
| ---: | ---: | ---: | ---: |
| 0.49 | 1.2 | 1.0 | 0.2 |
| 0.50 | 2.0 | 1.0 | 1.0 |
| 0.79 | 2.0 | 1.0 | 1.0 |
| 0.80 | 2.5 | 1.0 | 1.5 |

**0.49 到 0.50 只差 0.01，第一列奖励却跳升 0.8。** 正确答案的加分取决于阈值，坐标格式另计 1 分。过程分为 0.49 时，有坐标的错答得 1.0，高于无坐标的对答 0.2。评估奖励设计时可单独检查阈值附近的候选排序，尤其是评估模型可能误判的例子。

这里人为控制了三个输入。真实评估模型是否会给无坐标答案高分、实际训练中是否常见上述排序，都需要另测。此次没有加载表格图像、评估模型或策略权重。

### 运行作者评分函数

在本仓根目录执行。仅取作者[固定版本](https://github.com/JiangYubo4399/V-tableR1/tree/48f249a42276e0aea204ab046f6cd7f1e17f1ab0)的两个 Python 文件。核验环境为 Python 3.12.11，仅需标准库。脚本核对文件内容后导入原函数，通过 `extra_info` 传入过程分，跳过在线评估服务。

```sh
workdir=$(mktemp -d)
folder="$workdir/recipe/v_table_r1"
mkdir -p "$folder"
base="https://raw.githubusercontent.com/JiangYubo4399/V-tableR1/48f249a42276e0aea204ab046f6cd7f1e17f1ab0/recipe/v_table_r1"
for file in prompts.py reward.py; do
  curl -fLsS "$base/$file" -o "$folder/$file"
done
python3 -IB examples/table-rewards.py "$workdir"
```

输出一张四行 CSV 表。若输入文件版本变化、阈值边界或任一项总分与上表不同，脚本会报错。
