const LIMIT_COACH_PACK = {
  "version": 2,
  "topics": [
    {
      "id": "equivalent",
      "name": "等价无穷小",
      "stage": 1,
      "intro": "先看乘除与和差，再判断等价替换是否保留所需精度。"
    },
    {
      "id": "lhopital",
      "name": "洛必达法则",
      "stage": 2,
      "intro": "先核查未定式和导数的适用条件，每次求导后重新判断。"
    },
    {
      "id": "taylor",
      "name": "泰勒公式",
      "stage": 3,
      "intro": "确定展开点、所需阶数和余项精度，关注低阶项抵消。"
    },
    {
      "id": "substitute",
      "name": "直接代入",
      "stage": 1,
      "intro": "确认函数连续、表达式有定义，再代入趋近点。"
    },
    {
      "id": "algebra",
      "name": "恒等变形",
      "stage": 1,
      "intro": "先因式分解、通分或有理化，保留等式和有效定义域。"
    },
    {
      "id": "degree",
      "name": "无穷远主项",
      "stage": 1,
      "intro": "找出最高次数，同时留意趋向正无穷还是负无穷。"
    },
    {
      "id": "important",
      "name": "两个重要极限",
      "stage": 1,
      "intro": "匹配正弦的角与分母，或把幂式调整成标准形式。"
    },
    {
      "id": "squeeze",
      "name": "夹逼准则",
      "stage": 1,
      "intro": "建立适用于全部项的界，再检查上下界是否同趋。"
    },
    {
      "id": "bounded",
      "name": "有界与无穷小",
      "stage": 1,
      "intro": "控制振荡因子，用绝对值估计剩余部分。"
    },
    {
      "id": "monotone",
      "name": "递推数列",
      "stage": 1,
      "intro": "先证有界和单调，再由递推关系确定极限。"
    },
    {
      "id": "onesided",
      "name": "左右极限与子列",
      "stage": 1,
      "intro": "分别沿不同方向或子列趋近，检查是否有共同极限。"
    }
  ],
  "questions": [
    {
      "id": "EQU-01",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\tan2x}{\\sin5x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\tan2x}{\\sin5x}",
      "conclusion": "$\\frac{2}{5}$",
      "answerValue": "2/5",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "EQU-01；讲义 §1.3.2（L3354–3495）",
          "originalId": "EQU-01"
        }
      ],
      "tags": [
        "乘除因子",
        "0/0"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "基础",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "都在 $x\\to0$ 下，且 $2x\\to0$、$5x\\to0$。",
            "$\\tan2x\\sim2x$，$\\sin5x\\sim5x$。",
            "$\\dfrac{2x}{5x}=\\dfrac25$。"
          ],
          "evidence": [
            [
              "分子分母都趋于0",
              "2x趋于0且5x趋于0"
            ],
            [
              "tan2x~2x，sin5x~5x",
              "tan(2x)~2x，sin(5x)~5x"
            ],
            [
              "2x/5x=2/5",
              "(2x)/(5x)=2/5"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [
        {
          "topic": "equivalent",
          "id": "indeterminate",
          "label": "把未定式当成结果",
          "signals": [
            "0/0=0",
            "0/0等于0",
            "极限是0/0"
          ],
          "hint1": "分子分母都趋于零时，仅凭这点能知道比值吗？",
          "hint2": "分别比较分子、分母与 $x$ 的比值，再把结果相除。",
          "variantId": "EQU-V01"
        }
      ],
      "variantId": "EQU-V01",
      "hint": "tan2x 与 sin5x 都是乘除因子，想一想它们各自的等价无穷小。",
      "title": "(x→0)(tan2x)/(sin5x)"
    },
    {
      "id": "EQU-02",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\sin x}{x^2+3x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\sin x}{x^2+3x}",
      "conclusion": "$\\frac{1}{3}$",
      "answerValue": "1/3",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "EQU-02；讲义 §1.3.2（L3354–3495）",
          "originalId": "EQU-02"
        }
      ],
      "tags": [
        "提公因子",
        "高阶项"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "基础",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "$x^2+3x=x(x+3)$，其中 $x+3\\to3$。",
            "$\\sin x\\sim x$，$x^2+3x\\sim3x$。",
            "$\\dfrac{x}{3x}=\\dfrac13$。"
          ],
          "evidence": [
            [
              "x^2+3x=x(x+3)"
            ],
            [
              "sinx~x，分母~3x",
              "x+3趋于3且sinx/x趋于1"
            ],
            [
              "x/3x=1/3",
              "1/(x+3)趋于1/3"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [
        {
          "topic": "equivalent",
          "id": "sum",
          "label": "无依据地在和式中替换",
          "signals": [
            "把x^2换成0",
            "把x²换成0",
            "x²=0所以"
          ],
          "hint1": "怎样说明分母的主要项是哪一项？",
          "hint2": "把分母提取公因子 $x$，看剩下的因子趋于什么。",
          "variantId": "EQU-V04"
        }
      ],
      "variantId": "EQU-V04",
      "hint": "分母可以先写成 x(x+3)，再看哪些是乘除因子。",
      "title": "(x→0)(sin x)/(x^2+3x)"
    },
    {
      "id": "EQU-03",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{(1+x^2)^{1/3}-1}{\\cos x-1}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{(1+x^2)^{1/3}-1}{\\cos x-1}",
      "conclusion": "$-\\frac{2}{3}$",
      "answerValue": "-2/3",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "EQU-03；讲义 §1.3.2（L3354–3495）；重点难点 P43",
          "originalId": "EQU-03"
        },
        {
          "file": "project14-2026-2027教材工程/高等数学1/02_重点难点/高等数学I_重点难点与概念问题.md",
          "locator": "P43",
          "originalId": "P43"
        }
      ],
      "tags": [
        "复合幂函数",
        "减法顺序"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "$(1+x^2)^{1/3}-1\\sim\\dfrac{x^2}{3}$。",
            "$1-\\cos x\\sim\\dfrac{x^2}{2}$，所以 $\\cos x-1\\sim-\\dfrac{x^2}{2}$。",
            "$\\dfrac{x^2/3}{-x^2/2}=-\\dfrac23$。"
          ],
          "evidence": [
            [
              "分子~x^2/3",
              "分子~x²/3"
            ],
            [
              "cosx-1~-x^2/2",
              "分母~-x^2/2"
            ],
            [
              "(x^2/3)/(-x^2/2)=-2/3"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [
        {
          "topic": "equivalent",
          "id": "sign",
          "label": "把余弦差式的符号写反",
          "signals": [
            "cosx-1~x^2/2",
            "分母~x^2/2"
          ],
          "hint1": "分母在零附近的符号是什么？",
          "hint2": "先用 $1-\\cos x\\sim x^2/2$，再按题目的减法顺序写出符号。",
          "variantId": "EQU-V02"
        }
      ],
      "variantId": "EQU-V02",
      "hint": "分子用 (1+u)^m−1~mu，分母用 1−cos x~x²/2，注意符号。",
      "title": "(x→0)dfrac((1+x^2)^(1/3)-1)(cos x-1)"
    },
    {
      "id": "EQU-04",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{1-\\cos2x}{x\\sin x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{1-\\cos2x}{x\\sin x}",
      "conclusion": "$2$",
      "answerValue": "2",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "EQU-04；讲义 §1.3.2（L3354–3495）",
          "originalId": "EQU-04"
        }
      ],
      "tags": [
        "复合角",
        "二阶系数"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "$1-\\cos2x=2\\sin^2x\\sim2x^2$。",
            "$x\\sin x\\sim x^2$。",
            "$\\dfrac{2x^2}{x^2}=2$。"
          ],
          "evidence": [
            [
              "1-cos2x~2x^2",
              "1-cos(2x)=2sin^2x"
            ],
            [
              "xsinx~x^2"
            ],
            [
              "2x^2/x^2=2"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [
        {
          "topic": "equivalent",
          "id": "coefficient",
          "label": "漏掉内层角的平方系数",
          "signals": [
            "1-cos2x~x^2/2",
            "1-cos(2x)~x^2/2"
          ],
          "hint1": "套公式时，整个角是什么？",
          "hint2": "在 $1-\\cos u\\sim u^2/2$ 里取 $u=2x$，再把平方化开。",
          "variantId": "EQU-V02"
        }
      ],
      "variantId": "EQU-V02",
      "hint": "1−cos2x 是二阶无穷小，先算它的系数。",
      "title": "(x→0)(1-cos2x)/(xsin x)"
    },
    {
      "id": "EQU-05",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\sqrt{1+x}-1}{x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\sqrt{1+x}-1}{x}",
      "conclusion": "$\\frac{1}{2}$",
      "answerValue": "1/2",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "EQU-05；讲义 §1.3.2（L3354–3495）",
          "originalId": "EQU-05"
        }
      ],
      "tags": [
        "有理化",
        "根式差"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "基础",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "$\\sqrt{1+x}-1=(1+x)^{1/2}-1\\sim\\dfrac{x}{2}$。",
            "$\\dfrac{x/2}{x}=\\dfrac12$。"
          ],
          "evidence": [
            [
              "sqrt(1+x)-1~x/2",
              "根式差~x/2"
            ],
            [
              "(x/2)/x=1/2"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        },
        {
          "topic": "other",
          "name": "有理化",
          "stage": 1,
          "conditions": [
            "足够靠近0时 $1+x>0$，并在 $x\\ne0$ 处约分。"
          ],
          "steps": [
            "分子分母同乘 $\\sqrt{1+x}+1$，使分子化为 $x$。",
            "约去 $x$ 后，$1/(\\sqrt{1+x}+1)$ 趋于 $1/2$。"
          ],
          "evidence": [
            [
              "同乘sqrt(1+x)+1",
              "分子有理化得到x"
            ],
            [
              "1/(sqrt(1+x)+1)趋于1/2"
            ]
          ],
          "prompt": "请写出保持原式在去心邻域内等值的变形。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [
        {
          "topic": "equivalent",
          "id": "coefficient",
          "label": "把幂指数的倒数当作系数",
          "signals": [
            "sqrt(1+x)-1~2x",
            "根式差~2x"
          ],
          "hint1": "把根号改写成幂后，指数是多少？",
          "hint2": "用 $(1+x)^a-1\\sim ax$，其中 $a$ 是平方根的指数。",
          "variantId": "EQU-V05"
        }
      ],
      "variantId": "EQU-V05",
      "hint": "用 √[n]{1+x}−1~x/n，这里 n=2。",
      "title": "(x→0)dfrac(√(1+x)-1)(x)"
    },
    {
      "id": "EQU-06",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\sin3x}{\\sqrt{1+x}-1}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\sin3x}{\\sqrt{1+x}-1}",
      "conclusion": "$6$",
      "answerValue": "6",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "EQU-06；讲义 §1.3.2（L3354–3495）",
          "originalId": "EQU-06"
        }
      ],
      "tags": [
        "分母系数",
        "复合角"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "$\\sin3x\\sim3x$。",
            "$\\sqrt{1+x}-1\\sim\\dfrac{x}{2}$。",
            "$\\dfrac{3x}{x/2}=6$。"
          ],
          "evidence": [
            [
              "sin3x~3x",
              "sin(3x)~3x"
            ],
            [
              "sqrt(1+x)-1~x/2",
              "根式差~x/2"
            ],
            [
              "3x/(x/2)=6",
              "3除以1/2等于6"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [
        {
          "topic": "equivalent",
          "id": "reciprocal",
          "label": "把分母系数乘到结果上",
          "signals": [
            "3×1/2",
            "3*1/2",
            "3x/(x/2)=3/2"
          ],
          "hint1": "分母系数代入后，对它做乘法还是除法？",
          "hint2": "约去 $x$，把分子和分母的系数写成分数。",
          "variantId": "EQU-V06"
        }
      ],
      "variantId": "EQU-V06",
      "hint": "分子、分母分别求等价无穷小，再除以彼此。",
      "title": "(x→0)dfrac(sin3x)(√(1+x)-1)"
    },
    {
      "id": "EQU-07",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{(1+x)^{1/3}-1}{x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{(1+x)^{1/3}-1}{x}",
      "conclusion": "$\\frac{1}{3}$",
      "answerValue": "1/3",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "EQU-07；讲义 §1.3.2（L3354–3495）",
          "originalId": "EQU-07"
        }
      ],
      "tags": [
        "固定指数",
        "幂函数"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "基础",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "这里 $m=1/3$ 不随 $x$ 改变，可以使用 $(1+x)^m-1\\sim mx$。",
            "$(1+x)^{1/3}-1\\sim\\dfrac{x}{3}$。",
            "$\\dfrac{x/3}{x}=\\dfrac13$。"
          ],
          "evidence": [
            [
              "指数固定为1/3",
              "立方根的指数是1/3"
            ],
            [
              "(1+x)^(1/3)-1~x/3",
              "立方根差~x/3"
            ],
            [
              "(x/3)/x=1/3"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [
        {
          "topic": "equivalent",
          "id": "coefficient",
          "label": "把根式序号当作幂指数",
          "signals": [
            "立方根差~3x",
            "(1+x)^(1/3)-1~3x"
          ],
          "hint1": "立方根写成幂后，指数是什么？",
          "hint2": "先确定 $a$ 再用 $(1+x)^a-1\\sim ax$。",
          "variantId": "EQU-V05"
        }
      ],
      "variantId": "EQU-V05",
      "hint": "套 (1+x)^m−1~mx，m=1/3。",
      "title": "(x→0)dfrac((1+x)^(1/3)-1)(x)"
    },
    {
      "id": "EQU-08",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\sin(x^2)}{1-\\cos x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\sin(x^2)}{1-\\cos x}",
      "conclusion": "$2$",
      "answerValue": "2",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "EQU-08；讲义 §1.3.2（L3354–3495）",
          "originalId": "EQU-08"
        }
      ],
      "tags": [
        "复合角",
        "二阶系数"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "因为 $x^2\\to0$，所以 $\\sin(x^2)\\sim x^2$。",
            "$1-\\cos x\\sim\\dfrac{x^2}{2}$。",
            "$\\dfrac{x^2}{x^2/2}=2$。"
          ],
          "evidence": [
            [
              "sin(x^2)~x^2"
            ],
            [
              "1-cosx~x^2/2"
            ],
            [
              "x^2/(x^2/2)=2"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [
        {
          "topic": "equivalent",
          "id": "inner",
          "label": "把复合角误写成自变量",
          "signals": [
            "sin(x^2)~x，",
            "sin(x^2)~x。",
            "正弦等价于x而不是x²"
          ],
          "hint1": "正弦括号里的整个量是什么？",
          "hint2": "在 $\\sin u\\sim u$ 中令 $u=x^2$，确认它趋于零。",
          "variantId": "EQU-V02"
        }
      ],
      "variantId": "EQU-V02",
      "hint": "sin(x²)~x²，1−cos x~x²/2。",
      "title": "(x→0)(sin(x^2))/(1-cos x)"
    },
    {
      "id": "EQU-09",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\sin x-\\tan x}{x^3}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\sin x-\\tan x}{x^3}",
      "conclusion": "$-\\frac{1}{2}$",
      "answerValue": "-1/2",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "EQU-09；讲义 §1.3.2（L3354–3495）；重点难点 §12.2.5",
          "originalId": "EQU-09"
        },
        {
          "file": "project14-2026-2027教材工程/高等数学1/02_重点难点/高等数学I_重点难点与概念问题.md",
          "locator": "C50 解析中的同一例题，概念问答 C50 单独收录",
          "originalId": ""
        },
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L6166–6184",
          "originalId": ""
        }
      ],
      "tags": [
        "低阶抵消",
        "提公因子",
        "三阶精度"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "综合",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "$\\sin x-\\tan x=\\tan x(\\cos x-1)$。",
            "$\\tan x\\sim x$，$\\cos x-1\\sim-\\dfrac{x^2}{2}$。",
            "$\\dfrac{x\\cdot(-x^2/2)}{x^3}=-\\dfrac12$。"
          ],
          "evidence": [
            [
              "sinx-tanx=tanx(cosx-1)",
              "tanx(cosx-1)",
              "tan(x)(cos(x)-1)"
            ],
            [
              "cosx-1~-x^2/2",
              "cosx-1~-x²/2"
            ],
            [
              "x*(-x^2/2)/x^3=-1/2",
              "乘积约去x^3后得-1/2"
            ]
          ],
          "prompt": "分子是两个无穷小之差，能否先把它写成乘积？"
        },
        {
          "topic": "taylor",
          "name": "泰勒公式",
          "stage": 3,
          "conditions": [
            "在 0 处展开到三阶，余项是 $o(x^3)$。"
          ],
          "steps": [
            "$\\sin x=x-x^3/6+o(x^3)$，$\\tan x=x+x^3/3+o(x^3)$。",
            "相减后分子为 $-x^3/2+o(x^3)$。",
            "除以 $x^3$，余项比值趋于 0，得 $-1/2$。"
          ],
          "evidence": [
            [
              "sinx=x-x^3/6+o(x^3)，tanx=x+x^3/3+o(x^3)"
            ],
            [
              "分子=-x^3/2+o(x^3)"
            ],
            [
              "o(x^3)/x^3趋于0，所以-1/2"
            ]
          ],
          "prompt": "先看分母与抵消项的阶数，确定展开点和需要保留的精度。"
        }
      ],
      "topics": [
        "equivalent",
        "taylor"
      ],
      "misconceptions": [
        {
          "topic": "equivalent",
          "id": "cancel",
          "label": "把和差中的两项直接替换",
          "signals": [
            "两项都换成x",
            "把分子换成x-x=0",
            "分子相减得到0",
            "都等价于x所以分子为0"
          ],
          "hint1": "两项的一阶部分抵消，现有近似能说明差是几阶吗？",
          "hint2": "用 $\\sin x=\\tan x\\cos x$ 改写，再把差写成乘积。",
          "variantId": "EQU-V03"
        },
        {
          "topic": "taylor",
          "id": "order",
          "label": "展开精度不足",
          "signals": [
            "一次项抵消就是0",
            "o(x)/x^3趋于0"
          ],
          "hint1": "只展开到一次，余项除以三次幂后能确定趋于零吗？",
          "hint2": "将 $\\sin x$ 和 $\\tan x$ 都展开到三阶。",
          "variantId": "EQU-V03"
        }
      ],
      "variantId": "EQU-V03",
      "hint": "先别急着把 sin x、tan x 都换成 x；先提公因式，把差化成乘积。",
      "title": "(x→0)(sin x-tan x)/(x^3)"
    },
    {
      "id": "EQU-10",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{(1+x)^{3/2}-1}{x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{(1+x)^{3/2}-1}{x}",
      "conclusion": "$\\frac{3}{2}$",
      "answerValue": "3/2",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "EQU-10；讲义 §1.3.2（L3354–3495）",
          "originalId": "EQU-10"
        }
      ],
      "tags": [
        "固定指数",
        "幂函数"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "$m=3/2$ 是固定常数。",
            "$(1+x)^{3/2}-1\\sim\\dfrac32x$。",
            "$\\dfrac{(3/2)x}{x}=\\dfrac32$。"
          ],
          "evidence": [
            [
              "指数固定为3/2",
              "指数m=3/2"
            ],
            [
              "(1+x)^(3/2)-1~3x/2",
              "幂函数差~3x/2"
            ],
            [
              "(3x/2)/x=3/2"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [
        {
          "topic": "equivalent",
          "id": "coefficient",
          "label": "把固定指数取倒数",
          "signals": [
            "(1+x)^(3/2)-1~2x/3",
            "系数是2/3"
          ],
          "hint1": "用的系数是指数本身还是它的倒数？",
          "hint2": "把固定指数代入 $(1+x)^a-1\\sim ax$。",
          "variantId": "EQU-V05"
        }
      ],
      "variantId": "EQU-V05",
      "hint": "套 (1+x)^m−1~mx，m=3/2。",
      "title": "(x→0)dfrac((1+x)^(3/2)-1)(x)"
    },
    {
      "id": "P82",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{\\ln(1+4x)-4x}{x^2}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{\\ln(1+4x)-4x}{x^2}",
      "conclusion": "$-8$",
      "answerValue": "-8",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/02_重点难点/高等数学I_重点难点与概念问题.md",
          "locator": "P82：有一次项抵消的对数极限",
          "originalId": "P82"
        }
      ],
      "tags": [
        "低阶抵消",
        "对数",
        "0/0",
        "二阶精度"
      ],
      "kind": "计算",
      "chapter": "洛必达法则",
      "difficulty": "基础",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "对数真数在0附近为正，原式是 $0/0$。",
            "分子分母可导，去心邻域内分母导数 $2x$ 非零。"
          ],
          "steps": [
            "确认 $0/0$ 及去心邻域内 $2x\\ne0$。",
            "分别求导，经约分得到 $-8/(1+4x)$。",
            "导数比趋于 $-8$。"
          ],
          "evidence": [
            [
              "0/0且分母导数2x非零",
              "0/0且2x不为0",
              "去心邻域内2x非零"
            ],
            [
              "-8/(1+4x)"
            ],
            [
              "-8/(1+4x)趋于-8",
              "直接代入得到-8"
            ]
          ],
          "prompt": "请确认原式的型，并写出对数和分母各自的求导条件。"
        },
        {
          "topic": "taylor",
          "name": "泰勒公式",
          "stage": 3,
          "conditions": [
            "对数真数在0附近为正。",
            "在0处展开到二阶，保留皮亚诺余项。"
          ],
          "steps": [
            "令 $u=4x$，用 $\\ln(1+u)=u-u^2/2+o(u^2)$。",
            "减去一次项后，分子是 $-8x^2+o(x^2)$。",
            "除以 $x^2$，余项比值趋于零，极限为 $-8$。"
          ],
          "evidence": [
            [
              "ln(1+u)=u-u^2/2+o(u^2)",
              "ln(1+u)=u-u²/2+o(u²)"
            ],
            [
              "分子=-8x^2+o(x^2)",
              "-8x²+o(x²)"
            ],
            [
              "o(x^2)/x^2趋于0，结果-8",
              "除以x^2得-8"
            ]
          ],
          "prompt": "一次项相消以后，请先确定需要把对数展开到几阶。"
        }
      ],
      "topics": [
        "lhopital",
        "taylor"
      ],
      "misconceptions": [
        {
          "topic": "lhopital",
          "id": "point",
          "label": "误把趋近点的导数值当作限制",
          "signals": [
            "g'(0)=0所以不能",
            "分母导数在0处为0所以不能",
            "2x在0处为0不能用"
          ],
          "hint1": "法则限制的是趋近点本身，还是附近但不含该点的范围？",
          "hint2": "在 0 的去心邻域，$2x$ 是否为零？同时确认原式的未定型。",
          "variantId": "LH-V01"
        },
        {
          "topic": "taylor",
          "id": "order",
          "label": "展开阶数不足以处理一次项抵消",
          "signals": [
            "4x-4x=0，所以极限也是0",
            "ln(1+4x)~4x所以极限是0",
            "o(x)/x^2趋于0"
          ],
          "hint1": "一次项抵消以后，分母是几阶？已有余项能支持这个精度吗？",
          "hint2": "先把 $\\ln(1+u)$ 展开到二阶，再令 $u=4x$。",
          "variantId": "LH-V01"
        }
      ],
      "variantId": "LH-V01",
      "title": "(x→0)(ln(1+4x)-4x)/(x^2)"
    },
    {
      "id": "P83",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0^+}x^2\\ln x$。",
      "normalizedExpression": "\\lim_{x\\to0^+}x^2\\ln x",
      "conclusion": "$0$",
      "answerValue": "0",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/02_重点难点/高等数学I_重点难点与概念问题.md",
          "locator": "P83：把乘积型改写为商",
          "originalId": "P83"
        }
      ],
      "tags": [
        "单侧极限",
        "乘积型改写",
        "无穷比无穷"
      ],
      "kind": "计算",
      "chapter": "洛必达法则",
      "difficulty": "基础",
      "direction": "从右趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "在 $x>0$ 的右邻域改写成商后，分子与分母分别趋于负无穷和正无穷。",
            "分母导数 $-2x^{-3}$ 非零。"
          ],
          "steps": [
            "把 $x^2\\ln x$ 写成 $\\ln x/x^{-2}$。",
            "分子、分母分别求导，导数比为 $-x^2/2$。",
            "让 $x$ 从右趋向 0，导数比趋于 0。"
          ],
          "evidence": [
            [
              "lnx/(1/x^2)",
              "lnx除以1/x^2",
              "lnx/(x^(-2))"
            ],
            [
              "-x^2/2"
            ],
            [
              "-x^2/2趋于0",
              "导数比趋于0"
            ]
          ],
          "prompt": "请先写出原式的未定型和分母导数在哪一段范围内非零。"
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "topic": "lhopital",
          "id": "product",
          "label": "直接对乘积使用洛必达",
          "signals": [
            "分别对两个因子求导再相乘",
            "直接对乘积用洛必达"
          ],
          "hint1": "法则的适用形式是商还是积？眼前的积能怎样重写？",
          "hint2": "把 $x^2$ 移到分母，先判断 $\\ln x/(1/x^2)$ 的型。",
          "variantId": "LH-V03"
        },
        {
          "topic": "lhopital",
          "id": "zero",
          "label": "把无穷小与发散因子的乘积当成零",
          "signals": [
            "0乘无穷是0",
            "0*∞=0"
          ],
          "hint1": "只凭一个因子趋于零，能判定它与发散因子的乘积吗？",
          "hint2": "先把原式改写为 $\\ln x/(1/x^2)$，再检查商的型。",
          "variantId": "LH-V03"
        }
      ],
      "variantId": "LH-V03",
      "title": "(x→0^+)x^2ln x"
    },
    {
      "id": "G1-C3-A-M06",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to1}\\frac{x^4-4x+3}{x^3-3x+2}$。",
      "normalizedExpression": "\\lim_{x\\to1}\\frac{x^4-4x+3}{x^3-3x+2}",
      "conclusion": "$2$",
      "answerValue": "2",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/03_习题/08_微分中值定理与洛必达法则/微分中值定理与洛必达法则习题.tex",
          "locator": "L256–276，G1-C3-A-M06，改为开放作答",
          "originalId": "G1-C3-A-M06"
        }
      ],
      "tags": [
        "重复洛必达",
        "停止条件",
        "0/0",
        "因式分解"
      ],
      "kind": "计算",
      "chapter": "洛必达法则",
      "difficulty": "提高",
      "direction": "双侧趋于1",
      "role": "practice",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "原商为 $0/0$，分母导数 $3(x-1)(x+1)$ 在1的充分小去心邻域内非零。",
            "第一次求导后仍为 $0/0$，第二次的分母导数 $6x$ 在1附近非零。"
          ],
          "steps": [
            "分别求导，$(4x^3-4)/(3x^2-3)$ 仍是 $0/0$。",
            "再次分别求导得 $12x^2/(6x)=2x$。",
            "直接代入 $x=1$，结果为2。"
          ],
          "evidence": [
            [
              "(4x^3-4)/(3x^2-3)仍为0/0",
              "第一次求导仍为0/0"
            ],
            [
              "12x^2/(6x)=2x"
            ],
            [
              "2x趋于2",
              "代入x=1得到2"
            ]
          ],
          "prompt": "先把分子、分母分别求导，再检查第一次得到的比值能否直接代入。"
        },
        {
          "topic": "other",
          "name": "因式分解",
          "stage": 1,
          "conditions": [
            "在 $x\\ne1$ 的去心邻域内可以约去 $(x-1)^2$。"
          ],
          "steps": [
            "将分子、分母分解为 $(x-1)^2(x^2+2x+3)$ 与 $(x-1)^2(x+2)$。",
            "约去 $(x-1)^2$ 后，直接代入得 $(1+2+3)/3=2$。"
          ],
          "evidence": [
            [
              "(x-1)^2(x^2+2x+3)",
              "分子分母都有(x-1)^2"
            ],
            [
              "(1+2+3)/3=2",
              "(x^2+2x+3)/(x+2)趋于2"
            ]
          ],
          "prompt": "请写出保持原式在去心邻域内等值的变形。"
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "topic": "lhopital",
          "id": "repeat",
          "label": "求导后未重查未定式",
          "signals": [
            "继续第三次求导",
            "第三次洛必达",
            "24x/6",
            "再求导得4"
          ],
          "hint1": "第二次求导所得商在 $x=1$ 处仍是未定式吗？",
          "hint2": "把 $12x^2/(6x)$ 化简后直接代入，检查有没有继续套法则的条件。",
          "variantId": "LH-V02"
        }
      ],
      "variantId": "LH-V02",
      "title": "(x→1)(x^4-4x+3)/(x^3-3x+2)"
    },
    {
      "id": "G1-C3-B-M02",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{e^{x^2}\\cos x-1}{x^2}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{e^{x^2}\\cos x-1}{x^2}",
      "conclusion": "$\\frac{1}{2}$",
      "answerValue": "1/2",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/03_习题/09_泰勒公式与导数的应用/泰勒公式与导数的应用习题.tex",
          "locator": "L175–193，G1-C3-B-M02，改为开放作答",
          "originalId": "G1-C3-B-M02"
        }
      ],
      "tags": [
        "乘积展开",
        "复合展开",
        "二阶精度",
        "0/0"
      ],
      "kind": "计算",
      "chapter": "泰勒公式",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "taylor",
          "name": "泰勒公式",
          "stage": 3,
          "conditions": [
            "两个乘积因子对 $x$ 都保留到二阶，余项为 $o(x^2)$。"
          ],
          "steps": [
            "$e^{x^2}=1+x^2+o(x^2)$，$\\cos x=1-x^2/2+o(x^2)$。",
            "相乘后减一，分子为 $x^2/2+o(x^2)$。",
            "除以 $x^2$ 得 $1/2$。"
          ],
          "evidence": [
            [
              "e^(x^2)=1+x^2+o(x^2)，cosx=1-x^2/2+o(x^2)",
              "二阶项分别是x^2和-x^2/2"
            ],
            [
              "分子=x^2/2+o(x^2)"
            ],
            [
              "除以x^2得1/2"
            ]
          ],
          "prompt": "先看分母与抵消项的阶数，确定展开点和需要保留的精度。"
        },
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "原商为 $0/0$，两函数在附近可导，分母导数 $2x$ 在去心邻域内非零。"
          ],
          "steps": [
            "用乘积法则求分子导数 $e^{x^2}(2x\\cos x-\\sin x)$。",
            "分母求导后，商是 $e^{x^2}(\\cos x-\\sin x/(2x))$，趋于 $1/2$。"
          ],
          "evidence": [
            [
              "2xcosx-sinx"
            ],
            [
              "cosx-sinx/(2x)",
              "sinx/x趋于1，结果1/2"
            ]
          ],
          "prompt": "请先写出原式的未定型和分母导数在哪一段范围内非零。"
        }
      ],
      "topics": [
        "taylor",
        "lhopital"
      ],
      "misconceptions": [
        {
          "topic": "taylor",
          "id": "cosine",
          "label": "乘积展开中漏掉余弦的二阶项",
          "signals": [
            "cosx直接换成1",
            "cosx近似1就够",
            "cosx=1，所以结果是1"
          ],
          "hint1": "常数项抵消以后，两个因子分别贡献了哪一阶的项？",
          "hint2": "分开写出 $e^{x^2}$ 和 $\\cos x$ 的二阶式和余项，再相乘并减 1。",
          "variantId": "TAY-V01"
        }
      ],
      "variantId": "TAY-V01",
      "title": "(x→0)frac(e^(x^2)cos x-1)(x^2)"
    },
    {
      "id": "LECT-TAYLOR-6189",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{\\sin x-x\\cos x}{\\sin^3x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{\\sin x-x\\cos x}{\\sin^3x}",
      "conclusion": "$\\frac{1}{3}$",
      "answerValue": "1/3",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L6187–6205：比较分子和分母的最低阶",
          "originalId": ""
        }
      ],
      "tags": [
        "三阶精度",
        "低阶抵消",
        "0/0"
      ],
      "kind": "计算",
      "chapter": "泰勒公式",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "practice",
      "solutions": [
        {
          "topic": "taylor",
          "name": "泰勒公式",
          "stage": 3,
          "conditions": [
            "在 0 处将正弦展开到三阶，将余弦展开到二阶后再乘 $x$，两个分子余项都为 $o(x^3)$。"
          ],
          "steps": [
            "$\\sin x=x-x^3/6+o(x^3)$，$x\\cos x=x-x^3/2+o(x^3)$。",
            "分子相减得 $x^3/3+o(x^3)$。",
            "$\\sin^3x\\sim x^3$，商趋于 $1/3$。"
          ],
          "evidence": [
            [
              "sinx=x-x^3/6+o(x^3)，xcosx=x-x^3/2+o(x^3)",
              "三阶项分别是-x^3/6和-x^3/2"
            ],
            [
              "分子=x^3/3+o(x^3)"
            ],
            [
              "sin^3x~x^3"
            ]
          ],
          "prompt": "先看分母与抵消项的阶数，确定展开点和需要保留的精度。"
        },
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "原式为 $0/0$，分母导数 $3\\sin^2x\\cos x$ 在 0 的充分小去心邻域内非零。"
          ],
          "steps": [
            "分子、分母的导数分别是 $x\\sin x$ 与 $3\\sin^2x\\cos x$。",
            "商化为 $x/(3\\sin x\\cos x)$，用重要极限得到 $1/3$。"
          ],
          "evidence": [
            [
              "分子导数是xsinx",
              "分母导数3sin^2xcosx"
            ],
            [
              "x/(3sinxcosx)"
            ]
          ],
          "prompt": "请先写出原式的未定型和分母导数在哪一段范围内非零。"
        }
      ],
      "topics": [
        "taylor",
        "lhopital"
      ],
      "misconceptions": [
        {
          "topic": "taylor",
          "id": "order",
          "label": "遗漏了余弦乘以 x 后的三次项",
          "signals": [
            "xcosx直接换成x",
            "只展开sinx",
            "xcosx就等于x"
          ],
          "hint1": "余弦中的哪一项在乘上 $x$ 后会成为三次项？",
          "hint2": "将 $\\cos x$ 展开到二阶后乘上 $x$，再和 $\\sin x$ 的三阶式相减。",
          "variantId": "TAY-V02"
        }
      ],
      "variantId": "TAY-V02",
      "title": "(x→0)(sin x-xcos x)/(sin^3x)"
    },
    {
      "id": "EQU-V01",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{\\tan3x}{\\sin4x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{\\tan3x}{\\sin4x}",
      "conclusion": "$\\frac{3}{4}$",
      "answerValue": "3/4",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 EQU-01",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "0/0"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "variant",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "$\\tan3x\\sim3x$，$\\sin4x\\sim4x$。",
            "分别替换两个乘除因子，约去 $x$ 得 $3/4$。"
          ],
          "evidence": [
            [
              "tan3x~3x，sin4x~4x",
              "tan(3x)~3x且sin(4x)~4x"
            ],
            [
              "3x/4x=3/4",
              "(3x)/(4x)=3/4"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [],
      "title": "(x→0)(tan3x)/(sin4x)"
    },
    {
      "id": "EQU-V02",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{\\sin(2x^2)}{\\cos3x-1}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{\\sin(2x^2)}{\\cos3x-1}",
      "conclusion": "$-\\frac{4}{9}$",
      "answerValue": "-4/9",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 EQU-03 等",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "复合角",
        "减法顺序"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "variant",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "$\\sin(2x^2)\\sim2x^2$。",
            "$\\cos3x-1\\sim-(3x)^2/2=-9x^2/2$。",
            "约掉 $x^2$，极限为 $-4/9$。"
          ],
          "evidence": [
            [
              "sin(2x^2)~2x^2",
              "分子~2x^2"
            ],
            [
              "cos3x-1~-9x^2/2",
              "分母~-9x^2/2"
            ],
            [
              "(2x^2)/(-9x^2/2)=-4/9",
              "2除以-9/2得-4/9"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [],
      "title": "(x→0)(sin(2x^2))/(cos3x-1)"
    },
    {
      "id": "EQU-V03",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{\\tan(2x)-\\sin(2x)}{x^3}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{\\tan(2x)-\\sin(2x)}{x^3}",
      "conclusion": "$4$",
      "answerValue": "4",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 EQU-09",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "低阶抵消",
        "三阶精度"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "variant",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "分子恒等于 $\\tan(2x)(1-\\cos(2x))$。",
            "两个因子分别等价于 $2x$ 与 $2x^2$。",
            "相乘后与 $x^3$ 的比值趋于 4。"
          ],
          "evidence": [
            [
              "tan(2x)(1-cos(2x))",
              "tan2x(1-cos2x)"
            ],
            [
              "tan2x~2x且1-cos2x~2x^2",
              "两因子等价于2x和2x^2"
            ],
            [
              "4x^3/x^3=4"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        },
        {
          "topic": "taylor",
          "name": "泰勒公式",
          "stage": 3,
          "conditions": [
            "将正切和正弦都展开到三阶，代入 $2x$ 后余项仍是 $o(x^3)$。"
          ],
          "steps": [
            "$\\tan(2x)=2x+8x^3/3+o(x^3)$，$\\sin(2x)=2x-8x^3/6+o(x^3)$。",
            "相减得 $4x^3+o(x^3)$，除以 $x^3$ 得极限4。"
          ],
          "evidence": [
            [
              "tan(2x)=2x+8x^3/3+o(x^3)，sin(2x)=2x-8x^3/6+o(x^3)",
              "三次项8x^3/3和-8x^3/6"
            ],
            [
              "4x^3+o(x^3)"
            ]
          ],
          "prompt": "先看分母与抵消项的阶数，确定展开点和需要保留的精度。"
        }
      ],
      "topics": [
        "equivalent",
        "taylor"
      ],
      "misconceptions": [],
      "title": "(x→0)(tan(2x)-sin(2x))/(x^3)"
    },
    {
      "id": "EQU-V04",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{\\sin(3x)}{x^2+2x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{\\sin(3x)}{x^2+2x}",
      "conclusion": "$\\frac{3}{2}$",
      "answerValue": "3/2",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 EQU-02",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "提公因子"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "variant",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "所有等价关系对应同一趋近过程。",
            "先验证各个乘除因子的等价关系，再在去心邻域内处理商。"
          ],
          "steps": [
            "把分母写成 $x(x+2)$。",
            "用 $\\sin(3x)\\sim3x$ 并约去 $x$，极限为 $3/2$。"
          ],
          "evidence": [
            [
              "x^2+2x=x(x+2)",
              "x²+2x=x(x+2)"
            ],
            [
              "3/(x+2)趋于3/2"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [],
      "title": "(x→0)(sin(3x))/(x^2+2x)"
    },
    {
      "id": "EQU-V05",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{(1+x)^{5/2}-1}{x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{(1+x)^{5/2}-1}{x}",
      "conclusion": "$\\frac{5}{2}$",
      "answerValue": "5/2",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 EQU-05、EQU-07、EQU-10",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "固定指数"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "variant",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "在0的充分小邻域 $1+x>0$，幂指数固定为 $5/2$。"
          ],
          "steps": [
            "用 $(1+x)^a-1\\sim ax$ 得分子等价于 $5x/2$。",
            "约掉 $x$，极限为 $5/2$。"
          ],
          "evidence": [
            [
              "(1+x)^(5/2)-1~5x/2",
              "分子~5x/2"
            ],
            [
              "(5x/2)/x=5/2",
              "约去x后得5/2"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [],
      "title": "(x→0)frac((1+x)^(5/2)-1)(x)"
    },
    {
      "id": "EQU-V06",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{\\sin(4x)}{\\sqrt{1+2x}-1}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{\\sin(4x)}{\\sqrt{1+2x}-1}",
      "conclusion": "$4$",
      "answerValue": "4",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 EQU-06",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "分母系数"
      ],
      "kind": "计算",
      "chapter": "极限运算与存在",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "variant",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "同一趋近过程，$1+2x>0$ 在0的附近成立。"
          ],
          "steps": [
            "$\\sin(4x)\\sim4x$，$\\sqrt{1+2x}-1\\sim(2x)/2=x$。",
            "替换后约去 $x$，极限为4。"
          ],
          "evidence": [
            [
              "sin(4x)~4x，sqrt(1+2x)-1~x",
              "分子~4x且根式差~x"
            ],
            [
              "4x/x=4"
            ]
          ],
          "prompt": "先写出原式的结构，并说明哪一部分可以作整体等价替换。"
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [],
      "title": "(x→0)frac(sin(4x))(√(1+2x)-1)"
    },
    {
      "id": "LH-V01",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{\\ln(1+2x)-2x}{x^2}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{\\ln(1+2x)-2x}{x^2}",
      "conclusion": "$-2$",
      "answerValue": "-2",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 P82",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "二阶精度",
        "低阶抵消"
      ],
      "kind": "计算",
      "chapter": "洛必达法则",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "variant",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "对数真数在0附近为正，原式是 $0/0$。",
            "分子分母可导，去心邻域内分母导数 $2x$ 非零。"
          ],
          "steps": [
            "确认 $0/0$ 及去心邻域内 $2x\\ne0$。",
            "分别求导，经约分得到 $-2/(1+2x)$。",
            "导数比趋于 $-2$。"
          ],
          "evidence": [
            [
              "0/0且分母导数2x非零",
              "0/0且2x不为0",
              "去心邻域内2x非零"
            ],
            [
              "-2/(1+2x)"
            ],
            [
              "-2/(1+2x)趋于-2",
              "直接代入得到-2"
            ]
          ],
          "prompt": "请先写出原式的未定型和分母导数在哪一段范围内非零。"
        },
        {
          "topic": "taylor",
          "name": "泰勒公式",
          "stage": 3,
          "conditions": [
            "对数真数在0附近为正。",
            "在0处展开到二阶，保留皮亚诺余项。"
          ],
          "steps": [
            "令 $u=2x$，用 $\\ln(1+u)=u-u^2/2+o(u^2)$。",
            "减去一次项后，分子是 $-2x^2+o(x^2)$。",
            "除以 $x^2$，余项比值趋于零，极限为 $-2$。"
          ],
          "evidence": [
            [
              "ln(1+u)=u-u^2/2+o(u^2)",
              "ln(1+u)=u-u²/2+o(u²)"
            ],
            [
              "分子=-2x^2+o(x^2)",
              "-2x²+o(x²)"
            ],
            [
              "o(x^2)/x^2趋于0，结果-2",
              "除以x^2得-2"
            ]
          ],
          "prompt": "先看分母与抵消项的阶数，确定展开点和需要保留的精度。"
        }
      ],
      "topics": [
        "lhopital",
        "taylor"
      ],
      "misconceptions": [],
      "title": "(x→0)(ln(1+2x)-2x)/(x^2)"
    },
    {
      "id": "LH-V02",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to1}\\frac{x^4-1-4(x-1)}{(x-1)^2(x+3)}$。",
      "normalizedExpression": "\\lim_{x\\to1}\\frac{x^4-1-4(x-1)}{(x-1)^2(x+3)}",
      "conclusion": "$\\frac{3}{2}$",
      "answerValue": "3/2",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 G1-C3-A-M06",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "重复洛必达",
        "停止条件"
      ],
      "kind": "计算",
      "chapter": "洛必达法则",
      "difficulty": "提高",
      "direction": "双侧趋于1",
      "role": "variant",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "原商和求导一次后的商均为 $0/0$。",
            "两次求导的分母分别为 $(x-1)(3x+5)$ 与 $6x+2$，在所需去心邻域内非零。"
          ],
          "steps": [
            "第一次得到 $(4x^3-4)/((x-1)(3x+5))$，仍是 $0/0$。",
            "第二次得到 $12x^2/(6x+2)$，直接代入极限为 $3/2$。"
          ],
          "evidence": [
            [
              "(4x^3-4)/((x-1)(3x+5))",
              "第一次求导仍为0/0"
            ],
            [
              "12x^2/(6x+2)趋于3/2",
              "代入12/8=3/2"
            ]
          ],
          "prompt": "请先写出原式的未定型和分母导数在哪一段范围内非零。"
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [],
      "title": "(x→1)(x^4-1-4(x-1))/((x-1)^2(x+3))"
    },
    {
      "id": "LH-V03",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0^+}x^3\\ln x$。",
      "normalizedExpression": "\\lim_{x\\to0^+}x^3\\ln x",
      "conclusion": "$0$",
      "answerValue": "0",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 P83",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "单侧极限",
        "乘积型改写"
      ],
      "kind": "计算",
      "chapter": "洛必达法则",
      "difficulty": "提高",
      "direction": "从右趋于0",
      "role": "variant",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "在 $x>0$ 的右邻域改写成商后，分子与分母分别趋于负无穷和正无穷。",
            "分母导数 $-3x^{-4}$ 非零。"
          ],
          "steps": [
            "把 $x^3\\ln x$ 写成 $\\ln x/x^{-3}$。",
            "分子、分母分别求导，导数比为 $-x^3/3$。",
            "让 $x$ 从右趋向 0，导数比趋于 0。"
          ],
          "evidence": [
            [
              "lnx/(1/x^3)",
              "lnx除以1/x^3",
              "lnx/(x^(-3))"
            ],
            [
              "-x^3/3"
            ],
            [
              "-x^3/3趋于0",
              "导数比趋于0"
            ]
          ],
          "prompt": "请先写出原式的未定型和分母导数在哪一段范围内非零。"
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [],
      "title": "(x→0^+)x^3ln x"
    },
    {
      "id": "TAY-V01",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{e^{2x^2}\\cos x-1}{x^2}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{e^{2x^2}\\cos x-1}{x^2}",
      "conclusion": "$\\frac{3}{2}$",
      "answerValue": "3/2",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 G1-C3-B-M02",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "乘积展开",
        "二阶精度"
      ],
      "kind": "计算",
      "chapter": "泰勒公式",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "variant",
      "solutions": [
        {
          "topic": "taylor",
          "name": "泰勒公式",
          "stage": 3,
          "conditions": [
            "乘积两个因子均保留到二阶，余项为 $o(x^2)$。"
          ],
          "steps": [
            "$e^{2x^2}=1+2x^2+o(x^2)$，$\\cos x=1-x^2/2+o(x^2)$。",
            "相乘减一剩 $3x^2/2+o(x^2)$，除以 $x^2$ 得 $3/2$。"
          ],
          "evidence": [
            [
              "e^(2x^2)=1+2x^2+o(x^2)，cosx=1-x^2/2+o(x^2)",
              "两项二阶贡献2x^2和-x^2/2"
            ],
            [
              "3x^2/2+o(x^2)",
              "除以x^2后得到3/2"
            ]
          ],
          "prompt": "先看分母与抵消项的阶数，确定展开点和需要保留的精度。"
        },
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "原商是 $0/0$，两函数在附近可导，分母导数 $2x$ 在去心邻域非零。"
          ],
          "steps": [
            "用乘积法则得分子导数 $e^{2x^2}(4x\\cos x-\\sin x)$。",
            "导数比为 $e^{2x^2}(2\\cos x-\\sin x/(2x))$，直接求得极限 $3/2$。"
          ],
          "evidence": [
            [
              "4xcosx-sinx"
            ],
            [
              "2cosx-sinx/(2x)",
              "2-1/2=3/2"
            ]
          ],
          "prompt": "请先写出原式的未定型和分母导数在哪一段范围内非零。"
        }
      ],
      "topics": [
        "taylor",
        "lhopital"
      ],
      "misconceptions": [],
      "title": "(x→0)frac(e^(2x^2)cos x-1)(x^2)"
    },
    {
      "id": "TAY-V02",
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\frac{\\sin(2x)-2x\\cos(2x)}{x^3}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{\\sin(2x)-2x\\cos(2x)}{x^3}",
      "conclusion": "$\\frac{8}{3}$",
      "answerValue": "8/3",
      "sources": [
        {
          "file": "",
          "locator": "本项目自编变式，参照 LECT-TAYLOR-6189",
          "originalId": ""
        }
      ],
      "tags": [
        "变式",
        "低阶抵消",
        "三阶精度"
      ],
      "kind": "计算",
      "chapter": "泰勒公式",
      "difficulty": "提高",
      "direction": "双侧趋于0",
      "role": "variant",
      "solutions": [
        {
          "topic": "taylor",
          "name": "泰勒公式",
          "stage": 3,
          "conditions": [
            "展开点为0，正弦保留到三阶，余弦保留到二阶再乘 $2x$。"
          ],
          "steps": [
            "$\\sin(2x)=2x-4x^3/3+o(x^3)$，$2x\\cos(2x)=2x-4x^3+o(x^3)$。",
            "相减得 $8x^3/3+o(x^3)$，除以 $x^3$ 得 $8/3$。"
          ],
          "evidence": [
            [
              "sin(2x)=2x-4x^3/3+o(x^3)，2xcos(2x)=2x-4x^3+o(x^3)",
              "三次项分别是-4x^3/3和-4x^3"
            ],
            [
              "8x^3/3+o(x^3)",
              "除以x^3后得8/3"
            ]
          ],
          "prompt": "先看分母与抵消项的阶数，确定展开点和需要保留的精度。"
        },
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "原商是 $0/0$，两函数在附近可导，分母导数 $3x^2$ 在去心邻域非零。"
          ],
          "steps": [
            "分子导数是 $4x\\sin(2x)$，分母导数是 $3x^2$。",
            "导数比化成 $4\\sin(2x)/(3x)$，极限为 $8/3$。"
          ],
          "evidence": [
            [
              "分子导数是4xsin(2x)",
              "分子导数4xsin2x"
            ],
            [
              "4sin(2x)/(3x)",
              "sin(2x)/x趋于2，所以8/3"
            ]
          ],
          "prompt": "请先写出原式的未定型和分母导数在哪一段范围内非零。"
        }
      ],
      "topics": [
        "taylor",
        "lhopital"
      ],
      "misconceptions": [],
      "title": "(x→0)(sin(2x)-2xcos(2x))/(x^3)"
    },
    {
      "id": "SUB-01",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "SUB-01 · 讲义 §1.4.2（L3822–3962）；§1.2.3（L2639–2670）",
          "originalId": "SUB-01"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 2}(x^2-3x+4)$。",
      "direction": "x →  2",
      "tags": [
        "直接代入",
        "确定值"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "函数极限",
      "conclusion": "$2$",
      "answerValue": "2",
      "normalizedExpression": "\\lim_{x\\to 2}(x^2-3x+4)",
      "solutions": [
        {
          "topic": "substitute",
          "name": "直接代入",
          "stage": 1,
          "conditions": [
            "必须先确认连续性，不能把 ∞ 当作数代入",
            "若得到 0/0 或 ∞/∞，不能下结论"
          ],
          "steps": [
            "多项式在 $x=2$ 连续，因此 $\\lim\\limits_{x\\to2}(x^2-3x+4)$ 等于函数在 $x=2$ 处的值。",
            "$2^2-3\\cdot2+4=4-6+4=2$。"
          ],
          "evidence": [
            [
              "多项式在 $x=2$ 连续，因此 $\\lim\\limits_{x\\to2}(x^2-3x+4)$ 等于函数在 $x=2$ 处的值。"
            ],
            [
              "$2^2-3\\cdot2+4=4-6+4=2$。"
            ]
          ],
          "prompt": "先算一下 x=2 时这个多项式的值，看看代进去会不会出问题。",
          "guidance": {
            "start": "先算一下 x=2 时这个多项式的值，看看代进去会不会出问题。",
            "method": "先算一下 x=2 时这个多项式的值，看看代进去会不会出问题。 必须先确认连续性，不能把 ∞ 当作数代入",
            "why": "不是所有极限都要变形。先代入，能直接算出确定值就不要绕路。",
            "next": [
              "现在分别计算二次项、一次项和常数项，再把它们相加。",
              "现在分别计算二次项、一次项和常数项，再把它们相加。"
            ],
            "check": "不是所有极限都要变形。先代入，能直接算出确定值就不要绕路。\n先算一下 x=2 时这个多项式的值，看看代进去会不会出问题。"
          }
        }
      ],
      "topics": [
        "substitute"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查分母在趋近点是否非零。",
          "signals": [
            "分母为零也能直接代入"
          ],
          "hint1": "先检查分母在趋近点是否非零。",
          "hint2": "商法则要求分母的极限非零，先分别求分子分母的极限。"
        }
      ],
      "role": "practice",
      "variantId": "SUB-02",
      "title": "(x→ 2)(x^2-3x+4)"
    },
    {
      "id": "SUB-02",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "SUB-02 · 讲义 §1.4.2（L3822–3962）",
          "originalId": "SUB-02"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 1}\\dfrac{2x+1}{x^2+3}$。",
      "direction": "x →  1",
      "tags": [
        "直接代入",
        "确定值"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "函数极限",
      "conclusion": "$\\dfrac34$",
      "answerValue": "\\dfrac34",
      "normalizedExpression": "\\lim_{x\\to 1}\\dfrac{2x+1}{x^2+3}",
      "solutions": [
        {
          "topic": "substitute",
          "name": "直接代入",
          "stage": 1,
          "conditions": [
            "必须先确认连续性，不能把 ∞ 当作数代入",
            "若得到 0/0 或 ∞/∞，不能下结论"
          ],
          "steps": [
            "当 $x\\to1$ 时，$x^2+3\\to4\\ne0$，商的极限法则有条件使用。",
            "$\\dfrac{2\\cdot1+1}{1^2+3}=\\dfrac34$。"
          ],
          "evidence": [
            [
              "当 $x\\to1$ 时，$x^2+3\\to4\\ne0$，商的极限法则有条件使用。"
            ],
            [
              "$\\dfrac{2\\cdot1+1}{1^2+3}=\\dfrac34$。"
            ]
          ],
          "prompt": "先看分母在 x=1 的值；如果它不是 0，直接算函数值。",
          "guidance": {
            "start": "先看分母在 x=1 的值；如果它不是 0，直接算函数值。",
            "method": "先看分母在 x=1 的值；如果它不是 0，直接算函数值。 必须先确认连续性，不能把 ∞ 当作数代入",
            "why": "商的极限法则要先检查分母极限非零，再代入分子、分母。",
            "next": [
              "分母在趋近点不为零。把分子和分母分别代入，再求它们的比。",
              "分母在趋近点不为零。把分子和分母分别代入，再求它们的比。"
            ],
            "check": "商的极限法则要先检查分母极限非零，再代入分子、分母。\n先看分母在 x=1 的值；如果它不是 0，直接算函数值。"
          }
        }
      ],
      "topics": [
        "substitute"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查分母在趋近点是否非零。",
          "signals": [
            "分母为零也能直接代入"
          ],
          "hint1": "先检查分母在趋近点是否非零。",
          "hint2": "商法则要求分母的极限非零，先分别求分子分母的极限。"
        }
      ],
      "role": "practice",
      "variantId": "SUB-03",
      "title": "(x→ 1)(2x+1)/(x^2+3)"
    },
    {
      "id": "SUB-03",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "SUB-03 · 讲义 §1.4.2（L3822–3962）",
          "originalId": "SUB-03"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 3}\\sqrt{x^3-1}$。",
      "direction": "x →  3",
      "tags": [
        "直接代入",
        "确定值"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "函数极限",
      "conclusion": "$\\sqrt{26}$",
      "answerValue": "\\sqrt{26}",
      "normalizedExpression": "\\lim_{x\\to 3}\\sqrt{x^3-1}",
      "solutions": [
        {
          "topic": "substitute",
          "name": "直接代入",
          "stage": 1,
          "conditions": [
            "必须先确认连续性，不能把 ∞ 当作数代入",
            "若得到 0/0 或 ∞/∞，不能下结论"
          ],
          "steps": [
            "在 $x=3$ 附近 $x^3-1>0$，根式有意义。",
            "$\\sqrt{3^3-1}=\\sqrt{26}$。"
          ],
          "evidence": [
            [
              "在 $x=3$ 附近 $x^3-1>0$，根式有意义。"
            ],
            [
              "$\\sqrt{3^3-1}=\\sqrt{26}$。"
            ]
          ],
          "prompt": "根号里面的式子在 x=3 附近正常吗？",
          "guidance": {
            "start": "根号里面的式子在 x=3 附近正常吗？",
            "method": "根号里面的式子在 x=3 附近正常吗？ 必须先确认连续性，不能把 ∞ 当作数代入",
            "why": "根号函数也是初等函数，在定义区间内连续；先确认根号内有意义，再代入。",
            "next": [
              "根号内在 3 附近为正。先计算 $3^3-1$，最后保留根号。",
              "根号内在 3 附近为正。先计算 $3^3-1$，最后保留根号。"
            ],
            "check": "根号函数也是初等函数，在定义区间内连续；先确认根号内有意义，再代入。\n根号里面的式子在 x=3 附近正常吗？"
          }
        }
      ],
      "topics": [
        "substitute"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查分母在趋近点是否非零。",
          "signals": [
            "分母为零也能直接代入"
          ],
          "hint1": "先检查分母在趋近点是否非零。",
          "hint2": "商法则要求分母的极限非零，先分别求分子分母的极限。"
        }
      ],
      "role": "practice",
      "variantId": "SUB-04",
      "title": "(x→ 3)√(x^3-1)"
    },
    {
      "id": "SUB-04",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "SUB-04 · 讲义 §1.4.2（L3822–3962）",
          "originalId": "SUB-04"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to\\pi/4}\\tan x$。",
      "direction": "x → \\pi/4",
      "tags": [
        "直接代入",
        "确定值"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "函数极限",
      "conclusion": "$1$",
      "answerValue": "1",
      "normalizedExpression": "\\lim_{x\\to\\pi/4}\\tan x",
      "solutions": [
        {
          "topic": "substitute",
          "name": "直接代入",
          "stage": 1,
          "conditions": [
            "必须先确认连续性，不能把 ∞ 当作数代入",
            "若得到 0/0 或 ∞/∞，不能下结论"
          ],
          "steps": [
            "$\\cos(\\pi/4)=\\sqrt2/2\\ne0$，$\\tan x$ 在 $\\pi/4$ 附近连续。",
            "$\\tan\\dfrac\\pi4=1$。"
          ],
          "evidence": [
            [
              "$\\cos(\\pi/4)=\\sqrt2/2\\ne0$，$\\tan x$ 在 $\\pi/4$ 附近连续。"
            ],
            [
              "$\\tan\\dfrac\\pi4=1$。"
            ]
          ],
          "prompt": "x=π/4 在 tan x 的定义区间内吗？",
          "guidance": {
            "start": "x=π/4 在 tan x 的定义区间内吗？",
            "method": "x=π/4 在 tan x 的定义区间内吗？ 必须先确认连续性，不能把 ∞ 当作数代入",
            "why": "看到三角就想到重要极限是常见误判；先检查是否只是连续点代值。",
            "next": [
              "角度 $\\pi/4$ 附近的余弦不为零。把正切写成正弦除以余弦求值。",
              "角度 $\\pi/4$ 附近的余弦不为零。把正切写成正弦除以余弦求值。"
            ],
            "check": "看到三角就想到重要极限是常见误判；先检查是否只是连续点代值。\nx=π/4 在 tan x 的定义区间内吗？"
          }
        }
      ],
      "topics": [
        "substitute"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查分母在趋近点是否非零。",
          "signals": [
            "分母为零也能直接代入"
          ],
          "hint1": "先检查分母在趋近点是否非零。",
          "hint2": "商法则要求分母的极限非零，先分别求分子分母的极限。"
        }
      ],
      "role": "practice",
      "variantId": "SUB-05",
      "title": "(x→π/4)tan x"
    },
    {
      "id": "SUB-05",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "SUB-05 · 讲义 §1.4.2（L3822–3962）",
          "originalId": "SUB-05"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 0}\\dfrac{\\sin x+\\cos x}{1+x}$。",
      "direction": "x →  0",
      "tags": [
        "直接代入",
        "确定值"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "函数极限",
      "conclusion": "$1$",
      "answerValue": "1",
      "normalizedExpression": "\\lim_{x\\to 0}\\dfrac{\\sin x+\\cos x}{1+x}",
      "solutions": [
        {
          "topic": "substitute",
          "name": "直接代入",
          "stage": 1,
          "conditions": [
            "必须先确认连续性，不能把 ∞ 当作数代入",
            "若得到 0/0 或 ∞/∞，不能下结论"
          ],
          "steps": [
            "不要因为出现 $\\sin x$ 就拆结构。分子、分母在 $x=0$ 附近都连续。",
            "$1+x\\to1\\ne0$。",
            "$\\dfrac{\\sin0+\\cos0}{1+0}=\\dfrac{0+1}{1}=1$。"
          ],
          "evidence": [
            [
              "不要因为出现 $\\sin x$ 就拆结构。分子、分母在 $x=0$ 附近都连续。"
            ],
            [
              "$1+x\\to1\\ne0$。"
            ],
            [
              "$\\dfrac{\\sin0+\\cos0}{1+0}=\\dfrac{0+1}{1}=1$。"
            ]
          ],
          "prompt": "先算分子、分母在 x=0 的值；这是不是一个连续的初等函数？",
          "guidance": {
            "start": "先算分子、分母在 x=0 的值；这是不是一个连续的初等函数？",
            "method": "先算分子、分母在 x=0 的值；这是不是一个连续的初等函数？ 必须先确认连续性，不能把 ∞ 当作数代入",
            "why": "三角函数的极限不都要用第一个重要极限；整体连续时先代值。",
            "next": [
              "分别写出正弦、余弦和分母在 0 处的值，再使用商法则。",
              "分别写出正弦、余弦和分母在 0 处的值，再使用商法则。",
              "分别写出正弦、余弦和分母在 0 处的值，再使用商法则。"
            ],
            "check": "三角函数的极限不都要用第一个重要极限；整体连续时先代值。\n先算分子、分母在 x=0 的值；这是不是一个连续的初等函数？"
          }
        }
      ],
      "topics": [
        "substitute"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查分母在趋近点是否非零。",
          "signals": [
            "分母为零也能直接代入"
          ],
          "hint1": "先检查分母在趋近点是否非零。",
          "hint2": "商法则要求分母的极限非零，先分别求分子分母的极限。"
        }
      ],
      "role": "practice",
      "variantId": "SUB-01",
      "title": "(x→ 0)(sin x+cos x)/(1+x)"
    },
    {
      "id": "ALG-01",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "ALG-01 · 讲义 §1.2.3（L2639–2670）；重点难点 §9.2.2",
          "originalId": "ALG-01"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 3}\\dfrac{x^2-9}{x-3}$。",
      "direction": "x →  3",
      "tags": [
        "因式分解 / 展开 / 通分",
        "0/0"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$6$",
      "answerValue": "6",
      "normalizedExpression": "\\lim_{x\\to 3}\\dfrac{x^2-9}{x-3}",
      "solutions": [
        {
          "topic": "algebra",
          "name": "因式分解 / 展开 / 通分",
          "stage": 1,
          "conditions": [
            "变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "约分后要重新检查分母极限是否非零"
          ],
          "steps": [
            "当 $x\\to3$ 时，分子、分母都趋于 0，是 $0/0$ 型。",
            "$x^2-9=(x-3)(x+3)$。",
            "当 $x\\ne3$ 时，原式 $=x+3$，所以极限为 $3+3=6$。"
          ],
          "evidence": [
            [
              "当 $x\\to3$ 时，分子、分母都趋于 0，是 $0/0$ 型。"
            ],
            [
              "$x^2-9=(x-3)(x+3)$。"
            ],
            [
              "当 $x\\ne3$ 时，原式 $=x+3$，所以极限为 $3+3=6$。"
            ]
          ],
          "prompt": "先代入 x=3，看看分子、分母各是多少。",
          "guidance": {
            "start": "先代入 x=3，看看分子、分母各是多少。",
            "method": "先代入 x=3，看看分子、分母各是多少。 变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "why": "约分只在 x≠3 时进行；极限恰恰不关心 x=3 这一点。",
            "next": [
              "分子分母都有 $x-3$。在去心邻域约去它，留下哪个一次式？",
              "现在把 3 代入剩下的式子。",
              "现在把 3 代入剩下的式子。"
            ],
            "check": "约分只在 x≠3 时进行；极限恰恰不关心 x=3 这一点。\n先代入 x=3，看看分子、分母各是多少。"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-02",
      "title": "(x→ 3)(x^2-9)/(x-3)"
    },
    {
      "id": "ALG-02",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "ALG-02 · 讲义 §1.2.3（L2639–2670）",
          "originalId": "ALG-02"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 2}\\dfrac{x^2+x-6}{x-2}$。",
      "direction": "x →  2",
      "tags": [
        "因式分解 / 展开 / 通分",
        "0/0"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$5$",
      "answerValue": "5",
      "normalizedExpression": "\\lim_{x\\to 2}\\dfrac{x^2+x-6}{x-2}",
      "solutions": [
        {
          "topic": "algebra",
          "name": "因式分解 / 展开 / 通分",
          "stage": 1,
          "conditions": [
            "变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "约分后要重新检查分母极限是否非零"
          ],
          "steps": [
            "$2^2+2-6=0$，分母也为 0。",
            "$x^2+x-6=(x-2)(x+3)$。",
            "$\\dfrac{(x-2)(x+3)}{x-2}=x+3\\to5$。"
          ],
          "evidence": [
            [
              "$2^2+2-6=0$，分母也为 0。"
            ],
            [
              "$x^2+x-6=(x-2)(x+3)$。"
            ],
            [
              "$\\dfrac{(x-2)(x+3)}{x-2}=x+3\\to5$。"
            ]
          ],
          "prompt": "分子能不能分解出 x−2？",
          "guidance": {
            "start": "分子能不能分解出 x−2？",
            "method": "分子能不能分解出 x−2？ 变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "why": "先看能不能消去导致 0 的因子，不要急着把分子拆成两个极限。",
            "next": [
              "找两个数，乘积为 $-6$、和为 1，把分子分解。",
              "约掉 $x-2$ 后，哪个因子的极限留下来？",
              "约掉 $x-2$ 后，哪个因子的极限留下来？"
            ],
            "check": "先看能不能消去导致 0 的因子，不要急着把分子拆成两个极限。\n分子能不能分解出 x−2？"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-03",
      "title": "(x→ 2)(x^2+x-6)/(x-2)"
    },
    {
      "id": "ALG-03",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "ALG-03 · 讲义 §1.2.3（L2639–2670）",
          "originalId": "ALG-03"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 1}\\dfrac{x^3-1}{x-1}$。",
      "direction": "x →  1",
      "tags": [
        "因式分解 / 展开 / 通分",
        "0/0"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$3$",
      "answerValue": "3",
      "normalizedExpression": "\\lim_{x\\to 1}\\dfrac{x^3-1}{x-1}",
      "solutions": [
        {
          "topic": "algebra",
          "name": "因式分解 / 展开 / 通分",
          "stage": 1,
          "conditions": [
            "变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "约分后要重新检查分母极限是否非零"
          ],
          "steps": [
            "$x^3-1=(x-1)(x^2+x+1)$。",
            "当 $x\\ne1$ 时，原式 $=x^2+x+1$。",
            "$1^2+1+1=3$。"
          ],
          "evidence": [
            [
              "$x^3-1=(x-1)(x^2+x+1)$。"
            ],
            [
              "当 $x\\ne1$ 时，原式 $=x^2+x+1$。"
            ],
            [
              "$1^2+1+1=3$。"
            ]
          ],
          "prompt": "立方差公式是什么？",
          "guidance": {
            "start": "立方差公式是什么？",
            "method": "立方差公式是什么？ 变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "why": "立方差不是只背结果，要看清它能约掉哪一个零因子。",
            "next": [
              "用立方差公式写成三个因子之和乘 $x-1$。",
              "约分后把三个剩余项在 1 处取值。",
              "约分后把三个剩余项在 1 处取值。"
            ],
            "check": "立方差不是只背结果，要看清它能约掉哪一个零因子。\n立方差公式是什么？"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-04",
      "title": "(x→ 1)(x^3-1)/(x-1)"
    },
    {
      "id": "ALG-04",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "ALG-04 · 讲义 §1.2.3（L2639–2670）",
          "originalId": "ALG-04"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 2}\\dfrac{x^2-4}{x^2-3x+2}$。",
      "direction": "x →  2",
      "tags": [
        "因式分解 / 展开 / 通分",
        "0/0"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$4$",
      "answerValue": "4",
      "normalizedExpression": "\\lim_{x\\to 2}\\dfrac{x^2-4}{x^2-3x+2}",
      "solutions": [
        {
          "topic": "algebra",
          "name": "因式分解 / 展开 / 通分",
          "stage": 1,
          "conditions": [
            "变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "约分后要重新检查分母极限是否非零"
          ],
          "steps": [
            "$x^2-4=(x-2)(x+2)$，$x^2-3x+2=(x-2)(x-1)$。",
            "当 $x\\ne2$ 时，$\\dfrac{x^2-4}{x^2-3x+2}=\\dfrac{x+2}{x-1}$。",
            "$\\dfrac{2+2}{2-1}=4$。"
          ],
          "evidence": [
            [
              "$x^2-4=(x-2)(x+2)$，$x^2-3x+2=(x-2)(x-1)$。"
            ],
            [
              "当 $x\\ne2$ 时，$\\dfrac{x^2-4}{x^2-3x+2}=\\dfrac{x+2}{x-1}$。"
            ],
            [
              "$\\dfrac{2+2}{2-1}=4$。"
            ]
          ],
          "prompt": "分子、分母都能分解出 x−2，先都分解。",
          "guidance": {
            "start": "分子、分母都能分解出 x−2，先都分解。",
            "method": "分子、分母都能分解出 x−2，先都分解。 变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "why": "约分后要重新检查分母；本题剩下 x−1，在 x=2 处不为 0。",
            "next": [
              "把分子写成平方差，分母拆成两个一次因子。",
              "约去 $x-2$ 后，剩下的分母在 2 处能否取值？",
              "约去 $x-2$ 后，剩下的分母在 2 处能否取值？"
            ],
            "check": "约分后要重新检查分母；本题剩下 x−1，在 x=2 处不为 0。\n分子、分母都能分解出 x−2，先都分解。"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-05",
      "title": "(x→ 2)(x^2-4)/(x^2-3x+2)"
    },
    {
      "id": "ALG-05",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "ALG-05 · 讲义 §1.2.3（L2639–2670）",
          "originalId": "ALG-05"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 2}\\dfrac{x^3-8}{x^2-4}$。",
      "direction": "x →  2",
      "tags": [
        "因式分解 / 展开 / 通分",
        "0/0"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$3$",
      "answerValue": "3",
      "normalizedExpression": "\\lim_{x\\to 2}\\dfrac{x^3-8}{x^2-4}",
      "solutions": [
        {
          "topic": "algebra",
          "name": "因式分解 / 展开 / 通分",
          "stage": 1,
          "conditions": [
            "变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "约分后要重新检查分母极限是否非零"
          ],
          "steps": [
            "$x^3-8=(x-2)(x^2+2x+4)$，$x^2-4=(x-2)(x+2)$。",
            "当 $x\\ne2$ 时，原式 $=\\dfrac{x^2+2x+4}{x+2}$。",
            "$\\dfrac{4+4+4}{4}=3$。"
          ],
          "evidence": [
            [
              "$x^3-8=(x-2)(x^2+2x+4)$，$x^2-4=(x-2)(x+2)$。"
            ],
            [
              "当 $x\\ne2$ 时，原式 $=\\dfrac{x^2+2x+4}{x+2}$。"
            ],
            [
              "$\\dfrac{4+4+4}{4}=3$。"
            ]
          ],
          "prompt": "分子用立方差，分母用平方差，它们都能提出 x−2。",
          "guidance": {
            "start": "分子用立方差，分母用平方差，它们都能提出 x−2。",
            "method": "分子用立方差，分母用平方差，它们都能提出 x−2。 变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "why": "分子、分母的因式分解分别完成后，才能安全约分。",
            "next": [
              "分子用立方差，分母用平方差。找出共同因子。",
              "约分后分别计算剩余分子和分母在 2 处的值。",
              "约分后分别计算剩余分子和分母在 2 处的值。"
            ],
            "check": "分子、分母的因式分解分别完成后，才能安全约分。\n分子用立方差，分母用平方差，它们都能提出 x−2。"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-06",
      "title": "(x→ 2)(x^3-8)/(x^2-4)"
    },
    {
      "id": "ALG-06",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "ALG-06 · 讲义 §1.2.3（L2639–2670）",
          "originalId": "ALG-06"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 0}\\dfrac{(1+x)^2-1}{x}$。",
      "direction": "x →  0",
      "tags": [
        "因式分解 / 展开 / 通分",
        "0/0"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$2$",
      "answerValue": "2",
      "normalizedExpression": "\\lim_{x\\to 0}\\dfrac{(1+x)^2-1}{x}",
      "solutions": [
        {
          "topic": "algebra",
          "name": "因式分解 / 展开 / 通分",
          "stage": 1,
          "conditions": [
            "变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "约分后要重新检查分母极限是否非零"
          ],
          "steps": [
            "$(1+x)^2-1=1+2x+x^2-1=2x+x^2$。",
            "当 $x\\ne0$ 时，$\\dfrac{2x+x^2}{x}=2+x$。",
            "$2+0=2$。"
          ],
          "evidence": [
            [
              "$(1+x)^2-1=1+2x+x^2-1=2x+x^2$。"
            ],
            [
              "当 $x\\ne0$ 时，$\\dfrac{2x+x^2}{x}=2+x$。"
            ],
            [
              "$2+0=2$。"
            ]
          ],
          "prompt": "先把分子展开，看看还剩什么。",
          "guidance": {
            "start": "先把分子展开，看看还剩什么。",
            "method": "先把分子展开，看看还剩什么。 变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "why": "展开是消去零因子的一种代数变形，不必一看到 0/0 就急着换更复杂的工具。",
            "next": [
              "展开平方以后，两个常数项会消去。分子还能提出什么因子？",
              "约去 $x$ 后再让 $x\\to0$。",
              "约去 $x$ 后再让 $x\\to0$。"
            ],
            "check": "展开是消去零因子的一种代数变形，不必一看到 0/0 就急着换更复杂的工具。\n先把分子展开，看看还剩什么。"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-07",
      "title": "(x→ 0)((1+x)^2-1)/(x)"
    },
    {
      "id": "ALG-07",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "ALG-07 · 讲义 §1.2.3（L2639–2670）",
          "originalId": "ALG-07"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to+\\infty}\\dfrac{(2x+1)^2-(2x-1)^2}{x}$。",
      "direction": "x → +∞",
      "tags": [
        "因式分解 / 展开 / 通分",
        "确定值"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$8$",
      "answerValue": "8",
      "normalizedExpression": "\\lim_{x\\to+\\infty}\\dfrac{(2x+1)^2-(2x-1)^2}{x}",
      "solutions": [
        {
          "topic": "algebra",
          "name": "因式分解 / 展开 / 通分",
          "stage": 1,
          "conditions": [
            "变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "约分后要重新检查分母极限是否非零"
          ],
          "steps": [
            "$(2x+1)^2-(2x-1)^2=(4x^2+4x+1)-(4x^2-4x+1)=8x$。",
            "原式 $=\\dfrac{8x}{x}=8$，在 $x\\to+\\infty$ 时恒为 8。",
            "常数的极限为 8。"
          ],
          "evidence": [
            [
              "$(2x+1)^2-(2x-1)^2=(4x^2+4x+1)-(4x^2-4x+1)=8x$。"
            ],
            [
              "原式 $=\\dfrac{8x}{x}=8$，在 $x\\to+\\infty$ 时恒为 8。"
            ],
            [
              "常数的极限为 8。"
            ]
          ],
          "prompt": "两个平方相减，先展开会得到什么？",
          "guidance": {
            "start": "两个平方相减，先展开会得到什么？",
            "method": "两个平方相减，先展开会得到什么？ 变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "why": "无穷远处的极限也可以先做恒等变形，不必一上来就同除最高次。",
            "next": [
              "平方差也可写成两式的和乘两式的差。先算这两个因子。",
              "约去分母的 $x$ 后，检查还剩什么。",
              "约去分母的 $x$ 后，检查还剩什么。"
            ],
            "check": "无穷远处的极限也可以先做恒等变形，不必一上来就同除最高次。\n两个平方相减，先展开会得到什么？"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-08",
      "title": "(x→+∞)((2x+1)^2-(2x-1)^2)/(x)"
    },
    {
      "id": "ALG-08",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "ALG-08 · 讲义 §1.2.3（L2639–2670）",
          "originalId": "ALG-08"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\dfrac{1+3+5+\\cdots+(2n-1)}{n^2}$。",
      "direction": "n → ∞",
      "tags": [
        "因式分解 / 展开 / 通分",
        "确定值"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$1$",
      "answerValue": "1",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\dfrac{1+3+5+\\cdots+(2n-1)}{n^2}",
      "solutions": [
        {
          "topic": "algebra",
          "name": "因式分解 / 展开 / 通分",
          "stage": 1,
          "conditions": [
            "变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "约分后要重新检查分母极限是否非零"
          ],
          "steps": [
            "$1+3+5+\\cdots+(2n-1)=n^2$。",
            "原式 $=\\dfrac{n^2}{n^2}=1$。",
            "常数数列的极限为 1。"
          ],
          "evidence": [
            [
              "$1+3+5+\\cdots+(2n-1)=n^2$。"
            ],
            [
              "原式 $=\\dfrac{n^2}{n^2}=1$。"
            ],
            [
              "常数数列的极限为 1。"
            ]
          ],
          "prompt": "前 n 个奇数相加等于多少？",
          "guidance": {
            "start": "前 n 个奇数相加等于多少？",
            "method": "前 n 个奇数相加等于多少？ 变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "why": "分子是 n 项和，先化成封闭形式，才能安全地把 n 当作变量处理。",
            "next": [
              "前 $n$ 个奇数的和可用等差数列求和公式计算。",
              "得到的和与分母同为二次量。请写出它们的商。",
              "得到的和与分母同为二次量。请写出它们的商。"
            ],
            "check": "分子是 n 项和，先化成封闭形式，才能安全地把 n 当作变量处理。\n前 n 个奇数相加等于多少？"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-09",
      "title": "(n→∞)(1+3+5+cdots+(2n-1))/(n^2)"
    },
    {
      "id": "ALG-09",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "ALG-09 · 讲义 §1.2.3（L2639–2670）",
          "originalId": "ALG-09"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 1}\\left(\\dfrac1{x-1}-\\dfrac2{x^2-1}\\right)$。",
      "direction": "x →  1",
      "tags": [
        "因式分解 / 展开 / 通分",
        "0/0"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$\\dfrac12$",
      "answerValue": "\\dfrac12",
      "normalizedExpression": "\\lim_{x\\to 1}\\left(\\dfrac1{x-1}-\\dfrac2{x^2-1}\\right)",
      "solutions": [
        {
          "topic": "algebra",
          "name": "因式分解 / 展开 / 通分",
          "stage": 1,
          "conditions": [
            "变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "约分后要重新检查分母极限是否非零"
          ],
          "steps": [
            "$\\dfrac1{x-1}-\\dfrac2{x^2-1}=\\dfrac{(x+1)-2}{(x-1)(x+1)}=\\dfrac{x-1}{(x-1)(x+1)}$。",
            "当 $x\\ne1$ 时，原式 $=\\dfrac1{x+1}$。",
            "$\\dfrac1{1+1}=\\dfrac12$。"
          ],
          "evidence": [
            [
              "$\\dfrac1{x-1}-\\dfrac2{x^2-1}=\\dfrac{(x+1)-2}{(x-1)(x+1)}=\\dfrac{x-1}{(x-1)(x+1)}$。"
            ],
            [
              "当 $x\\ne1$ 时，原式 $=\\dfrac1{x+1}$。"
            ],
            [
              "$\\dfrac1{1+1}=\\dfrac12$。"
            ]
          ],
          "prompt": "两个分式相减，先通分。",
          "guidance": {
            "start": "两个分式相减，先通分。",
            "method": "两个分式相减，先通分。 变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "why": "∞−∞ 没有定义，分式相减要先通分，不要分别求极限。",
            "next": [
              "把 $x^2-1$ 分解，两个分式通分。",
              "通分后的分子还能约去 $x-1$ 吗？",
              "约分后的分母在 1 处非零，请代入。"
            ],
            "check": "∞−∞ 没有定义，分式相减要先通分，不要分别求极限。\n两个分式相减，先通分。"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-10",
      "title": "(x→ 1) (dfrac1(x-1)-dfrac2(x^2-1) )"
    },
    {
      "id": "ALG-10",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "ALG-10 · 讲义 §1.2.3（L2639–2670）",
          "originalId": "ALG-10"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to 1}\\dfrac{x^4-1}{x-1}$。",
      "direction": "x →  1",
      "tags": [
        "因式分解 / 展开 / 通分",
        "0/0"
      ],
      "difficulty": "综合",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$4$",
      "answerValue": "4",
      "normalizedExpression": "\\lim_{x\\to 1}\\dfrac{x^4-1}{x-1}",
      "solutions": [
        {
          "topic": "algebra",
          "name": "因式分解 / 展开 / 通分",
          "stage": 1,
          "conditions": [
            "变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "约分后要重新检查分母极限是否非零"
          ],
          "steps": [
            "$x^4-1=(x-1)(x^3+x^2+x+1)$。",
            "当 $x\\ne1$ 时，原式 $=x^3+x^2+x+1$。",
            "$1+1+1+1=4$。"
          ],
          "evidence": [
            [
              "$x^4-1=(x-1)(x^3+x^2+x+1)$。"
            ],
            [
              "当 $x\\ne1$ 时，原式 $=x^3+x^2+x+1$。"
            ],
            [
              "$1+1+1+1=4$。"
            ]
          ],
          "prompt": "x⁴−1 可以连续使用平方差公式。",
          "guidance": {
            "start": "x⁴−1 可以连续使用平方差公式。",
            "method": "x⁴−1 可以连续使用平方差公式。 变形只在 x≠x0 时进行，极限不受 x0 点函数值影响",
            "why": "高次差也可以通过因式分解处理，不要以为只有二次平方差。",
            "next": [
              "先用两次平方差，或四次幂差公式。",
              "约去 $x-1$ 后，将剩余项在 1 处取值。",
              "约去 $x-1$ 后，将剩余项在 1 处取值。"
            ],
            "check": "高次差也可以通过因式分解处理，不要以为只有二次平方差。\nx⁴−1 可以连续使用平方差公式。"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-01",
      "title": "(x→ 1)(x^4-1)/(x-1)"
    },
    {
      "id": "DEG-01",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "DEG-01 · 讲义 §1.2.3（L2639–2670, L2943–2958）",
          "originalId": "DEG-01"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to\\infty}\\dfrac{3x^2-2x+1}{x^2+5}$。",
      "direction": "x → ∞",
      "tags": [
        "同除最高次幂",
        "∞/∞"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$3$",
      "answerValue": "3",
      "normalizedExpression": "\\lim_{x\\to\\infty}\\dfrac{3x^2-2x+1}{x^2+5}",
      "solutions": [
        {
          "topic": "degree",
          "name": "同除最高次幂",
          "stage": 1,
          "conditions": [
            "无穷大不是数，不能直接代入",
            "要同除整个分子、分母的最高次幂",
            "注意最高次系数比和 x 的符号"
          ],
          "steps": [
            "$\\dfrac{3-\\frac2x+\\frac1{x^2}}{1+\\frac5{x^2}}$。",
            "$\\frac1x\\to0$，$\\frac1{x^2}\\to0$。",
            "极限为 $\\dfrac31=3$。"
          ],
          "evidence": [
            [
              "$\\dfrac{3-\\frac2x+\\frac1{x^2}}{1+\\frac5{x^2}}$。"
            ],
            [
              "$\\frac1x\\to0$，$\\frac1{x^2}\\to0$。"
            ],
            [
              "极限为 $\\dfrac31=3$。"
            ]
          ],
          "prompt": "分子、分母都是二次式，同除 x² 看看剩下什么。",
          "guidance": {
            "start": "分子、分母都是二次式，同除 x² 看看剩下什么。",
            "method": "分子、分母都是二次式，同除 x² 看看剩下什么。 无穷大不是数，不能直接代入",
            "why": "不是保留所有项，而是看最高次项；低次项在无穷远处趋于 0。",
            "next": [
              "分子和分母最高次数都是二次，同时除以 $x^2$。",
              "负幂项都趋于 0。请写两个常数项的比。",
              "负幂项都趋于 0。请写两个常数项的比。"
            ],
            "check": "不是保留所有项，而是看最高次项；低次项在无穷远处趋于 0。\n分子、分母都是二次式，同除 x² 看看剩下什么。"
          }
        }
      ],
      "topics": [
        "degree"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "signals": [
            "无穷除以无穷等于1"
          ],
          "hint1": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "hint2": "将分子分母同时除以同一最高次幂，并检查方向和系数。"
        }
      ],
      "role": "practice",
      "variantId": "DEG-02",
      "title": "(x→∞)(3x^2-2x+1)/(x^2+5)"
    },
    {
      "id": "DEG-02",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "DEG-02 · 讲义 §1.2.3（L2943–2958）",
          "originalId": "DEG-02"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to\\infty}\\dfrac{2x^3+x}{4x^3-1}$。",
      "direction": "x → ∞",
      "tags": [
        "同除最高次幂",
        "∞/∞"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$\\dfrac12$",
      "answerValue": "\\dfrac12",
      "normalizedExpression": "\\lim_{x\\to\\infty}\\dfrac{2x^3+x}{4x^3-1}",
      "solutions": [
        {
          "topic": "degree",
          "name": "同除最高次幂",
          "stage": 1,
          "conditions": [
            "无穷大不是数，不能直接代入",
            "要同除整个分子、分母的最高次幂",
            "注意最高次系数比和 x 的符号"
          ],
          "steps": [
            "$\\dfrac{2+\\frac1{x^2}}{4-\\frac1{x^3}}$。",
            "$\\dfrac{2+0}{4-0}=\\dfrac12$。"
          ],
          "evidence": [
            [
              "$\\dfrac{2+\\frac1{x^2}}{4-\\frac1{x^3}}$。"
            ],
            [
              "$\\dfrac{2+0}{4-0}=\\dfrac12$。"
            ]
          ],
          "prompt": "最高次都是 x³，最高次项系数各是多少？",
          "guidance": {
            "start": "最高次都是 x³，最高次项系数各是多少？",
            "method": "最高次都是 x³，最高次项系数各是多少？ 无穷大不是数，不能直接代入",
            "why": "次数相同的无穷远有理式，极限是最高次项系数之比，不是 0。",
            "next": [
              "最高次数都是三次，请同时除以 $x^3$。",
              "注意常数项除以三次幂也趋于 0，再比较主项系数。"
            ],
            "check": "次数相同的无穷远有理式，极限是最高次项系数之比，不是 0。\n最高次都是 x³，最高次项系数各是多少？"
          }
        }
      ],
      "topics": [
        "degree"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "signals": [
            "无穷除以无穷等于1"
          ],
          "hint1": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "hint2": "将分子分母同时除以同一最高次幂，并检查方向和系数。"
        }
      ],
      "role": "practice",
      "variantId": "DEG-03",
      "title": "(x→∞)(2x^3+x)/(4x^3-1)"
    },
    {
      "id": "DEG-03",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "DEG-03 · 讲义 §1.2.3（L2943–2958）",
          "originalId": "DEG-03"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to\\infty}\\dfrac{x^4+2x}{2x^4-x^2}$。",
      "direction": "x → ∞",
      "tags": [
        "同除最高次幂",
        "∞/∞"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$\\dfrac12$",
      "answerValue": "\\dfrac12",
      "normalizedExpression": "\\lim_{x\\to\\infty}\\dfrac{x^4+2x}{2x^4-x^2}",
      "solutions": [
        {
          "topic": "degree",
          "name": "同除最高次幂",
          "stage": 1,
          "conditions": [
            "无穷大不是数，不能直接代入",
            "要同除整个分子、分母的最高次幂",
            "注意最高次系数比和 x 的符号"
          ],
          "steps": [
            "$\\dfrac{1+\\frac2{x^3}}{2-\\frac1{x^2}}$。",
            "$\\dfrac{1+0}{2-0}=\\dfrac12$。"
          ],
          "evidence": [
            [
              "$\\dfrac{1+\\frac2{x^3}}{2-\\frac1{x^2}}$。"
            ],
            [
              "$\\dfrac{1+0}{2-0}=\\dfrac12$。"
            ]
          ],
          "prompt": "只看最高次 x⁴ 的系数。",
          "guidance": {
            "start": "只看最高次 x⁴ 的系数。",
            "method": "只看最高次 x⁴ 的系数。 无穷大不是数，不能直接代入",
            "why": "最高次项相同，极限不是 ∞，也不是 0，而是系数比。",
            "next": [
              "同时除以 $x^4$，确认每个低次项都变为负幂。",
              "分母极限非零，写出最高次项的系数比。"
            ],
            "check": "最高次项相同，极限不是 ∞，也不是 0，而是系数比。\n只看最高次 x⁴ 的系数。"
          }
        }
      ],
      "topics": [
        "degree"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "signals": [
            "无穷除以无穷等于1"
          ],
          "hint1": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "hint2": "将分子分母同时除以同一最高次幂，并检查方向和系数。"
        }
      ],
      "role": "practice",
      "variantId": "DEG-04",
      "title": "(x→∞)(x^4+2x)/(2x^4-x^2)"
    },
    {
      "id": "DEG-04",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "DEG-04 · 讲义 §1.2.3（L2943–2958）",
          "originalId": "DEG-04"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to\\infty}\\dfrac{x^2+1}{x^3+2}$。",
      "direction": "x → ∞",
      "tags": [
        "同除最高次幂",
        "∞/∞"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$0$",
      "answerValue": "0",
      "normalizedExpression": "\\lim_{x\\to\\infty}\\dfrac{x^2+1}{x^3+2}",
      "solutions": [
        {
          "topic": "degree",
          "name": "同除最高次幂",
          "stage": 1,
          "conditions": [
            "无穷大不是数，不能直接代入",
            "要同除整个分子、分母的最高次幂",
            "注意最高次系数比和 x 的符号"
          ],
          "steps": [
            "$\\dfrac{\\frac1x+\\frac1{x^3}}{1+\\frac2{x^3}}$。",
            "分子趋于 0，分母趋于 1。",
            "极限为 $\\dfrac01=0$。"
          ],
          "evidence": [
            [
              "$\\dfrac{\\frac1x+\\frac1{x^3}}{1+\\frac2{x^3}}$。"
            ],
            [
              "分子趋于 0，分母趋于 1。"
            ],
            [
              "极限为 $\\dfrac01=0$。"
            ]
          ],
          "prompt": "分母的次数比分子高，结果会趋向哪里？",
          "guidance": {
            "start": "分母的次数比分子高，结果会趋向哪里？",
            "method": "分母的次数比分子高，结果会趋向哪里？ 无穷大不是数，不能直接代入",
            "why": "分母次数高时，整个分式被分母“压”向 0；不要因为分子、分母都无界就犹豫。",
            "next": [
              "分母次数比分子高 1，试同时除以分母最高次幂。",
              "分子每一项都趋于 0，分母趋于哪个非零数？",
              "分子每一项都趋于 0，分母趋于哪个非零数？"
            ],
            "check": "分母次数高时，整个分式被分母“压”向 0；不要因为分子、分母都无界就犹豫。\n分母的次数比分子高，结果会趋向哪里？"
          }
        }
      ],
      "topics": [
        "degree"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "signals": [
            "无穷除以无穷等于1"
          ],
          "hint1": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "hint2": "将分子分母同时除以同一最高次幂，并检查方向和系数。"
        }
      ],
      "role": "practice",
      "variantId": "DEG-05",
      "title": "(x→∞)(x^2+1)/(x^3+2)"
    },
    {
      "id": "DEG-05",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "DEG-05 · 讲义 §1.2.3（L2593–2963）",
          "originalId": "DEG-05"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to+\\infty}\\dfrac{x^3+2x^2}{x^2-1}$。",
      "direction": "x → +∞",
      "tags": [
        "同除最高次幂",
        "∞/∞"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$+\\infty$",
      "answerValue": "+\\infty",
      "normalizedExpression": "\\lim_{x\\to+\\infty}\\dfrac{x^3+2x^2}{x^2-1}",
      "solutions": [
        {
          "topic": "degree",
          "name": "同除最高次幂",
          "stage": 1,
          "conditions": [
            "无穷大不是数，不能直接代入",
            "要同除整个分子、分母的最高次幂",
            "注意最高次系数比和 x 的符号"
          ],
          "steps": [
            "原式 $=\\dfrac{x+2}{1-\\frac1{x^2}}$。",
            "当 $x\\to+\\infty$ 时，分子 $x+2\\to+\\infty$，分母 $\\to1$。",
            "原极限记作 $+\\infty$；这不是有限极限，按定义不称收敛。"
          ],
          "evidence": [
            [
              "原式 $=\\dfrac{x+2}{1-\\frac1{x^2}}$。"
            ],
            [
              "当 $x\\to+\\infty$ 时，分子 $x+2\\to+\\infty$，分母 $\\to1$。"
            ],
            [
              "原极限记作 $+\\infty$；这不是有限极限，按定义不称收敛。"
            ]
          ],
          "prompt": "分母二次、分子三次，先同除 x²。",
          "guidance": {
            "start": "分母二次、分子三次，先同除 x²。",
            "method": "分母二次、分子三次，先同除 x²。 无穷大不是数，不能直接代入",
            "why": "写 +∞ 只是描述无界增长，极限并不存在为有限数；要说明不是“收敛到 +∞”。",
            "next": [
              "同时除以 $x^2$ 后，分子会留下一项随 $x$ 增长。",
              "分母趋于正数，结合 $x\\to+\\infty$ 决定商的符号和大小。",
              "分母趋于正数，结合 $x\\to+\\infty$ 决定商的符号和大小。"
            ],
            "check": "写 +∞ 只是描述无界增长，极限并不存在为有限数；要说明不是“收敛到 +∞”。\n分母二次、分子三次，先同除 x²。"
          }
        }
      ],
      "topics": [
        "degree"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "signals": [
            "无穷除以无穷等于1"
          ],
          "hint1": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "hint2": "将分子分母同时除以同一最高次幂，并检查方向和系数。"
        }
      ],
      "role": "practice",
      "variantId": "DEG-06",
      "title": "(x→+∞)(x^3+2x^2)/(x^2-1)"
    },
    {
      "id": "DEG-06",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "DEG-06 · 讲义 §1.2.3（L2943–2958）",
          "originalId": "DEG-06"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to-\\infty}\\dfrac{5x^2-x}{2x^2+3x-1}$。",
      "direction": "x → -∞",
      "tags": [
        "同除最高次幂",
        "∞/∞"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$\\dfrac52$",
      "answerValue": "\\dfrac52",
      "normalizedExpression": "\\lim_{x\\to-\\infty}\\dfrac{5x^2-x}{2x^2+3x-1}",
      "solutions": [
        {
          "topic": "degree",
          "name": "同除最高次幂",
          "stage": 1,
          "conditions": [
            "无穷大不是数，不能直接代入",
            "要同除整个分子、分母的最高次幂",
            "注意最高次系数比和 x 的符号"
          ],
          "steps": [
            "$\\dfrac{5-\\frac1x}{2+\\frac3x-\\frac1{x^2}}$。",
            "不论 $x\\to+\\infty$ 还是 $x\\to-\\infty$，都有 $1/x\\to0$。",
            "$\\dfrac{5-0}{2+0-0}=\\dfrac52$。"
          ],
          "evidence": [
            [
              "$\\dfrac{5-\\frac1x}{2+\\frac3x-\\frac1{x^2}}$。"
            ],
            [
              "不论 $x\\to+\\infty$ 还是 $x\\to-\\infty$，都有 $1/x\\to0$。"
            ],
            [
              "$\\dfrac{5-0}{2+0-0}=\\dfrac52$。"
            ]
          ],
          "prompt": "分子、分母都是二次，x→−∞ 时系数比仍然是 5/2。",
          "guidance": {
            "start": "分子、分母都是二次，x→−∞ 时系数比仍然是 5/2。",
            "method": "分子、分母都是二次，x→−∞ 时系数比仍然是 5/2。 无穷大不是数，不能直接代入",
            "why": "次数相同时，x→−∞ 也可能得到正系数比；不要只看“负号”就猜结果是负的。",
            "next": [
              "虽然 $x\\to-\\infty$，仍可以同时除以 $x^2$。",
              "一次项除以 $x^2$ 后都趋于 0，检查两个最高次系数。",
              "一次项除以 $x^2$ 后都趋于 0，检查两个最高次系数。"
            ],
            "check": "次数相同时，x→−∞ 也可能得到正系数比；不要只看“负号”就猜结果是负的。\n分子、分母都是二次，x→−∞ 时系数比仍然是 5/2。"
          }
        }
      ],
      "topics": [
        "degree"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "signals": [
            "无穷除以无穷等于1"
          ],
          "hint1": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "hint2": "将分子分母同时除以同一最高次幂，并检查方向和系数。"
        }
      ],
      "role": "practice",
      "variantId": "DEG-07",
      "title": "(x→-∞)(5x^2-x)/(2x^2+3x-1)"
    },
    {
      "id": "DEG-07",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "DEG-07 · 讲义 §1.2.3（L2593–2963）",
          "originalId": "DEG-07"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\dfrac{2n^2+3n+1}{n^2-n+4}$。",
      "direction": "n → ∞",
      "tags": [
        "同除最高次幂",
        "∞/∞"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$2$",
      "answerValue": "2",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\dfrac{2n^2+3n+1}{n^2-n+4}",
      "solutions": [
        {
          "topic": "degree",
          "name": "同除最高次幂",
          "stage": 1,
          "conditions": [
            "无穷大不是数，不能直接代入",
            "要同除整个分子、分母的最高次幂",
            "注意最高次系数比和 x 的符号"
          ],
          "steps": [
            "$\\dfrac{2+\\frac3n+\\frac1{n^2}}{1-\\frac1n+\\frac4{n^2}}$。",
            "所有含 $1/n$ 的项趋于 0，得到 $\\dfrac21=2$。"
          ],
          "evidence": [
            [
              "$\\dfrac{2+\\frac3n+\\frac1{n^2}}{1-\\frac1n+\\frac4{n^2}}$。"
            ],
            [
              "所有含 $1/n$ 的项趋于 0，得到 $\\dfrac21=2$。"
            ]
          ],
          "prompt": "数列也是 n→∞ 的有理式，同除 n²。",
          "guidance": {
            "start": "数列也是 n→∞ 的有理式，同除 n²。",
            "method": "数列也是 n→∞ 的有理式，同除 n²。 无穷大不是数，不能直接代入",
            "why": "数列极限和函数极限的运算法则一致；n 是离散变量，但同样可以同除最高次。",
            "next": [
              "把分子分母同时除以 $n^2$。",
              "让 $1/n$ 与 $1/n^2$ 趋于 0，比较剩下的常数。"
            ],
            "check": "数列极限和函数极限的运算法则一致；n 是离散变量，但同样可以同除最高次。\n数列也是 n→∞ 的有理式，同除 n²。"
          }
        }
      ],
      "topics": [
        "degree"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "signals": [
            "无穷除以无穷等于1"
          ],
          "hint1": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "hint2": "将分子分母同时除以同一最高次幂，并检查方向和系数。"
        }
      ],
      "role": "practice",
      "variantId": "DEG-08",
      "title": "(n→∞)(2n^2+3n+1)/(n^2-n+4)"
    },
    {
      "id": "DEG-08",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "DEG-08 · 讲义 §1.2.3（L2593–2963）",
          "originalId": "DEG-08"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\dfrac{(2n+1)(n-3)}{n^2+4}$。",
      "direction": "n → ∞",
      "tags": [
        "同除最高次幂",
        "∞/∞"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$2$",
      "answerValue": "2",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\dfrac{(2n+1)(n-3)}{n^2+4}",
      "solutions": [
        {
          "topic": "degree",
          "name": "同除最高次幂",
          "stage": 1,
          "conditions": [
            "无穷大不是数，不能直接代入",
            "要同除整个分子、分母的最高次幂",
            "注意最高次系数比和 x 的符号"
          ],
          "steps": [
            "$(2n+1)(n-3)=2n^2-5n-3$。",
            "$\\dfrac{2-\\frac5n-\\frac3{n^2}}{1+\\frac4{n^2}}$。",
            "$\\dfrac{2-0-0}{1+0}=2$。"
          ],
          "evidence": [
            [
              "$(2n+1)(n-3)=2n^2-5n-3$。"
            ],
            [
              "$\\dfrac{2-\\frac5n-\\frac3{n^2}}{1+\\frac4{n^2}}$。"
            ],
            [
              "$\\dfrac{2-0-0}{1+0}=2$。"
            ]
          ],
          "prompt": "先把分子展开，找出它的二次项。",
          "guidance": {
            "start": "先把分子展开，找出它的二次项。",
            "method": "先把分子展开，找出它的二次项。 无穷大不是数，不能直接代入",
            "why": "乘积形式先展开再比较次数，避免把两个一次式的积误当成一次。",
            "next": [
              "先展开分子，写清二次项和一次项系数。",
              "同时除以 $n^2$，再判断低次项的去向。",
              "同时除以 $n^2$，再判断低次项的去向。"
            ],
            "check": "乘积形式先展开再比较次数，避免把两个一次式的积误当成一次。\n先把分子展开，找出它的二次项。"
          }
        }
      ],
      "topics": [
        "degree"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "signals": [
            "无穷除以无穷等于1"
          ],
          "hint1": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "hint2": "将分子分母同时除以同一最高次幂，并检查方向和系数。"
        }
      ],
      "role": "practice",
      "variantId": "DEG-01",
      "title": "(n→∞)((2n+1)(n-3))/(n^2+4)"
    },
    {
      "id": "IMP-01",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "IMP-01 · 讲义 §1.3.1（L3018–3050）",
          "originalId": "IMP-01"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\sin x}{x}$。",
      "direction": "x → 0",
      "tags": [
        "两个重要极限",
        "0/0"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$1$",
      "answerValue": "1",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\sin x}{x}",
      "solutions": [
        {
          "topic": "important",
          "name": "两个重要极限",
          "stage": 1,
          "conditions": [
            "必须让 u 与极限过程一致并趋于 0",
            "1^∞ 是未定式，不能直接写 1",
            "调整系数时要保持等式，不能漏乘幂"
          ],
          "steps": [
            "令 $u=x$，则 $u\\to0$，式子就是 $\\dfrac{\\sin u}{u}$。",
            "$\\lim\\limits_{u\\to0}\\dfrac{\\sin u}{u}=1$，所以原极限为 1。"
          ],
          "evidence": [
            [
              "令 $u=x$，则 $u\\to0$，式子就是 $\\dfrac{\\sin u}{u}$。"
            ],
            [
              "$\\lim\\limits_{u\\to0}\\dfrac{\\sin u}{u}=1$，所以原极限为 1。"
            ]
          ],
          "prompt": "这是第一个重要极限的标准形式。",
          "guidance": {
            "start": "这是第一个重要极限的标准形式。",
            "method": "这是第一个重要极限的标准形式。 必须让 u 与极限过程一致并趋于 0",
            "why": "sin x~x 这个等价结论正是由该重要极限推出的；在这里直接做等价替换会绕成循环。",
            "next": [
              "确认正弦里的角与分母一致，写出第一个重要极限。",
              "确认正弦里的角与分母一致，写出第一个重要极限。"
            ],
            "check": "sin x~x 这个等价结论正是由该重要极限推出的；在这里直接做等价替换会绕成循环。\n这是第一个重要极限的标准形式。"
          }
        }
      ],
      "topics": [
        "important"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "signals": [
            "1的无穷次等于1"
          ],
          "hint1": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "hint2": "先调整成第二个重要极限的标准形式，检查底数为正与剩余指数。"
        }
      ],
      "role": "practice",
      "variantId": "IMP-02",
      "title": "(x→0)(sin x)/(x)"
    },
    {
      "id": "IMP-02",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "IMP-02 · 讲义 §1.3.1（L3018–3180）",
          "originalId": "IMP-02"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\sin3x}{x}$。",
      "direction": "x → 0",
      "tags": [
        "两个重要极限",
        "0/0"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$3$",
      "answerValue": "3",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\sin3x}{x}",
      "solutions": [
        {
          "topic": "important",
          "name": "两个重要极限",
          "stage": 1,
          "conditions": [
            "必须让 u 与极限过程一致并趋于 0",
            "1^∞ 是未定式，不能直接写 1",
            "调整系数时要保持等式，不能漏乘幂"
          ],
          "steps": [
            "$\\dfrac{\\sin3x}{x}=3\\cdot\\dfrac{\\sin3x}{3x}$。",
            "令 $u=3x$，则 $u\\to0$。",
            "$3\\cdot1=3$。"
          ],
          "evidence": [
            [
              "$\\dfrac{\\sin3x}{x}=3\\cdot\\dfrac{\\sin3x}{3x}$。"
            ],
            [
              "令 $u=3x$，则 $u\\to0$。"
            ],
            [
              "$3\\cdot1=3$。"
            ]
          ],
          "prompt": "把分子、分母凑成同一个角 3x。",
          "guidance": {
            "start": "把分子、分母凑成同一个角 3x。",
            "method": "把分子、分母凑成同一个角 3x。 必须让 u 与极限过程一致并趋于 0",
            "why": "重要极限的 u 必须与分母一致；漏掉前面的系数 3 是常见错误。",
            "next": [
              "在分母凑出与角相同的 $3x$，同时补回系数。",
              "标准比值趋于 1，外面的系数会留下来。",
              "标准比值趋于 1，外面的系数会留下来。"
            ],
            "check": "重要极限的 u 必须与分母一致；漏掉前面的系数 3 是常见错误。\n把分子、分母凑成同一个角 3x。"
          }
        }
      ],
      "topics": [
        "important"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "signals": [
            "1的无穷次等于1"
          ],
          "hint1": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "hint2": "先调整成第二个重要极限的标准形式，检查底数为正与剩余指数。"
        }
      ],
      "role": "practice",
      "variantId": "IMP-03",
      "title": "(x→0)(sin3x)/(x)"
    },
    {
      "id": "IMP-03",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "IMP-03 · 讲义 §1.3.1（L3018–3180）",
          "originalId": "IMP-03"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\sin5x}{\\sin3x}$。",
      "direction": "x → 0",
      "tags": [
        "两个重要极限",
        "0/0"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$\\dfrac53$",
      "answerValue": "\\dfrac53",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\sin5x}{\\sin3x}",
      "solutions": [
        {
          "topic": "important",
          "name": "两个重要极限",
          "stage": 1,
          "conditions": [
            "必须让 u 与极限过程一致并趋于 0",
            "1^∞ 是未定式，不能直接写 1",
            "调整系数时要保持等式，不能漏乘幂"
          ],
          "steps": [
            "$\\dfrac{\\sin5x}{\\sin3x}=\\dfrac{\\sin5x}{5x}\\cdot\\dfrac{3x}{\\sin3x}\\cdot\\dfrac53$。",
            "$\\dfrac{\\sin5x}{5x}\\to1$，$\\dfrac{3x}{\\sin3x}\\to1$。",
            "$1\\cdot1\\cdot\\dfrac53=\\dfrac53$。"
          ],
          "evidence": [
            [
              "$\\dfrac{\\sin5x}{\\sin3x}=\\dfrac{\\sin5x}{5x}\\cdot\\dfrac{3x}{\\sin3x}\\cdot\\dfrac53$。"
            ],
            [
              "$\\dfrac{\\sin5x}{5x}\\to1$，$\\dfrac{3x}{\\sin3x}\\to1$。"
            ],
            [
              "$1\\cdot1\\cdot\\dfrac53=\\dfrac53$。"
            ]
          ],
          "prompt": "上下分别凑出 sin(5x)/(5x) 和 sin(3x)/(3x)。",
          "guidance": {
            "start": "上下分别凑出 sin(5x)/(5x) 和 sin(3x)/(3x)。",
            "method": "上下分别凑出 sin(5x)/(5x) 和 sin(3x)/(3x)。 必须让 u 与极限过程一致并趋于 0",
            "why": "系数要完整保留；两个重要极限都趋于 1，但 5/3 不会消失。",
            "next": [
              "分子和分母分别除以各自的角，外面保留角的系数比。",
              "两个标准正弦比值都趋于 1，剩余系数相除。",
              "两个标准正弦比值都趋于 1，剩余系数相除。"
            ],
            "check": "系数要完整保留；两个重要极限都趋于 1，但 5/3 不会消失。\n上下分别凑出 sin(5x)/(5x) 和 sin(3x)/(3x)。"
          }
        }
      ],
      "topics": [
        "important"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "signals": [
            "1的无穷次等于1"
          ],
          "hint1": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "hint2": "先调整成第二个重要极限的标准形式，检查底数为正与剩余指数。"
        }
      ],
      "role": "practice",
      "variantId": "IMP-04",
      "title": "(x→0)(sin5x)/(sin3x)"
    },
    {
      "id": "IMP-04",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "IMP-04 · 讲义 §1.3.1（L3018–3180）",
          "originalId": "IMP-04"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\tan2x}{x}$。",
      "direction": "x → 0",
      "tags": [
        "两个重要极限",
        "0/0"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$2$",
      "answerValue": "2",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\tan2x}{x}",
      "solutions": [
        {
          "topic": "important",
          "name": "两个重要极限",
          "stage": 1,
          "conditions": [
            "必须让 u 与极限过程一致并趋于 0",
            "1^∞ 是未定式，不能直接写 1",
            "调整系数时要保持等式，不能漏乘幂"
          ],
          "steps": [
            "$\\dfrac{\\tan2x}{x}=\\dfrac{\\sin2x}{x\\cos2x}=2\\cdot\\dfrac{\\sin2x}{2x}\\cdot\\dfrac1{\\cos2x}$。",
            "$\\dfrac{\\sin2x}{2x}\\to1$，$\\cos2x\\to1$。",
            "$2\\cdot1\\cdot1=2$。"
          ],
          "evidence": [
            [
              "$\\dfrac{\\tan2x}{x}=\\dfrac{\\sin2x}{x\\cos2x}=2\\cdot\\dfrac{\\sin2x}{2x}\\cdot\\dfrac1{\\cos2x}$。"
            ],
            [
              "$\\dfrac{\\sin2x}{2x}\\to1$，$\\cos2x\\to1$。"
            ],
            [
              "$2\\cdot1\\cdot1=2$。"
            ]
          ],
          "prompt": "先写成 tan2x=sin2x/cos2x，再凑 sin2x/(2x)。",
          "guidance": {
            "start": "先写成 tan2x=sin2x/cos2x，再凑 sin2x/(2x)。",
            "method": "先写成 tan2x=sin2x/cos2x，再凑 sin2x/(2x)。 必须让 u 与极限过程一致并趋于 0",
            "why": "tan 不能直接套 sin□/□；先化成正弦和余弦，保留系数。",
            "next": [
              "把正切写成正弦除以余弦。",
              "凑出 $\\sin(2x)/(2x)$，再处理余弦因子的极限。",
              "凑出 $\\sin(2x)/(2x)$，再处理余弦因子的极限。"
            ],
            "check": "tan 不能直接套 sin□/□；先化成正弦和余弦，保留系数。\n先写成 tan2x=sin2x/cos2x，再凑 sin2x/(2x)。"
          }
        }
      ],
      "topics": [
        "important"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "signals": [
            "1的无穷次等于1"
          ],
          "hint1": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "hint2": "先调整成第二个重要极限的标准形式，检查底数为正与剩余指数。"
        }
      ],
      "role": "practice",
      "variantId": "IMP-05",
      "title": "(x→0)(tan2x)/(x)"
    },
    {
      "id": "IMP-05",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "IMP-05 · 讲义 §1.3.1（L3018–3180）",
          "originalId": "IMP-05"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{1-\\cos x}{x^2}$。",
      "direction": "x → 0",
      "tags": [
        "两个重要极限",
        "0/0"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$\\dfrac12$",
      "answerValue": "\\dfrac12",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{1-\\cos x}{x^2}",
      "solutions": [
        {
          "topic": "important",
          "name": "两个重要极限",
          "stage": 1,
          "conditions": [
            "必须让 u 与极限过程一致并趋于 0",
            "1^∞ 是未定式，不能直接写 1",
            "调整系数时要保持等式，不能漏乘幂"
          ],
          "steps": [
            "$1-\\cos x=2\\sin^2\\dfrac x2$。",
            "$\\dfrac{1-\\cos x}{x^2}=\\dfrac12\\left(\\dfrac{\\sin(x/2)}{x/2}\\right)^2$。",
            "$\\dfrac12\\cdot1^2=\\dfrac12$。"
          ],
          "evidence": [
            [
              "$1-\\cos x=2\\sin^2\\dfrac x2$。"
            ],
            [
              "$\\dfrac{1-\\cos x}{x^2}=\\dfrac12\\left(\\dfrac{\\sin(x/2)}{x/2}\\right)^2$。"
            ],
            [
              "$\\dfrac12\\cdot1^2=\\dfrac12$。"
            ]
          ],
          "prompt": "用 1−cos x=2sin²(x/2)，再凑 sin(x/2)/(x/2)。",
          "guidance": {
            "start": "用 1−cos x=2sin²(x/2)，再凑 sin(x/2)/(x/2)。",
            "method": "用 1−cos x=2sin²(x/2)，再凑 sin(x/2)/(x/2)。 必须让 u 与极限过程一致并趋于 0",
            "why": "1−cos x 是二阶无穷小；把它当成 x 量级会得到错误答案。",
            "next": [
              "先用半角公式，把余弦差写成正弦平方。",
              "把它调整成 $\\sin(x/2)/(x/2)$ 的平方，核对外面的系数。",
              "把它调整成 $\\sin(x/2)/(x/2)$ 的平方，核对外面的系数。"
            ],
            "check": "1−cos x 是二阶无穷小；把它当成 x 量级会得到错误答案。\n用 1−cos x=2sin²(x/2)，再凑 sin(x/2)/(x/2)。"
          }
        }
      ],
      "topics": [
        "important"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "signals": [
            "1的无穷次等于1"
          ],
          "hint1": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "hint2": "先调整成第二个重要极限的标准形式，检查底数为正与剩余指数。"
        }
      ],
      "role": "practice",
      "variantId": "IMP-06",
      "title": "(x→0)(1-cos x)/(x^2)"
    },
    {
      "id": "IMP-06",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "IMP-06 · 讲义 §1.3.1（L3225–3326）",
          "originalId": "IMP-06"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\left(1+\\dfrac1n\\right)^n$。",
      "direction": "n → ∞",
      "tags": [
        "两个重要极限",
        "1^∞"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$e$",
      "answerValue": "e",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\left(1+\\dfrac1n\\right)^n",
      "solutions": [
        {
          "topic": "important",
          "name": "两个重要极限",
          "stage": 1,
          "conditions": [
            "必须让 u 与极限过程一致并趋于 0",
            "1^∞ 是未定式，不能直接写 1",
            "调整系数时要保持等式，不能漏乘幂"
          ],
          "steps": [
            "令 $\\Box=\\dfrac1n$，则 $\\Box\\to0$，指数 $n=\\dfrac1{\\Box}$。",
            "$\\lim\\limits_{\\Box\\to0}(1+\\Box)^{1/\\Box}=e$，所以原极限为 e。"
          ],
          "evidence": [
            [
              "令 $\\Box=\\dfrac1n$，则 $\\Box\\to0$，指数 $n=\\dfrac1{\\Box}$。"
            ],
            [
              "$\\lim\\limits_{\\Box\\to0}(1+\\Box)^{1/\\Box}=e$，所以原极限为 e。"
            ]
          ],
          "prompt": "这是第二个重要极限的定义。",
          "guidance": {
            "start": "这是第二个重要极限的定义。",
            "method": "这是第二个重要极限的定义。 必须让 u 与极限过程一致并趋于 0",
            "why": "1^∞ 不是 1；e 是由这个极限定义出来的常数。",
            "next": [
              "把 $u=1/n$ 对照第二个重要极限，注意 $u\\to0^+$。",
              "把 $u=1/n$ 对照第二个重要极限，注意 $u\\to0^+$。"
            ],
            "check": "1^∞ 不是 1；e 是由这个极限定义出来的常数。\n这是第二个重要极限的定义。"
          }
        }
      ],
      "topics": [
        "important"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "signals": [
            "1的无穷次等于1"
          ],
          "hint1": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "hint2": "先调整成第二个重要极限的标准形式，检查底数为正与剩余指数。"
        }
      ],
      "role": "practice",
      "variantId": "IMP-07",
      "title": "(n→∞) (1+dfrac1n )^n"
    },
    {
      "id": "IMP-07",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "IMP-07 · 讲义 §1.3.1（L3225–3326）",
          "originalId": "IMP-07"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\left(1+\\dfrac2n\\right)^n$。",
      "direction": "n → ∞",
      "tags": [
        "两个重要极限",
        "1^∞"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$e^2$",
      "answerValue": "e^2",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\left(1+\\dfrac2n\\right)^n",
      "solutions": [
        {
          "topic": "important",
          "name": "两个重要极限",
          "stage": 1,
          "conditions": [
            "必须让 u 与极限过程一致并趋于 0",
            "1^∞ 是未定式，不能直接写 1",
            "调整系数时要保持等式，不能漏乘幂"
          ],
          "steps": [
            "令 $u=\\dfrac2n$，则 $u\\to0$，$n=\\dfrac2u$。",
            "$\\left[(1+u)^{1/u}\\right]^2$。",
            "$e^2$。"
          ],
          "evidence": [
            [
              "令 $u=\\dfrac2n$，则 $u\\to0$，$n=\\dfrac2u$。"
            ],
            [
              "$\\left[(1+u)^{1/u}\\right]^2$。"
            ],
            [
              "$e^2$。"
            ]
          ],
          "prompt": "把指数 n 凑成 n/2，再整体平方。",
          "guidance": {
            "start": "把指数 n 凑成 n/2，再整体平方。",
            "method": "把指数 n 凑成 n/2，再整体平方。 必须让 u 与极限过程一致并趋于 0",
            "why": "指数中的 n 要跟着 2/n 一起调整，得到平方，而不是 e。",
            "next": [
              "令 $u=2/n$，原指数 $n$ 是标准指数 $1/u$ 的几倍？",
              "先算标准底式的极限，再处理外面的固定幂。",
              "先算标准底式的极限，再处理外面的固定幂。"
            ],
            "check": "指数中的 n 要跟着 2/n 一起调整，得到平方，而不是 e。\n把指数 n 凑成 n/2，再整体平方。"
          }
        }
      ],
      "topics": [
        "important"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "signals": [
            "1的无穷次等于1"
          ],
          "hint1": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "hint2": "先调整成第二个重要极限的标准形式，检查底数为正与剩余指数。"
        }
      ],
      "role": "practice",
      "variantId": "IMP-08",
      "title": "(n→∞) (1+dfrac2n )^n"
    },
    {
      "id": "IMP-08",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "IMP-08 · 讲义 §1.3.1（L3225–3326）",
          "originalId": "IMP-08"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\left(1-\\dfrac1n\\right)^n$。",
      "direction": "n → ∞",
      "tags": [
        "两个重要极限",
        "1^∞"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$e^{-1}$",
      "answerValue": "e^{-1}",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\left(1-\\dfrac1n\\right)^n",
      "solutions": [
        {
          "topic": "important",
          "name": "两个重要极限",
          "stage": 1,
          "conditions": [
            "必须让 u 与极限过程一致并趋于 0",
            "1^∞ 是未定式，不能直接写 1",
            "调整系数时要保持等式，不能漏乘幂"
          ],
          "steps": [
            "令 $u=-\\dfrac1n$，则 $u\\to0$，$n=-\\dfrac1u$。",
            "$\\left(1+u\\right)^{-1/u}=\\left[(1+u)^{1/u}\\right]^{-1}$。",
            "$e^{-1}$。"
          ],
          "evidence": [
            [
              "令 $u=-\\dfrac1n$，则 $u\\to0$，$n=-\\dfrac1u$。"
            ],
            [
              "$\\left(1+u\\right)^{-1/u}=\\left[(1+u)^{1/u}\\right]^{-1}$。"
            ],
            [
              "$e^{-1}$。"
            ]
          ],
          "prompt": "把负号吸进底数：1−1/n=1+(−1/n)。",
          "guidance": {
            "start": "把负号吸进底数：1−1/n=1+(−1/n)。",
            "method": "把负号吸进底数：1−1/n=1+(−1/n)。 必须让 u 与极限过程一致并趋于 0",
            "why": "负号会变成 e 的负指数；不要不加分析地写成 e。",
            "next": [
              "令 $u=-1/n$。注意 $1/u=-n$，指数符号如何调整？",
              "标准底式趋于 $e$ 后，还需要取倒数。",
              "标准底式趋于 $e$ 后，还需要取倒数。"
            ],
            "check": "负号会变成 e 的负指数；不要不加分析地写成 e。\n把负号吸进底数：1−1/n=1+(−1/n)。"
          }
        }
      ],
      "topics": [
        "important"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "signals": [
            "1的无穷次等于1"
          ],
          "hint1": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "hint2": "先调整成第二个重要极限的标准形式，检查底数为正与剩余指数。"
        }
      ],
      "role": "practice",
      "variantId": "IMP-09",
      "title": "(n→∞) (1-dfrac1n )^n"
    },
    {
      "id": "IMP-09",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "IMP-09 · 讲义 §1.3.1（L3225–3326）",
          "originalId": "IMP-09"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}(1+2x)^{1/x}$。",
      "direction": "x → 0",
      "tags": [
        "两个重要极限",
        "1^∞"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$e^2$",
      "answerValue": "e^2",
      "normalizedExpression": "\\lim_{x\\to0}(1+2x)^{1/x}",
      "solutions": [
        {
          "topic": "important",
          "name": "两个重要极限",
          "stage": 1,
          "conditions": [
            "必须让 u 与极限过程一致并趋于 0",
            "1^∞ 是未定式，不能直接写 1",
            "调整系数时要保持等式，不能漏乘幂"
          ],
          "steps": [
            "$(1+2x)^{1/x}=\\left[(1+2x)^{1/(2x)}\\right]^2$。",
            "令 $u=2x\\to0$，内层是 $(1+u)^{1/u}\\to e$。",
            "由幂函数连续性，极限为 $e^2$。"
          ],
          "evidence": [
            [
              "$(1+2x)^{1/x}=\\left[(1+2x)^{1/(2x)}\\right]^2$。"
            ],
            [
              "令 $u=2x\\to0$，内层是 $(1+u)^{1/u}\\to e$。"
            ],
            [
              "由幂函数连续性，极限为 $e^2$。"
            ]
          ],
          "prompt": "把指数 1/x 写成 2·1/(2x)，再凑标准形式。",
          "guidance": {
            "start": "把指数 1/x 写成 2·1/(2x)，再凑标准形式。",
            "method": "把指数 1/x 写成 2·1/(2x)，再凑标准形式。 必须让 u 与极限过程一致并趋于 0",
            "why": "指数 1/x 与外层平方的 2 一一对应；漏掉平方会错写成 e。",
            "next": [
              "令 $u=2x$，将原指数写成标准指数的 2 倍。",
              "标准底式在两侧都趋于 $e$，再计算固定幂。",
              "标准底式在两侧都趋于 $e$，再计算固定幂。"
            ],
            "check": "指数 1/x 与外层平方的 2 一一对应；漏掉平方会错写成 e。\n把指数 1/x 写成 2·1/(2x)，再凑标准形式。"
          }
        }
      ],
      "topics": [
        "important"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "signals": [
            "1的无穷次等于1"
          ],
          "hint1": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "hint2": "先调整成第二个重要极限的标准形式，检查底数为正与剩余指数。"
        }
      ],
      "role": "practice",
      "variantId": "IMP-10",
      "title": "(x→0)(1+2x)^(1/x)"
    },
    {
      "id": "IMP-10",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "IMP-10 · 讲义 §1.3.1（L3225–3326）；重点难点 P58",
          "originalId": "IMP-10"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}(1+2x)^{3/\\sin x}$。",
      "direction": "x → 0",
      "tags": [
        "两个重要极限",
        "1^∞"
      ],
      "difficulty": "综合",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$e^6$",
      "answerValue": "e^6",
      "normalizedExpression": "\\lim_{x\\to0}(1+2x)^{3/\\sin x}",
      "solutions": [
        {
          "topic": "important",
          "name": "两个重要极限",
          "stage": 1,
          "conditions": [
            "必须让 u 与极限过程一致并趋于 0",
            "1^∞ 是未定式，不能直接写 1",
            "调整系数时要保持等式，不能漏乘幂"
          ],
          "steps": [
            "$(1+2x)^{3/\\sin x}=\\left[(1+2x)^{1/(2x)}\\right]^{6x/\\sin x}$。",
            "令 $u=2x\\to0$，$(1+u)^{1/u}\\to e$。",
            "$\\dfrac{6x}{\\sin x}\\to6$。",
            "由幂函数连续性，极限为 $e^6$。"
          ],
          "evidence": [
            [
              "$(1+2x)^{3/\\sin x}=\\left[(1+2x)^{1/(2x)}\\right]^{6x/\\sin x}$。"
            ],
            [
              "令 $u=2x\\to0$，$(1+u)^{1/u}\\to e$。"
            ],
            [
              "$\\dfrac{6x}{\\sin x}\\to6$。"
            ],
            [
              "由幂函数连续性，极限为 $e^6$。"
            ]
          ],
          "prompt": "先把指数拆成 (1/(2x))·(6x/sin x)。",
          "guidance": {
            "start": "先把指数拆成 (1/(2x))·(6x/sin x)。",
            "method": "先把指数拆成 (1/(2x))·(6x/sin x)。 必须让 u 与极限过程一致并趋于 0",
            "why": "两个重要极限可以叠加使用，但拆幂时必须保持指数恒等，不能漏系数。",
            "next": [
              "把底式凑成 $(1+2x)^{1/(2x)}$。",
              "剩余指数是 $6x/\\sin x$，它趋于多少？",
              "正底式和指数都有极限，可以回到原幂式。",
              "正底式和指数都有极限，可以回到原幂式。"
            ],
            "check": "两个重要极限可以叠加使用，但拆幂时必须保持指数恒等，不能漏系数。\n先把指数拆成 (1/(2x))·(6x/sin x)。"
          }
        }
      ],
      "topics": [
        "important"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "signals": [
            "1的无穷次等于1"
          ],
          "hint1": "底数趋于1与整体极限为1是两件需要分别检查的事。",
          "hint2": "先调整成第二个重要极限的标准形式，检查底数为正与剩余指数。"
        }
      ],
      "role": "practice",
      "variantId": "IMP-01",
      "title": "(x→0)(1+2x)^(3/sin x)"
    },
    {
      "id": "SQC-01",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "SQC-01 · 讲义 §1.3.1（L2985–3017）",
          "originalId": "SQC-01"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\dfrac{1}{\\sqrt{n^2+k}}$。",
      "direction": "n → ∞",
      "tags": [
        "夹逼准则",
        "夹逼型"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$1$",
      "answerValue": "1",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\dfrac{1}{\\sqrt{n^2+k}}",
      "solutions": [
        {
          "topic": "squeeze",
          "name": "夹逼准则",
          "stage": 1,
          "conditions": [
            "不等式必须从某一项或某个邻域开始成立",
            "上下界极限都要存在且相等",
            "只给上界，或两端极限不同，都推不出极限"
          ],
          "steps": [
            "每一项都满足 $\\dfrac1{\\sqrt{n^2+k}}\\ge\\dfrac1{\\sqrt{n^2+n}}$，共有 n 项，所以和 $\\ge\\dfrac{n}{\\sqrt{n^2+n}}$。",
            "同理，和 $\\le\\dfrac{n}{\\sqrt{n^2+1}}$。",
            "$\\dfrac{n}{\\sqrt{n^2+n}}=\\dfrac1{\\sqrt{1+1/n}}\\to1$，$\\dfrac{n}{\\sqrt{n^2+1}}=\\dfrac1{\\sqrt{1+1/n^2}}\\to1$。",
            "上下界都趋于 1，所以原和式极限为 1。"
          ],
          "evidence": [
            [
              "每一项都满足 $\\dfrac1{\\sqrt{n^2+k}}\\ge\\dfrac1{\\sqrt{n^2+n}}$，共有 n 项，所以和 $\\ge\\dfrac{n}{\\sqrt{n^2+n}}$。"
            ],
            [
              "同理，和 $\\le\\dfrac{n}{\\sqrt{n^2+1}}$。"
            ],
            [
              "$\\dfrac{n}{\\sqrt{n^2+n}}=\\dfrac1{\\sqrt{1+1/n}}\\to1$，$\\dfrac{n}{\\sqrt{n^2+1}}=\\dfrac1{\\sqrt{1+1/n^2}}\\to1$。"
            ],
            [
              "上下界都趋于 1，所以原和式极限为 1。"
            ]
          ],
          "prompt": "共有 n 项，每一项都在 1/√(n²+n) 与 1/√(n²+1) 之间。",
          "guidance": {
            "start": "共有 n 项，每一项都在 1/√(n²+n) 与 1/√(n²+1) 之间。",
            "method": "共有 n 项，每一项都在 1/√(n²+n) 与 1/√(n²+1) 之间。 不等式必须从某一项或某个邻域开始成立",
            "why": "夹逼必须同时给出下界和上界，并确认两端趋于同一个数。",
            "next": [
              "下界已写出。再用最小的分母给整个和找上界。",
              "两边已经分别把单项界乘过n。现在化简两个整体界，分别求它们的极限。",
              "上下界的极限一致，用夹逼准则给出原和式极限。",
              "写出共同的极限，并保留两条界作为理由。"
            ],
            "check": "夹逼必须同时给出下界和上界，并确认两端趋于同一个数。\n共有 n 项，每一项都在 1/√(n²+n) 与 1/√(n²+1) 之间。"
          }
        }
      ],
      "topics": [
        "squeeze"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "仅有一个收敛上界还不够。还需要下界。",
          "signals": [
            "只要上界收敛原式就收敛"
          ],
          "hint1": "仅有一个收敛上界还不够。还需要下界。",
          "hint2": "建立上下界，并确认它们趋于同一个数。"
        }
      ],
      "role": "practice",
      "variantId": "SQC-02",
      "title": "(n→∞)sum_(k=1)^(n)dfrac(1)(√(n^2+k))"
    },
    {
      "id": "SQC-02",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "SQC-02 · 讲义 §1.3.1（L2985–3017）",
          "originalId": "SQC-02"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\dfrac{n}{2n+\\sin n}$。",
      "direction": "n → ∞",
      "tags": [
        "夹逼准则",
        "夹逼型"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$\\dfrac12$",
      "answerValue": "\\dfrac12",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\dfrac{n}{2n+\\sin n}",
      "solutions": [
        {
          "topic": "squeeze",
          "name": "夹逼准则",
          "stage": 1,
          "conditions": [
            "不等式必须从某一项或某个邻域开始成立",
            "上下界极限都要存在且相等",
            "只给上界，或两端极限不同，都推不出极限"
          ],
          "steps": [
            "$-1\\le\\sin n\\le1$，所以 $2n-1\\le2n+\\sin n\\le2n+1$。",
            "对 $n\\ge1$，$\\dfrac{n}{2n+1}\\le\\dfrac{n}{2n+\\sin n}\\le\\dfrac{n}{2n-1}$。",
            "$\\dfrac{n}{2n\\pm1}\\to\\dfrac12$。",
            "所以原极限为 $\\dfrac12$。"
          ],
          "evidence": [
            [
              "$-1\\le\\sin n\\le1$，所以 $2n-1\\le2n+\\sin n\\le2n+1$。"
            ],
            [
              "对 $n\\ge1$，$\\dfrac{n}{2n+1}\\le\\dfrac{n}{2n+\\sin n}\\le\\dfrac{n}{2n-1}$。"
            ],
            [
              "$\\dfrac{n}{2n\\pm1}\\to\\dfrac12$。"
            ],
            [
              "所以原极限为 $\\dfrac12$。"
            ]
          ],
          "prompt": "sin n 被夹在 −1 与 1 之间，把分母也夹起来。",
          "guidance": {
            "start": "sin n 被夹在 −1 与 1 之间，把分母也夹起来。",
            "method": "sin n 被夹在 −1 与 1 之间，把分母也夹起来。 不等式必须从某一项或某个邻域开始成立",
            "why": "sin n 本身没有极限，但有界；夹逼正是利用“有界”而不是要求它有极限。",
            "next": [
              "分母上下界都为正，取倒数后不等号如何反向？再乘分子n。",
              "对两个商同除n，分别求极限。",
              "两条界的极限相同，原数列被夹住后趋于多少？",
              "写出共同极限并说明上下界。"
            ],
            "check": "sin n 本身没有极限，但有界；夹逼正是利用“有界”而不是要求它有极限。\nsin n 被夹在 −1 与 1 之间，把分母也夹起来。"
          }
        }
      ],
      "topics": [
        "squeeze"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "仅有一个收敛上界还不够。还需要下界。",
          "signals": [
            "只要上界收敛原式就收敛"
          ],
          "hint1": "仅有一个收敛上界还不够。还需要下界。",
          "hint2": "建立上下界，并确认它们趋于同一个数。"
        }
      ],
      "role": "practice",
      "variantId": "SQC-03",
      "title": "(n→∞)(n)/(2n+sin n)"
    },
    {
      "id": "SQC-03",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "SQC-03 · 讲义 §1.3.1（L2985–3017）",
          "originalId": "SQC-03"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\dfrac{\\sin1+\\sin2+\\cdots+\\sin n}{n^2}$。",
      "direction": "n → ∞",
      "tags": [
        "夹逼准则",
        "夹逼型"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$0$",
      "answerValue": "0",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\dfrac{\\sin1+\\sin2+\\cdots+\\sin n}{n^2}",
      "solutions": [
        {
          "topic": "squeeze",
          "name": "夹逼准则",
          "stage": 1,
          "conditions": [
            "不等式必须从某一项或某个邻域开始成立",
            "上下界极限都要存在且相等",
            "只给上界，或两端极限不同，都推不出极限"
          ],
          "steps": [
            "因为 $|\\sin k|\\le1$，所以 $|\\sin1+\\cdots+\\sin n|\\le n$。",
            "$-\\dfrac{n}{n^2}\\le\\dfrac{\\sin1+\\cdots+\\sin n}{n^2}\\le\\dfrac{n}{n^2}$，即 $-\\dfrac1n\\le\\cdots\\le\\dfrac1n$。",
            "$1/n\\to0$，由夹逼准则得原极限为 0。"
          ],
          "evidence": [
            [
              "因为 $|\\sin k|\\le1$，所以 $|\\sin1+\\cdots+\\sin n|\\le n$。"
            ],
            [
              "$-\\dfrac{n}{n^2}\\le\\dfrac{\\sin1+\\cdots+\\sin n}{n^2}\\le\\dfrac{n}{n^2}$，即 $-\\dfrac1n\\le\\cdots\\le\\dfrac1n$。"
            ],
            [
              "$1/n\\to0$，由夹逼准则得原极限为 0。"
            ]
          ],
          "prompt": "分子有 n 项，每一项都在 −1 与 1 之间，先估计整个分子。",
          "guidance": {
            "start": "分子有 n 项，每一项都在 −1 与 1 之间，先估计整个分子。",
            "method": "分子有 n 项，每一项都在 −1 与 1 之间，先估计整个分子。 不等式必须从某一项或某个邻域开始成立",
            "why": "不需要知道部分和 sin1+…+sinn 的精确值；只要能控制它的量级。",
            "next": [
              "分子的绝对值已有界。现在把这个界除以分母n²。",
              "上下界分别是-1/n和1/n，它们趋于哪里？",
              "写出夹逼结果并说明总项数为n。"
            ],
            "check": "不需要知道部分和 sin1+…+sinn 的精确值；只要能控制它的量级。\n分子有 n 项，每一项都在 −1 与 1 之间，先估计整个分子。"
          }
        }
      ],
      "topics": [
        "squeeze"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "仅有一个收敛上界还不够。还需要下界。",
          "signals": [
            "只要上界收敛原式就收敛"
          ],
          "hint1": "仅有一个收敛上界还不够。还需要下界。",
          "hint2": "建立上下界，并确认它们趋于同一个数。"
        }
      ],
      "role": "practice",
      "variantId": "SQC-04",
      "title": "(n→∞)(sin1+sin2+cdots+sin n)/(n^2)"
    },
    {
      "id": "SQC-04",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "SQC-04 · 讲义 §1.3.1（L2985–3017）",
          "originalId": "SQC-04"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\dfrac{1}{n^2+k}$。",
      "direction": "n → ∞",
      "tags": [
        "夹逼准则",
        "夹逼型"
      ],
      "difficulty": "综合",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$0$",
      "answerValue": "0",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\sum_{k=1}^{n}\\dfrac{1}{n^2+k}",
      "solutions": [
        {
          "topic": "squeeze",
          "name": "夹逼准则",
          "stage": 1,
          "conditions": [
            "不等式必须从某一项或某个邻域开始成立",
            "上下界极限都要存在且相等",
            "只给上界，或两端极限不同，都推不出极限"
          ],
          "steps": [
            "每一项都大于 0，所以和 $\\ge0$。",
            "共有 n 项，每项都小于等于 $\\dfrac1{n^2+1}$，所以和 $\\le\\dfrac{n}{n^2+1}$。",
            "$0\\to0$，$\\dfrac{n}{n^2+1}=\\dfrac{1/n}{1+1/n^2}\\to0$。",
            "由夹逼准则，原和式的极限为 0。"
          ],
          "evidence": [
            [
              "每一项都大于 0，所以和 $\\ge0$。"
            ],
            [
              "共有 n 项，每项都小于等于 $\\dfrac1{n^2+1}$，所以和 $\\le\\dfrac{n}{n^2+1}$。"
            ],
            [
              "$0\\to0$，$\\dfrac{n}{n^2+1}=\\dfrac{1/n}{1+1/n^2}\\to0$。"
            ],
            [
              "由夹逼准则，原和式的极限为 0。"
            ]
          ],
          "prompt": "和式共有 n 项；每项不超过 1/n²，也不小于某个量。",
          "guidance": {
            "start": "和式共有 n 项；每项不超过 1/n²，也不小于某个量。",
            "method": "和式共有 n 项；每项不超过 1/n²，也不小于某个量。 不等式必须从某一项或某个邻域开始成立",
            "why": "n 项和的上界要看“项数 × 每项的上界”，不能只估计最后一项。",
            "next": [
              "下界已经有了。用最小分母为每个正项找上界，再乘项数n。",
              "你已经得到整个和的上界。求它的极限。",
              "上下界都趋于零，现在给出夹逼结论。",
              "写出共同极限并保留两个整体界。"
            ],
            "check": "n 项和的上界要看“项数 × 每项的上界”，不能只估计最后一项。\n和式共有 n 项；每项不超过 1/n²，也不小于某个量。"
          }
        }
      ],
      "topics": [
        "squeeze"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "仅有一个收敛上界还不够。还需要下界。",
          "signals": [
            "只要上界收敛原式就收敛"
          ],
          "hint1": "仅有一个收敛上界还不够。还需要下界。",
          "hint2": "建立上下界，并确认它们趋于同一个数。"
        }
      ],
      "role": "practice",
      "variantId": "SQC-01",
      "title": "(n→∞)sum_(k=1)^(n)(1)/(n^2+k)"
    },
    {
      "id": "BND-01",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "BND-01 · 讲义 §1.2.3（L2777–2785）",
          "originalId": "BND-01"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}x\\sin\\dfrac1x$。",
      "direction": "x → 0",
      "tags": [
        "有界函数 × 无穷小",
        "有界×0"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$0$",
      "answerValue": "0",
      "normalizedExpression": "\\lim_{x\\to0}x\\sin\\dfrac1x",
      "solutions": [
        {
          "topic": "bounded",
          "name": "有界函数 × 无穷小",
          "stage": 1,
          "conditions": [
            "有界只需在极限点附近局部成立",
            "必须真的存在一个趋零因子",
            "有界因子本身不一定有极限"
          ],
          "steps": [
            "$x\\to0$，同时 $|\\sin(1/x)|\\le1$。",
            "有界量乘无穷小仍是无穷小，所以乘积趋于 0。",
            "极限为 0。"
          ],
          "evidence": [
            [
              "$x\\to0$，同时 $|\\sin(1/x)|\\le1$。"
            ],
            [
              "有界量乘无穷小仍是无穷小，所以乘积趋于 0。"
            ],
            [
              "极限为 0。"
            ]
          ],
          "prompt": "sin(1/x) 会振荡，但它始终被限制在 −1 和 1 之间。",
          "guidance": {
            "start": "sin(1/x) 会振荡，但它始终被限制在 −1 和 1 之间。",
            "method": "sin(1/x) 会振荡，但它始终被限制在 −1 和 1 之间。 有界只需在极限点附近局部成立",
            "why": "sin(1/x) 本身没有极限，但它的“有界性”足以让乘积趋于 0。",
            "next": [
              "正弦的绝对值不超过 1，用 $|x|$ 控制整个绝对值。",
              "上下界都趋于 0，振荡是否还会妨碍乘积取极限？",
              "上下界都趋于 0，振荡是否还会妨碍乘积取极限？"
            ],
            "check": "sin(1/x) 本身没有极限，但它的“有界性”足以让乘积趋于 0。\nsin(1/x) 会振荡，但它始终被限制在 −1 和 1 之间。"
          }
        }
      ],
      "topics": [
        "bounded"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "单个因子的振荡不足以决定整个乘积极限。",
          "signals": [
            "振荡所以乘积没有极限"
          ],
          "hint1": "单个因子的振荡不足以决定整个乘积极限。",
          "hint2": "估计整个式子的绝对值，看看是否被一个趋于0的量控制。"
        }
      ],
      "role": "practice",
      "variantId": "BND-02",
      "title": "(x→0)xsindfrac1x"
    },
    {
      "id": "BND-02",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "BND-02 · 讲义 §1.2.3（L2777–2785）",
          "originalId": "BND-02"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\dfrac{\\sin n}{n}$。",
      "direction": "n → ∞",
      "tags": [
        "有界函数 × 无穷小",
        "有界×0"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$0$",
      "answerValue": "0",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\dfrac{\\sin n}{n}",
      "solutions": [
        {
          "topic": "bounded",
          "name": "有界函数 × 无穷小",
          "stage": 1,
          "conditions": [
            "有界只需在极限点附近局部成立",
            "必须真的存在一个趋零因子",
            "有界因子本身不一定有极限"
          ],
          "steps": [
            "$\\dfrac{\\sin n}{n}=\\sin n\\cdot\\dfrac1n$。",
            "$|\\sin n|\\le1$ 有界，$\\dfrac1n\\to0$。",
            "有界×无穷小，极限为 0。"
          ],
          "evidence": [
            [
              "$\\dfrac{\\sin n}{n}=\\sin n\\cdot\\dfrac1n$。"
            ],
            [
              "$|\\sin n|\\le1$ 有界，$\\dfrac1n\\to0$。"
            ],
            [
              "有界×无穷小，极限为 0。"
            ]
          ],
          "prompt": "sin n 有界，1/n 趋于 0。",
          "guidance": {
            "start": "sin n 有界，1/n 趋于 0。",
            "method": "sin n 有界，1/n 趋于 0。 有界只需在极限点附近局部成立",
            "why": "sin n 没有极限，但它有界；有界因子本身不必收敛。",
            "next": [
              "用 $|\\sin n|\\le1$，把整个商的绝对值夹在 0 与 $1/n$ 之间。",
              "界趋于 0 后，请写出原数列的极限。",
              "界趋于 0 后，请写出原数列的极限。"
            ],
            "check": "sin n 没有极限，但它有界；有界因子本身不必收敛。\nsin n 有界，1/n 趋于 0。"
          }
        }
      ],
      "topics": [
        "bounded"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "单个因子的振荡不足以决定整个乘积极限。",
          "signals": [
            "振荡所以乘积没有极限"
          ],
          "hint1": "单个因子的振荡不足以决定整个乘积极限。",
          "hint2": "估计整个式子的绝对值，看看是否被一个趋于0的量控制。"
        }
      ],
      "role": "practice",
      "variantId": "BND-03",
      "title": "(n→∞)(sin n)/(n)"
    },
    {
      "id": "BND-03",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "BND-03 · 讲义 §1.2.3（L2777–2785）",
          "originalId": "BND-03"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to\\infty}\\dfrac{\\arctan x}{x}$。",
      "direction": "x → ∞",
      "tags": [
        "有界函数 × 无穷小",
        "有界×0"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$0$",
      "answerValue": "0",
      "normalizedExpression": "\\lim_{x\\to\\infty}\\dfrac{\\arctan x}{x}",
      "solutions": [
        {
          "topic": "bounded",
          "name": "有界函数 × 无穷小",
          "stage": 1,
          "conditions": [
            "有界只需在极限点附近局部成立",
            "必须真的存在一个趋零因子",
            "有界因子本身不一定有极限"
          ],
          "steps": [
            "$\\dfrac{\\arctan x}{x}=\\arctan x\\cdot\\dfrac1x$。",
            "$|\\arctan x|<\\dfrac\\pi2$。",
            "$\\dfrac1x\\to0$，有界×无穷小，极限为 0。"
          ],
          "evidence": [
            [
              "$\\dfrac{\\arctan x}{x}=\\arctan x\\cdot\\dfrac1x$。"
            ],
            [
              "$|\\arctan x|<\\dfrac\\pi2$。"
            ],
            [
              "$\\dfrac1x\\to0$，有界×无穷小，极限为 0。"
            ]
          ],
          "prompt": "arctan x 有界，1/x 趋于 0。",
          "guidance": {
            "start": "arctan x 有界，1/x 趋于 0。",
            "method": "arctan x 有界，1/x 趋于 0。 有界只需在极限点附近局部成立",
            "why": "arctan x 本身在 x→∞ 时不存在双侧极限，但这不影响“有界×无穷小”的判断。",
            "next": [
              "反正切始终在 $(-\\pi/2,\\pi/2)$ 内，先估计商的绝对值。",
              "这里的无穷远包含两个方向，用 $|x|$ 处理共同的界。",
              "这里的无穷远包含两个方向，用 $|x|$ 处理共同的界。"
            ],
            "check": "arctan x 本身在 x→∞ 时不存在双侧极限，但这不影响“有界×无穷小”的判断。\narctan x 有界，1/x 趋于 0。"
          }
        }
      ],
      "topics": [
        "bounded"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "单个因子的振荡不足以决定整个乘积极限。",
          "signals": [
            "振荡所以乘积没有极限"
          ],
          "hint1": "单个因子的振荡不足以决定整个乘积极限。",
          "hint2": "估计整个式子的绝对值，看看是否被一个趋于0的量控制。"
        }
      ],
      "role": "practice",
      "variantId": "BND-04",
      "title": "(x→∞)(arctan x)/(x)"
    },
    {
      "id": "BND-04",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "BND-04 · 讲义 §1.2.3（L2777–2785）",
          "originalId": "BND-04"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\dfrac{\\cos n}{n+1}$。",
      "direction": "n → ∞",
      "tags": [
        "有界函数 × 无穷小",
        "有界×0"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$0$",
      "answerValue": "0",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\dfrac{\\cos n}{n+1}",
      "solutions": [
        {
          "topic": "bounded",
          "name": "有界函数 × 无穷小",
          "stage": 1,
          "conditions": [
            "有界只需在极限点附近局部成立",
            "必须真的存在一个趋零因子",
            "有界因子本身不一定有极限"
          ],
          "steps": [
            "$\\dfrac{\\cos n}{n+1}=\\cos n\\cdot\\dfrac1{n+1}$。",
            "$|\\cos n|\\le1$，$\\dfrac1{n+1}\\to0$。",
            "极限为 0。"
          ],
          "evidence": [
            [
              "$\\dfrac{\\cos n}{n+1}=\\cos n\\cdot\\dfrac1{n+1}$。"
            ],
            [
              "$|\\cos n|\\le1$，$\\dfrac1{n+1}\\to0$。"
            ],
            [
              "极限为 0。"
            ]
          ],
          "prompt": "先把 cos n 和 1/(n+1) 分开看。",
          "guidance": {
            "start": "先把 cos n 和 1/(n+1) 分开看。",
            "method": "先把 cos n 和 1/(n+1) 分开看。 有界只需在极限点附近局部成立",
            "why": "分母是 n+1 而不是 n，但同样是无穷大，所以 1/(n+1) 仍是无穷小。",
            "next": [
              "用余弦绝对值不超过 1 控制分子。",
              "分母随 $n$ 增大，所得上界趋于多少？",
              "分母随 $n$ 增大，所得上界趋于多少？"
            ],
            "check": "分母是 n+1 而不是 n，但同样是无穷大，所以 1/(n+1) 仍是无穷小。\n先把 cos n 和 1/(n+1) 分开看。"
          }
        }
      ],
      "topics": [
        "bounded"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "单个因子的振荡不足以决定整个乘积极限。",
          "signals": [
            "振荡所以乘积没有极限"
          ],
          "hint1": "单个因子的振荡不足以决定整个乘积极限。",
          "hint2": "估计整个式子的绝对值，看看是否被一个趋于0的量控制。"
        }
      ],
      "role": "practice",
      "variantId": "BND-05",
      "title": "(n→∞)(cos n)/(n+1)"
    },
    {
      "id": "BND-05",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "BND-05 · 讲义 §1.2.3（L2777–2785）；§1.4.2 指数函数连续性",
          "originalId": "BND-05"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to+\\infty}e^{-x}\\cos x$。",
      "direction": "x → +∞",
      "tags": [
        "有界函数 × 无穷小",
        "有界×0"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$0$",
      "answerValue": "0",
      "normalizedExpression": "\\lim_{x\\to+\\infty}e^{-x}\\cos x",
      "solutions": [
        {
          "topic": "bounded",
          "name": "有界函数 × 无穷小",
          "stage": 1,
          "conditions": [
            "有界只需在极限点附近局部成立",
            "必须真的存在一个趋零因子",
            "有界因子本身不一定有极限"
          ],
          "steps": [
            "当 $x\\to+\\infty$ 时，$e^{-x}={1}/{e^x}\\to0$。",
            "$|\\cos x|\\le1$。",
            "有界×无穷小，极限为 0。"
          ],
          "evidence": [
            [
              "当 $x\\to+\\infty$ 时，$e^{-x}={1}/{e^x}\\to0$。"
            ],
            [
              "$|\\cos x|\\le1$。"
            ],
            [
              "有界×无穷小，极限为 0。"
            ]
          ],
          "prompt": "x→+∞ 时 e^{-x} 趋于 0，cos x 有界。",
          "guidance": {
            "start": "x→+∞ 时 e^{-x} 趋于 0，cos x 有界。",
            "method": "x→+∞ 时 e^{-x} 趋于 0，cos x 有界。 有界只需在极限点附近局部成立",
            "why": "如果题目是 x→−∞，则 e^{-x}→+∞，会振荡无界；必须先看清是 +∞ 方向。",
            "next": [
              "在 $x\\to+\\infty$ 时，$e^{-x}$ 趋于 0，余弦保持有界。",
              "估计乘积绝对值后，再用夹逼。",
              "估计乘积绝对值后，再用夹逼。"
            ],
            "check": "如果题目是 x→−∞，则 e^{-x}→+∞，会振荡无界；必须先看清是 +∞ 方向。\nx→+∞ 时 e^{-x} 趋于 0，cos x 有界。"
          }
        }
      ],
      "topics": [
        "bounded"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "单个因子的振荡不足以决定整个乘积极限。",
          "signals": [
            "振荡所以乘积没有极限"
          ],
          "hint1": "单个因子的振荡不足以决定整个乘积极限。",
          "hint2": "估计整个式子的绝对值，看看是否被一个趋于0的量控制。"
        }
      ],
      "role": "practice",
      "variantId": "BND-01",
      "title": "(x→+∞)e^(-x)cos x"
    },
    {
      "id": "MON-01",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "MON-01 · 讲义 §1.3.1（L3181–3224）",
          "originalId": "MON-01"
        }
      ],
      "statement": "求递推数列的极限，其中 $a_1=1,\\quad a_{n+1}=\\sqrt{2+a_n}$。",
      "direction": "见题干",
      "tags": [
        "单调有界",
        "递推数列"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$2$",
      "answerValue": "2",
      "normalizedExpression": "a_1=1,\\quad a_{n+1}=\\sqrt{2+a_n}",
      "solutions": [
        {
          "topic": "monotone",
          "name": "单调有界",
          "stage": 1,
          "conditions": [
            "单调和有界两个条件缺一不可",
            "定理只保证极限存在，不直接给出值",
            "取极限前必须先证明极限存在"
          ],
          "steps": [
            "$a_1=1$，$a_2=\\sqrt3$，$a_3=\\sqrt{2+\\sqrt3}$，数值逐渐靠近 2。",
            "由归纳，若 $a_n<2$，则 $a_{n+1}=\\sqrt{2+a_n}<\\sqrt4=2$；又显然 $a_n>0$。",
            "$a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(a_n+1)>0$，所以 $a_{n+1}>a_n$。",
            "单调递增且有上界 2，由单调有界定理，极限存在，记为 A。",
            "对递推式取极限：$A=\\sqrt{2+A}$，即 $A^2-A-2=0$，得 $A=2$ 或 $A=-1$。因为 $a_n>0$，所以 $A=2$。"
          ],
          "evidence": [
            [
              "$a_1=1$，$a_2=\\sqrt3$，$a_3=\\sqrt{2+\\sqrt3}$，数值逐渐靠近 2。"
            ],
            [
              "由归纳，若 $a_n<2$，则 $a_{n+1}=\\sqrt{2+a_n}<\\sqrt4=2$；又显然 $a_n>0$。",
              "用归纳法证明有上界",
              "归纳得到有界",
              "证明各项有上界"
            ],
            [
              "$a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(a_n+1)>0$，所以 $a_{n+1}>a_n$。",
              "相邻两项之差为正",
              "所以数列单调递增"
            ],
            [
              "单调递增且有上界 2，由单调有界定理，极限存在，记为 A。",
              "单调有界所以极限存在",
              "由单调有界定理收敛"
            ],
            [
              "对递推式取极限：$A=\\sqrt{2+A}$，即 $A^2-A-2=0$，得 $A=2$ 或 $A=-1$。因为 $a_n>0$，所以 $A=2$。"
            ]
          ],
          "prompt": "先算 a₂、a₃，猜一个上界；再证明单调有界。",
          "guidance": {
            "start": "先算 a₂、a₃，猜一个上界；再证明单调有界。",
            "method": "先算 a₂、a₃，猜一个上界；再证明单调有界。 单调和有界两个条件缺一不可",
            "why": "不能一开始就写 A=√(2+A)；必须先证明极限存在，否则就是循环论证。",
            "next": [
              "数值只提供猜想。请用归纳法证明每一项都小于2。",
              "已经有上界，再比较相邻两项。对正项数列，可先比较平方。",
              "单调性和界都已证明，可以用哪个定理保证极限存在？",
              "存在性已得到。令极限为A，在递推式中取极限，结合正性选根。",
              "请写出选中的根，并保留单调有界的证明。"
            ],
            "check": "不能一开始就写 A=√(2+A)；必须先证明极限存在，否则就是循环论证。\n先算 a₂、a₃，猜一个上界；再证明单调有界。"
          },
          "requiredSteps": [
            1,
            2,
            3
          ]
        }
      ],
      "topics": [
        "monotone"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "固定点只提供可能的极限，还需要证明数列收敛。",
          "signals": [
            "只要固定点存在就收敛"
          ],
          "hint1": "固定点只提供可能的极限，还需要证明数列收敛。",
          "hint2": "先用归纳证明界与单调性，单调有界后才能在递推关系中取极限。"
        }
      ],
      "role": "practice",
      "variantId": "MON-02",
      "title": "a_1=1,  a(n+1)=√(2+a_n)"
    },
    {
      "id": "MON-02",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "MON-02 · 讲义 §1.3.1（L3181–3224）",
          "originalId": "MON-02"
        }
      ],
      "statement": "求递推数列的极限，其中 $a_1=1,\\quad a_{n+1}=\\dfrac{a_n+2}{2}$。",
      "direction": "见题干",
      "tags": [
        "单调有界",
        "递推数列"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$2$",
      "answerValue": "2",
      "normalizedExpression": "a_1=1,\\quad a_{n+1}=\\dfrac{a_n+2}{2}",
      "solutions": [
        {
          "topic": "monotone",
          "name": "单调有界",
          "stage": 1,
          "conditions": [
            "单调和有界两个条件缺一不可",
            "定理只保证极限存在，不直接给出值",
            "取极限前必须先证明极限存在"
          ],
          "steps": [
            "若 $a_n<2$，则 $a_{n+1}=\\dfrac{a_n+2}{2}<2$；且 $a_1=1>0$，故 $0<a_n<2$。",
            "$a_{n+1}-a_n=\\dfrac{2-a_n}{2}>0$，所以数列递增。",
            "单调有界，极限存在，记为 A。对递推式取极限：$A=\\dfrac{A+2}{2}$，解得 $A=2$。"
          ],
          "evidence": [
            [
              "若 $a_n<2$，则 $a_{n+1}=\\dfrac{a_n+2}{2}<2$；且 $a_1=1>0$，故 $0<a_n<2$。",
              "用归纳法证明有上界",
              "归纳得到有界",
              "证明各项有上界"
            ],
            [
              "$a_{n+1}-a_n=\\dfrac{2-a_n}{2}>0$，所以数列递增。",
              "相邻两项之差为正",
              "所以数列单调递增"
            ],
            [
              "单调有界，极限存在，记为 A。对递推式取极限：$A=\\dfrac{A+2}{2}$，解得 $A=2$。"
            ]
          ],
          "prompt": "证明 a_n<2，再比较 a_{n+1} 与 a_n。",
          "guidance": {
            "start": "证明 a_n<2，再比较 a_{n+1} 与 a_n。",
            "method": "证明 a_n<2，再比较 a_{n+1} 与 a_n。 单调和有界两个条件缺一不可",
            "why": "递推式两边取极限之前，必须先由单调有界定理保证 A 存在。",
            "next": [
              "有界性已有依据。利用2-a_n的符号，判断a_(n+1)-a_n是否为正。",
              "现在用单调有界定理得到存在性，再在递推关系中取极限。",
              "写出固定点，并说明取极限之前已证收敛。"
            ],
            "check": "递推式两边取极限之前，必须先由单调有界定理保证 A 存在。\n证明 a_n<2，再比较 a_{n+1} 与 a_n。"
          },
          "requiredSteps": [
            0,
            1
          ]
        }
      ],
      "topics": [
        "monotone"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "固定点只提供可能的极限，还需要证明数列收敛。",
          "signals": [
            "只要固定点存在就收敛"
          ],
          "hint1": "固定点只提供可能的极限，还需要证明数列收敛。",
          "hint2": "先用归纳证明界与单调性，单调有界后才能在递推关系中取极限。"
        }
      ],
      "role": "practice",
      "variantId": "MON-03",
      "title": "a_1=1,  a(n+1)=(a_n+2)/(2)"
    },
    {
      "id": "MON-03",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "MON-03 · 讲义 §1.3.1（L3181–3224）",
          "originalId": "MON-03"
        }
      ],
      "statement": "求递推数列的极限，其中 $a_1=1,\\quad a_{n+1}=\\sqrt{6+a_n}$。",
      "direction": "见题干",
      "tags": [
        "单调有界",
        "递推数列"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$3$",
      "answerValue": "3",
      "normalizedExpression": "a_1=1,\\quad a_{n+1}=\\sqrt{6+a_n}",
      "solutions": [
        {
          "topic": "monotone",
          "name": "单调有界",
          "stage": 1,
          "conditions": [
            "单调和有界两个条件缺一不可",
            "定理只保证极限存在，不直接给出值",
            "取极限前必须先证明极限存在"
          ],
          "steps": [
            "若 $a_n<3$，则 $a_{n+1}=\\sqrt{6+a_n}<\\sqrt9=3$；$a_1=1<3$。",
            "$a_{n+1}^2-a_n^2=6+a_n-a_n^2=(3-a_n)(a_n+2)>0$，所以递增。",
            "单调递增且有上界，极限存在，记为 A。",
            "$A=\\sqrt{6+A}$，所以 $A^2-A-6=0$，得 $A=3$ 或 $A=-2$。因 $a_n>0$，取 $A=3$。"
          ],
          "evidence": [
            [
              "若 $a_n<3$，则 $a_{n+1}=\\sqrt{6+a_n}<\\sqrt9=3$；$a_1=1<3$。",
              "用归纳法证明有上界",
              "归纳得到有界",
              "证明各项有上界"
            ],
            [
              "$a_{n+1}^2-a_n^2=6+a_n-a_n^2=(3-a_n)(a_n+2)>0$，所以递增。",
              "相邻两项之差为正",
              "所以数列单调递增"
            ],
            [
              "单调递增且有上界，极限存在，记为 A。",
              "单调有界所以极限存在",
              "由单调有界定理收敛"
            ],
            [
              "$A=\\sqrt{6+A}$，所以 $A^2-A-6=0$，得 $A=3$ 或 $A=-2$。因 $a_n>0$，取 $A=3$。"
            ]
          ],
          "prompt": "猜上界 3；用归纳法证明，再证递增。",
          "guidance": {
            "start": "猜上界 3；用归纳法证明，再证递增。",
            "method": "猜上界 3；用归纳法证明，再证递增。 单调和有界两个条件缺一不可",
            "why": "单调有界只保证存在；解二次方程后还要根据正负和界舍去增根。",
            "next": [
              "已经有上界3。比较相邻两项的平方，再用各项为正判断单调性。",
              "上下界与递增性俱全，使用单调有界定理保证极限存在。",
              "设极限为A，利用根号的连续性写出固定点方程。",
              "排除负根，写出数列的极限。"
            ],
            "check": "单调有界只保证存在；解二次方程后还要根据正负和界舍去增根。\n猜上界 3；用归纳法证明，再证递增。"
          },
          "requiredSteps": [
            0,
            1,
            2
          ]
        }
      ],
      "topics": [
        "monotone"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "固定点只提供可能的极限，还需要证明数列收敛。",
          "signals": [
            "只要固定点存在就收敛"
          ],
          "hint1": "固定点只提供可能的极限，还需要证明数列收敛。",
          "hint2": "先用归纳证明界与单调性，单调有界后才能在递推关系中取极限。"
        }
      ],
      "role": "practice",
      "variantId": "MON-04",
      "title": "a_1=1,  a(n+1)=√(6+a_n)"
    },
    {
      "id": "MON-04",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "MON-04 · 讲义 §1.3.1（L3181–3224）",
          "originalId": "MON-04"
        }
      ],
      "statement": "求递推数列的极限，其中 $a_1=1,\\quad a_{n+1}=1+\\dfrac{a_n}{3}$。",
      "direction": "见题干",
      "tags": [
        "单调有界",
        "递推数列"
      ],
      "difficulty": "综合",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$\\dfrac32$",
      "answerValue": "\\dfrac32",
      "normalizedExpression": "a_1=1,\\quad a_{n+1}=1+\\dfrac{a_n}{3}",
      "solutions": [
        {
          "topic": "monotone",
          "name": "单调有界",
          "stage": 1,
          "conditions": [
            "单调和有界两个条件缺一不可",
            "定理只保证极限存在，不直接给出值",
            "取极限前必须先证明极限存在"
          ],
          "steps": [
            "若 $a_n<\\dfrac32$，则 $a_{n+1}=1+\\dfrac{a_n}{3}<1+\\dfrac12=\\dfrac32$；$a_1=1$ 满足。",
            "$a_{n+1}-a_n=1-\\dfrac{2a_n}{3}>0$，因为 $a_n<\\dfrac32$。",
            "极限存在，设为 A。$A=1+\\dfrac A3$，所以 $\\dfrac{2A}{3}=1$，$A=\\dfrac32$。"
          ],
          "evidence": [
            [
              "若 $a_n<\\dfrac32$，则 $a_{n+1}=1+\\dfrac{a_n}{3}<1+\\dfrac12=\\dfrac32$；$a_1=1$ 满足。",
              "用归纳法证明有上界",
              "归纳得到有界",
              "证明各项有上界"
            ],
            [
              "$a_{n+1}-a_n=1-\\dfrac{2a_n}{3}>0$，因为 $a_n<\\dfrac32$。",
              "相邻两项之差为正",
              "所以数列单调递增"
            ],
            [
              "极限存在，设为 A。$A=1+\\dfrac A3$，所以 $\\dfrac{2A}{3}=1$，$A=\\dfrac32$。"
            ]
          ],
          "prompt": "猜上界 3/2；证明递增且有上界，再取极限。",
          "guidance": {
            "start": "猜上界 3/2；证明递增且有上界，再取极限。",
            "method": "猜上界 3/2；证明递增且有上界，再取极限。 单调和有界两个条件缺一不可",
            "why": "界不仅要猜对，还要在归纳证明中真正用上；否则不能保证单调性。",
            "next": [
              "上界已有依据。写出相邻两项之差，并用a_n<3/2判断符号。",
              "单调有界保证收敛。对递推式取极限，解一次方程。",
              "写出所求极限，并说明收敛性依据。"
            ],
            "check": "界不仅要猜对，还要在归纳证明中真正用上；否则不能保证单调性。\n猜上界 3/2；证明递增且有上界，再取极限。"
          },
          "requiredSteps": [
            0,
            1
          ]
        }
      ],
      "topics": [
        "monotone"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "固定点只提供可能的极限，还需要证明数列收敛。",
          "signals": [
            "只要固定点存在就收敛"
          ],
          "hint1": "固定点只提供可能的极限，还需要证明数列收敛。",
          "hint2": "先用归纳证明界与单调性，单调有界后才能在递推关系中取极限。"
        }
      ],
      "role": "practice",
      "variantId": "MON-01",
      "title": "a_1=1,  a(n+1)=1+(a_n)/(3)"
    },
    {
      "id": "NEX-01",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "NEX-01 · 讲义 §1.2.2（L2518–2551）",
          "originalId": "NEX-01"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\dfrac{\\lvert x\\rvert}{x}$。",
      "direction": "x → 0",
      "tags": [
        "分左右 / 两条路径",
        "不存在"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "不存在（左极限为 $-1$，右极限为 $1$）",
      "answerValue": "不存在",
      "normalizedExpression": "\\lim_{x\\to0}\\dfrac{\\lvert x\\rvert}{x}",
      "solutions": [
        {
          "topic": "onesided",
          "name": "分左右 / 两条路径",
          "stage": 1,
          "conditions": [
            "左右极限都存在且相等，双侧极限才存在",
            "对 x→∞，正负两个方向必须一致",
            "两条路径必须都趋于同一点，且路径上函数有定义"
          ],
          "steps": [
            "当 $x\\to0^+$ 时，$x>0$，$\\dfrac{|x|}{x}=1$。",
            "当 $x\\to0^-$ 时，$x<0$，$\\dfrac{|x|}{x}=-1$。",
            "左右极限分别为 1 和 −1，不相等，所以原极限不存在。"
          ],
          "evidence": [
            [
              "当 $x\\to0^+$ 时，$x>0$，$\\dfrac{|x|}{x}=1$。"
            ],
            [
              "当 $x\\to0^-$ 时，$x<0$，$\\dfrac{|x|}{x}=-1$。"
            ],
            [
              "左右极限分别为 1 和 −1，不相等，所以原极限不存在。"
            ]
          ],
          "prompt": "分别看 x>0 和 x<0 时的化简结果。",
          "guidance": {
            "start": "分别看 x>0 和 x<0 时的化简结果。",
            "method": "分别看 x>0 和 x<0 时的化简结果。 左右极限都存在且相等，双侧极限才存在",
            "why": "左右极限都存在还不够，必须相等；本题正是“存在但不相等”的典型。",
            "next": [
              "右侧得到1。再考虑x<0时绝对值怎样去掉。",
              "左右极限不同，双侧极限能否存在？",
              "请写出双侧结论，并注明两个不同的单侧值。"
            ],
            "check": "左右极限都存在还不够，必须相等；本题正是“存在但不相等”的典型。\n分别看 x>0 和 x<0 时的化简结果。"
          }
        }
      ],
      "topics": [
        "onesided"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "有界还不能保证存在极限。",
          "signals": [
            "有界就一定收敛"
          ],
          "hint1": "有界还不能保证存在极限。",
          "hint2": "找两条子列或两个方向，看它们是否给出不同的极限。"
        }
      ],
      "role": "practice",
      "variantId": "NEX-02",
      "title": "(x→0)(lvert xrvert)/(x)"
    },
    {
      "id": "NEX-02",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "NEX-02 · 讲义 §1.2.1；§1.2.2 归并性原理",
          "originalId": "NEX-02"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{n\\to\\infty}(-1)^n$。",
      "direction": "n → ∞",
      "tags": [
        "分左右 / 两条路径",
        "不存在"
      ],
      "difficulty": "基础",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "不存在（两个子列分别趋于 $1$ 和 $-1$）",
      "answerValue": "不存在",
      "normalizedExpression": "\\lim_{n\\to\\infty}(-1)^n",
      "solutions": [
        {
          "topic": "onesided",
          "name": "分左右 / 两条路径",
          "stage": 1,
          "conditions": [
            "左右极限都存在且相等，双侧极限才存在",
            "对 x→∞，正负两个方向必须一致",
            "两条路径必须都趋于同一点，且路径上函数有定义"
          ],
          "steps": [
            "$a_{2k}=(-1)^{2k}=1\\to1$。",
            "$a_{2k+1}=(-1)^{2k+1}=-1\\to-1$。",
            "两条子列极限不同，所以原数列的极限不存在。"
          ],
          "evidence": [
            [
              "$a_{2k}=(-1)^{2k}=1\\to1$。"
            ],
            [
              "$a_{2k+1}=(-1)^{2k+1}=-1\\to-1$。"
            ],
            [
              "两条子列极限不同，所以原数列的极限不存在。"
            ]
          ],
          "prompt": "看偶数项和奇数项分别趋向什么。",
          "guidance": {
            "start": "看偶数项和奇数项分别趋向什么。",
            "method": "看偶数项和奇数项分别趋向什么。 左右极限都存在且相等，双侧极限才存在",
            "why": "有界不等于收敛；要否定极限，只需找两条给出不同极限的子列。",
            "next": [
              "偶数项子列的极限已有了。再写奇数项子列。",
              "两条子列给出不同值，这对原数列意味着什么？",
              "请写出原数列结论和两条子列作为依据。"
            ],
            "check": "有界不等于收敛；要否定极限，只需找两条给出不同极限的子列。\n看偶数项和奇数项分别趋向什么。"
          }
        }
      ],
      "topics": [
        "onesided"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "有界还不能保证存在极限。",
          "signals": [
            "有界就一定收敛"
          ],
          "hint1": "有界还不能保证存在极限。",
          "hint2": "找两条子列或两个方向，看它们是否给出不同的极限。"
        }
      ],
      "role": "practice",
      "variantId": "NEX-03",
      "title": "(n→∞)(-1)^n"
    },
    {
      "id": "NEX-03",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "NEX-03 · 讲义 §1.2.2（L2518–2551）；命题 2.2.2",
          "originalId": "NEX-03"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to\\infty}\\arctan x$。 本题的 $x\\to\\infty$ 表示 $|x|\\to\\infty$，需要检查正负两个方向。",
      "direction": "x → ∞",
      "tags": [
        "分左右 / 两条路径",
        "不存在"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "不存在（正方向为 $\\dfrac\\pi2$，负方向为 $-\\dfrac\\pi2$）",
      "answerValue": "不存在",
      "normalizedExpression": "\\lim_{x\\to\\infty}\\arctan x",
      "solutions": [
        {
          "topic": "onesided",
          "name": "分左右 / 两条路径",
          "stage": 1,
          "conditions": [
            "左右极限都存在且相等，双侧极限才存在",
            "对 x→∞，正负两个方向必须一致",
            "两条路径必须都趋于同一点，且路径上函数有定义"
          ],
          "steps": [
            "$\\lim\\limits_{x\\to+\\infty}\\arctan x=\\dfrac\\pi2$。",
            "$\\lim\\limits_{x\\to-\\infty}\\arctan x=-\\dfrac\\pi2$。",
            "两个方向极限不相等，所以按 $x\\to\\infty$ 的定义，原极限不存在。"
          ],
          "evidence": [
            [
              "$\\lim\\limits_{x\\to+\\infty}\\arctan x=\\dfrac\\pi2$。"
            ],
            [
              "$\\lim\\limits_{x\\to-\\infty}\\arctan x=-\\dfrac\\pi2$。"
            ],
            [
              "两个方向极限不相等，所以按 $x\\to\\infty$ 的定义，原极限不存在。"
            ]
          ],
          "prompt": "注意 x→∞ 要同时看 x→+∞ 和 x→−∞。",
          "guidance": {
            "start": "注意 x→∞ 要同时看 x→+∞ 和 x→−∞。",
            "method": "注意 x→∞ 要同时看 x→+∞ 和 x→−∞。 左右极限都存在且相等，双侧极限才存在",
            "why": "若题目写的是 x→+∞，则极限 π/2 存在；错在忽略了 x→∞ 的双侧要求。",
            "next": [
              "正方向已有极限。请再写负无穷方向的反正切极限。",
              "两个方向给出的值相反。对本题双方向趋近的约定，应得到什么结论？",
              "请说明双方向约定和两个不同的极限值。"
            ],
            "check": "若题目写的是 x→+∞，则极限 π/2 存在；错在忽略了 x→∞ 的双侧要求。\n注意 x→∞ 要同时看 x→+∞ 和 x→−∞。"
          }
        }
      ],
      "topics": [
        "onesided"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "有界还不能保证存在极限。",
          "signals": [
            "有界就一定收敛"
          ],
          "hint1": "有界还不能保证存在极限。",
          "hint2": "找两条子列或两个方向，看它们是否给出不同的极限。"
        }
      ],
      "role": "practice",
      "variantId": "NEX-04",
      "title": "(x→∞)arctan x"
    },
    {
      "id": "NEX-04",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/05_极限方法训练器/data/problems.js",
          "locator": "NEX-04 · 讲义 §1.2.2 归并性原理；§1.2.1 子列",
          "originalId": "NEX-04"
        }
      ],
      "statement": "求极限 $\\displaystyle \\lim_{x\\to0}\\sin\\dfrac1x$。",
      "direction": "x → 0",
      "tags": [
        "分左右 / 两条路径",
        "不存在"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "不存在（在 $-1$ 与 $1$ 之间振荡）",
      "answerValue": "不存在",
      "normalizedExpression": "\\lim_{x\\to0}\\sin\\dfrac1x",
      "solutions": [
        {
          "topic": "onesided",
          "name": "分左右 / 两条路径",
          "stage": 1,
          "conditions": [
            "左右极限都存在且相等，双侧极限才存在",
            "对 x→∞，正负两个方向必须一致",
            "两条路径必须都趋于同一点，且路径上函数有定义"
          ],
          "steps": [
            "$x_n=\\dfrac1{n\\pi}\\to0$，$\\sin\\dfrac1{x_n}=\\sin(n\\pi)=0$。",
            "$y_n=\\dfrac1{\\pi/2+2n\\pi}\\to0$，$\\sin\\dfrac1{y_n}=\\sin(\\pi/2+2n\\pi)=1$。",
            "沿两条都趋于 0 的路径，函数值分别趋于 0 和 1，所以极限不存在。"
          ],
          "evidence": [
            [
              "$x_n=\\dfrac1{n\\pi}\\to0$，$\\sin\\dfrac1{x_n}=\\sin(n\\pi)=0$。"
            ],
            [
              "$y_n=\\dfrac1{\\pi/2+2n\\pi}\\to0$，$\\sin\\dfrac1{y_n}=\\sin(\\pi/2+2n\\pi)=1$。"
            ],
            [
              "沿两条都趋于 0 的路径，函数值分别趋于 0 和 1，所以极限不存在。"
            ]
          ],
          "prompt": "找到两条都趋于 0 的路径，让函数值分别等于 0 和 1。",
          "guidance": {
            "start": "找到两条都趋于 0 的路径，让函数值分别等于 0 和 1。",
            "method": "找到两条都趋于 0 的路径，让函数值分别等于 0 和 1。 左右极限都存在且相等，双侧极限才存在",
            "why": "一个路径只能说明“沿这条路会怎样”，不能证明整体极限存在；但两条不同路径足以否定存在。",
            "next": [
              "第一条路径上的值为0。再取一条让正弦值恒为1且自变量仍趋于0的路径。",
              "两条路径都趋于0而函数值不同，原极限能存在吗？",
              "写出不存在的结论，并保留两条路径。"
            ],
            "check": "一个路径只能说明“沿这条路会怎样”，不能证明整体极限存在；但两条不同路径足以否定存在。\n找到两条都趋于 0 的路径，让函数值分别等于 0 和 1。"
          }
        }
      ],
      "topics": [
        "onesided"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "有界还不能保证存在极限。",
          "signals": [
            "有界就一定收敛"
          ],
          "hint1": "有界还不能保证存在极限。",
          "hint2": "找两条子列或两个方向，看它们是否给出不同的极限。"
        }
      ],
      "role": "practice",
      "variantId": "NEX-01",
      "title": "(x→0)sindfrac1x"
    },
    {
      "id": "LECT-5706",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5706–5722",
          "originalId": "LECT-5706"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to1}\\frac{x^3-3x+2}{x^3-x^2-x+1}$。",
      "normalizedExpression": "\\lim_{x\\to1}\\frac{x^3-3x+2}{x^3-x^2-x+1}",
      "direction": "\\(x\\to1\\)",
      "tags": [
        "洛必达法则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$3/2$",
      "answerValue": "3/2",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "在 1 附近分子分母可导，每一步分母导数在所需去心邻域非零。"
          ],
          "steps": [
            "原式是 $0/0$，第一次分别求导为 $(3x^2-3)/(3x^2-2x-1)$。",
            "新商仍是 $0/0$，再次求导得 $6x/(6x-2)$。",
            "在 $x=1$ 直接代入得 $6/4=3/2$。"
          ],
          "evidence": [
            [
              "(3x^2-3)/(3x^2-2x-1)"
            ],
            [
              "6x/(6x-2)"
            ],
            [
              "6/4=3/2"
            ]
          ],
          "prompt": "先在 1 处检查原商的类型，再分别求一次导。",
          "guidance": {
            "start": "先在 1 处检查原商的类型，再分别求一次导。",
            "method": "先在 1 处检查原商的类型，再分别求一次导。",
            "why": "每次使用洛必达都要重查未定式，第二次后的分母不趋于零，应停止求导。",
            "next": [
              "第一次分母导数可分成 $(x-1)(3x+1)$，在 1 的充分小去心邻域非零。还可以再用一次法则吗？",
              "这时分母在 1 处为 4，直接代入即可。",
              "请写出两个数的比，并说明什么时候停止求导。"
            ],
            "check": "每次使用洛必达都要重查未定式，第二次后的分母不趋于零，应停止求导。\n先在 1 处检查原商的类型，再分别求一次导。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "G1-C3-A-M06",
      "title": "(x→1)(x^3-3x+2)/(x^3-x^2-x+1)"
    },
    {
      "id": "LECT-5728",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5728–5739",
          "originalId": "LECT-5728"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to0}\\frac{x-\\sin x}{x^3}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{x-\\sin x}{x^3}",
      "direction": "\\(x\\to0\\)",
      "tags": [
        "洛必达法则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$1/6$",
      "answerValue": "1/6",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "每次求导后检查 $0/0$ 型，分母导数在 $x\\ne0$ 时非零。"
          ],
          "steps": [
            "第一次求导得 $(1-\\cos x)/(3x^2)$，仍为 $0/0$。",
            "再次求导得 $\\sin x/(6x)$。",
            "由 $\\sin x/x\\to1$，所求极限是 $1/6$。"
          ],
          "evidence": [
            [
              "(1-cosx)/(3x^2)"
            ],
            [
              "sinx/(6x)"
            ],
            [
              "sinx/x趋于1"
            ]
          ],
          "prompt": "一次项相减会抵消，先写第一次求导后的商。",
          "guidance": {
            "start": "一次项相减会抵消，先写第一次求导后的商。",
            "method": "一次项相减会抵消，先写第一次求导后的商。",
            "why": "得到正弦除以其角以后，用已学的重要极限即可收尾。",
            "next": [
              "新商仍是未定式，检查分母导数后再求一次。",
              "把 $1/6$ 提出，用重要极限处理剩余因子。",
              "把因子极限相乘。"
            ],
            "check": "得到正弦除以其角以后，用已学的重要极限即可收尾。\n一次项相减会抵消，先写第一次求导后的商。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-5706",
      "title": "(x→0)(x-sin x)/(x^3)"
    },
    {
      "id": "LECT-5741",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5741–5753",
          "originalId": "LECT-5741"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to+\\infty}\\frac{\\pi/2-\\arctan x}{1/x}$。",
      "normalizedExpression": "\\lim_{x\\to+\\infty}\\frac{\\pi/2-\\arctan x}{1/x}",
      "direction": "\\(x\\to+\\infty\\)",
      "tags": [
        "无穷远极限",
        "洛必达法则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$1$",
      "answerValue": "1",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "在充分大的正半轴可导，分母导数始终非零。"
          ],
          "steps": [
            "虽然 $x\\to+\\infty$，分子分母都趋于 0。",
            "分别求导，导数比为 $[-1/(1+x^2)]/[-1/x^2]=x^2/(1+x^2)$。",
            "同除 $x^2$，得到 $1/(1+1/x^2)\\to1$。"
          ],
          "evidence": [
            [
              "分子分母都趋于0"
            ],
            [
              "x^2/(1+x^2)"
            ],
            [
              "1/(1+1/x^2)"
            ]
          ],
          "prompt": "自变量趋于无穷时，函数值也可能趋于零。先判断这道题实际是哪种未定式。",
          "guidance": {
            "start": "自变量趋于无穷时，函数值也可能趋于零。先判断这道题实际是哪种未定式。",
            "method": "自变量趋于无穷时，函数值也可能趋于零。先判断这道题实际是哪种未定式。",
            "why": "这里是无穷远处的零比零。分子和分母求导时都带负号。",
            "next": [
              "分母导数为 $-1/x^2$。把分子的导数也写出来。",
              "导数比已变成有理式，比较二次主项。",
              "写出最后的极限。"
            ],
            "check": "这里是无穷远处的零比零。分子和分母求导时都带负号。\n自变量趋于无穷时，函数值也可能趋于零。先判断这道题实际是哪种未定式。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-5755",
      "title": "(x→+∞)(π/2-arctan x)/(1/x)"
    },
    {
      "id": "LECT-5755",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5755–5764",
          "originalId": "LECT-5755"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^n}\\quad(n>0\\text{ 为固定实数})$。",
      "normalizedExpression": "\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^n}\\quad(n>0\\text{ 为固定实数})",
      "direction": "\\(x\\to+\\infty\\)",
      "tags": [
        "无穷远极限",
        "洛必达法则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$0$",
      "answerValue": "0",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "固定参数 $n>0$，在正半轴使用幂函数求导公式。"
          ],
          "steps": [
            "原式是 $\\infty/\\infty$，分母导数 $nx^{n-1}>0$。",
            "导数比为 $(1/x)/(nx^{n-1})=1/(nx^n)$。",
            "因为 $n>0$ 固定，$x^n\\to+\\infty$，导数比趋于 0。"
          ],
          "evidence": [
            [
              "nx^(n-1)>0"
            ],
            [
              "1/(nx^n)"
            ],
            [
              "x^n趋于正无穷"
            ]
          ],
          "prompt": "分母中 $n$ 是固定正数。原式是什么未定式？分别求导以后需要化简指数。",
          "guidance": {
            "start": "分母中 $n$ 是固定正数。原式是什么未定式？分别求导以后需要化简指数。",
            "method": "分母中 $n$ 是固定正数。原式是什么未定式？分别求导以后需要化简指数。",
            "why": "正实数幂也可求导，一次洛必达就能把对数消去。",
            "next": [
              "写出两个导数，再把 $x$ 的幂合并。",
              "分母的正实数幂随 $x$ 增大，判断倒数的极限。",
              "请写出原商的极限。"
            ],
            "check": "正实数幂也可求导，一次洛必达就能把对数消去。\n分母中 $n$ 是固定正数。原式是什么未定式？分别求导以后需要化简指数。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-5766",
      "title": "(x→+∞)(ln x)/(x^n) (n>0)"
    },
    {
      "id": "LECT-5766",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5766–5777",
          "originalId": "LECT-5766"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to+\\infty}\\frac{x^n}{e^{\\lambda x}}\\quad(n\\in\\mathbb N_{+},\\ \\lambda>0\\text{ 固定})$。",
      "normalizedExpression": "\\lim_{x\\to+\\infty}\\frac{x^n}{e^{\\lambda x}}\\quad(n\\in\\mathbb N_{+},\\ \\lambda>0\\text{ 固定})",
      "direction": "\\(x\\to+\\infty\\)",
      "tags": [
        "无穷远极限",
        "洛必达法则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$0$",
      "answerValue": "0",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "$n$ 是固定正整数，$\\lambda>0$，各次分母导数均为正。"
          ],
          "steps": [
            "原式是 $\\infty/\\infty$，第一次求导得 $nx^{n-1}/(\\lambda e^{\\lambda x})$。",
            "反复检查条件，使用 $n$ 次后得到 $n!/(\\lambda^n e^{\\lambda x})$。",
            "此时分子是常数，分母趋于正无穷，所以极限为 0。"
          ],
          "evidence": [
            [
              "nx^(n-1)/(lambdae^(lambdax))",
              "分子次数每次减少1"
            ],
            [
              "n!/(lambda^ne^(lambdax))",
              "连续使用n次",
              "使用n次后",
              "使用n次洛必达"
            ],
            [
              "分子成为常数",
              "分子是常数"
            ]
          ],
          "prompt": "每求一次导，分子的次数减少一，分母的指数形式保持。先写第一步。",
          "guidance": {
            "start": "每求一次导，分子的次数减少一，分母的指数形式保持。先写第一步。",
            "method": "每求一次导，分子的次数减少一，分母的指数形式保持。先写第一步。",
            "why": "固定的正整数次数决定了求导次数。最后分子成为常数，必须停止并直接求极限。",
            "next": [
              "分子次数每次下降 1，想想何时成为常数。",
              "常数除以增大的正指数函数，能否直接求极限？",
              "写出极限，并注明参数约束。"
            ],
            "check": "固定的正整数次数决定了求导次数。最后分子成为常数，必须停止并直接求极限。\n每求一次导，分子的次数减少一，分母的指数形式保持。先写第一步。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-5755",
      "title": "(x→+∞)frac(x^n)(e^(λ x)) (ninmathbb N_(+),\\ λ>0)"
    },
    {
      "id": "LECT-5798",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5798–5811",
          "originalId": "LECT-5798"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to0^+}x^\\alpha\\ln x\\quad(\\alpha>0\\text{ 固定})$。",
      "normalizedExpression": "\\lim_{x\\to0^+}x^\\alpha\\ln x\\quad(\\alpha>0\\text{ 固定})",
      "direction": "x → 0+",
      "tags": [
        "左右极限",
        "洛必达法则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$0$",
      "answerValue": "0",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "$x>0$ 且固定 $\\alpha>0$。"
          ],
          "steps": [
            "改写为 $\\ln x/x^{-\\alpha}$。",
            "导数比为 $(1/x)/(-\\alpha x^{-\\alpha-1})=-x^\\alpha/\\alpha$。",
            "由 $\\alpha>0$ 及 $x\\to0^+$，有 $-x^\\alpha/\\alpha\\to0$。"
          ],
          "evidence": [
            [
              "lnx/x^(-alpha)"
            ],
            [
              "-x^alpha/alpha"
            ],
            [
              "正幂趋于0"
            ]
          ],
          "prompt": "把乘积改成商。保留对数为分子，分母应写什么幂？",
          "guidance": {
            "start": "把乘积改成商。保留对数为分子，分母应写什么幂？",
            "method": "把乘积改成商。保留对数为分子，分母应写什么幂？",
            "why": "零乘负无穷是未定式，先改写为无穷比无穷，正参数保证幂趋于零。",
            "next": [
              "检查商的类型，分别求导，注意负指数的系数。",
              "化简后只剩正幂 $x^\\alpha$，它在右侧如何变化？",
              "写出极限和右侧定义域条件。"
            ],
            "check": "零乘负无穷是未定式，先改写为无穷比无穷，正参数保证幂趋于零。\n把乘积改成商。保留对数为分子，分母应写什么幂？"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "P83",
      "title": "(x→0^+)x^αln x (α>0)"
    },
    {
      "id": "LECT-5813",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5813–5826",
          "originalId": "LECT-5813"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to\\pi/2}\\left(\\frac1{\\cos x}-\\frac{\\sin x}{\\cos x}\\right)$。",
      "normalizedExpression": "\\lim_{x\\to\\pi/2}\\left(\\frac1{\\cos x}-\\frac{\\sin x}{\\cos x}\\right)",
      "direction": "\\(x\\to\\frac\\pi2\\)",
      "tags": [
        "洛必达法则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$0$",
      "answerValue": "0",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "在 $\\pi/2$ 附近、避开该点，两侧均满足法则条件。"
          ],
          "steps": [
            "先通分为 $(1-\\sin x)/\\cos x$，是 $0/0$ 型。",
            "分别求导得 $(-\\cos x)/(-\\sin x)=\\cos x/\\sin x$。",
            "分母趋于 1，直接代入得到 0。"
          ],
          "evidence": [
            [
              "(1-sinx)/cosx"
            ],
            [
              "cosx/sinx"
            ],
            [
              "分母趋于1"
            ]
          ],
          "prompt": "两个分式有相同分母。先通分，让未定式的结构显示出来。",
          "guidance": {
            "start": "两个分式有相同分母。先通分，让未定式的结构显示出来。",
            "method": "两个分式有相同分母。先通分，让未定式的结构显示出来。",
            "why": "相减的两个无穷大不能分别求极限。合并以后才适用商的法则。",
            "next": [
              "附近分母导数 $-\\sin x$ 非零，写出分子和分母的导数。",
              "新商分母的极限不为零，可以直接代入。",
              "左右两侧给出的结果一致，写出双侧极限。"
            ],
            "check": "相减的两个无穷大不能分别求极限。合并以后才适用商的法则。\n两个分式有相同分母。先通分，让未定式的结构显示出来。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "G1-C3-A-M05",
      "title": "(x→π/2) (frac1(cos x)-(sin x)/(cos x) )"
    },
    {
      "id": "LECT-5828",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5828–5846",
          "originalId": "LECT-5828"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to0^+}x^x$。",
      "normalizedExpression": "\\lim_{x\\to0^+}x^x",
      "direction": "\\(x\\to0^+\\)",
      "tags": [
        "左右极限",
        "洛必达法则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$1$",
      "answerValue": "1",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "右趋保证底数正，先求 $x\\ln x$ 的极限。"
          ],
          "steps": [
            "对 $x>0$，写成 $x^x=e^{x\\ln x}$。",
            "先求指数，$x\\ln x=\\ln x/x^{-1}$ 的导数比为 $-x$，趋于 0。",
            "指数函数连续，所以 $e^{x\\ln x}\\to e^0=1$。"
          ],
          "evidence": [
            [
              "e^(xlnx)",
              "取对数得到xlnx"
            ],
            [
              "lnx/x^-1",
              "导数比为-x"
            ],
            [
              "e^0=1"
            ]
          ],
          "prompt": "底数为正时先取对数。把问题转成指数 $x\\ln x$ 的极限。",
          "guidance": {
            "start": "底数为正时先取对数。把问题转成指数 $x\\ln x$ 的极限。",
            "method": "底数为正时先取对数。把问题转成指数 $x\\ln x$ 的极限。",
            "why": "幂型未定式要先处理指数，并在最后从对数回到原式。",
            "next": [
              "指数是零乘无穷，先改写成商，再分别求导。",
              "现在指数的极限已知，还需要经过指数函数还原。",
              "写出原幂式的极限。"
            ],
            "check": "幂型未定式要先处理指数，并在最后从对数回到原式。\n底数为正时先取对数。把问题转成指数 $x\\ln x$ 的极限。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-5848",
      "title": "(x→0^+)x^x"
    },
    {
      "id": "LECT-5848",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5848–5854",
          "originalId": "LECT-5848"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to+\\infty}x^{1/x}$。",
      "normalizedExpression": "\\lim_{x\\to+\\infty}x^{1/x}",
      "direction": "\\(x\\to+\\infty\\)",
      "tags": [
        "无穷远极限",
        "洛必达法则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$1$",
      "answerValue": "1",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "在充分大的正半轴取实对数。"
          ],
          "steps": [
            "写成 $x^{1/x}=e^{\\ln x/x}$。",
            "对 $\\ln x/x$ 使用洛必达，导数比 $1/x\\to0$。",
            "由指数函数连续，原式趋于 $e^0=1$。"
          ],
          "evidence": [
            [
              "e^(lnx/x)",
              "取对数得到lnx/x"
            ],
            [
              "导数比1/x",
              "导数比为1/x"
            ],
            [
              "e^0=1"
            ]
          ],
          "prompt": "先取对数，研究 $\\ln x/x$。不要直接把无穷大与零代进幂式。",
          "guidance": {
            "start": "先取对数，研究 $\\ln x/x$。不要直接把无穷大与零代进幂式。",
            "method": "先取对数，研究 $\\ln x/x$。不要直接把无穷大与零代进幂式。",
            "why": "无穷大底数的零次幂仍是未定式，指数内部的极限决定原式。",
            "next": [
              "对数后的商是无穷比无穷，分别求导。",
              "导数比的极限给出对数的极限，还需要还原原式。",
              "写出还原后的极限。"
            ],
            "check": "无穷大底数的零次幂仍是未定式，指数内部的极限决定原式。\n先取对数，研究 $\\ln x/x$。不要直接把无穷大与零代进幂式。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-5828",
      "title": "(x→+∞)x^(1/x)"
    },
    {
      "id": "LECT-5854",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5854",
          "originalId": "LECT-5854"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to0}(1+x)^{1/x}$。",
      "normalizedExpression": "\\lim_{x\\to0}(1+x)^{1/x}",
      "direction": "\\(x\\to0\\)",
      "tags": [
        "重要极限",
        "洛必达法则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$e$",
      "answerValue": "e",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "本节已建立对数求导公式，底数在 0 的小邻域内正。"
          ],
          "steps": [
            "在 $1+x>0$ 时，原式等于 $e^{\\ln(1+x)/x}$。",
            "对指数的 $0/0$ 商求导，得 $1/(1+x)\\to1$。",
            "还原指数，原式趋于 $e^1=e$。"
          ],
          "evidence": [
            [
              "ln(1+x)/x"
            ],
            [
              "1/(1+x)趋于1"
            ],
            [
              "e^1=e"
            ]
          ],
          "prompt": "用对数方法重新计算这个已知极限。先写出指数中的商。",
          "guidance": {
            "start": "用对数方法重新计算这个已知极限。先写出指数中的商。",
            "method": "用对数方法重新计算这个已知极限。先写出指数中的商。",
            "why": "需要先保证底数为正，还原时以指数函数的连续性为依据。",
            "next": [
              "先对指数里的商使用洛必达。",
              "你求到的是对数的极限。原幂式还需要经过哪一步？",
              "写出还原后的常数。"
            ],
            "check": "需要先保证底数为正，还原时以指数函数的连续性为依据。\n用对数方法重新计算这个已知极限。先写出指数中的商。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-5828",
      "title": "(x→0)(1+x)^(1/x)"
    },
    {
      "id": "LECT-5888",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5888–5904",
          "originalId": "LECT-5888"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to0}\\frac{x^2\\sin(1/x)}{\\sin x}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{x^2\\sin(1/x)}{\\sin x}",
      "direction": "\\(x\\to0\\)",
      "tags": [
        "夹逼准则",
        "重要极限",
        "洛必达法则",
        "有界与无穷小"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$0$",
      "answerValue": "0",
      "solutions": [
        {
          "topic": "bounded",
          "name": "有界与无穷小",
          "stage": 1,
          "conditions": [
            "在题目给定的定义域与趋近方向内，检查所用公式的条件。"
          ],
          "steps": [
            "分解为 $(x/\\sin x)\\,x\\sin(1/x)$。",
            "$x/\\sin x\\to1$，而 $|x\\sin(1/x)|\\le|x|\\to0$。",
            "两个因子的乘积极限为 $1\\cdot0=0$。"
          ],
          "evidence": [
            [
              "(x/sinx)*xsin(1/x)"
            ],
            [
              "x/sinx趋于1",
              "乘积绝对值小于等于|x|"
            ],
            [
              "1*0=0"
            ]
          ],
          "prompt": "分母的正弦可与一个 $x$ 配成重要极限，剩下的振荡因子怎样控制？",
          "guidance": {
            "start": "分母的正弦可与一个 $x$ 配成重要极限，剩下的振荡因子怎样控制？",
            "method": "分母的正弦可与一个 $x$ 配成重要极限，剩下的振荡因子怎样控制？",
            "why": "导数之比会振荡，回到原式用有界因子与无穷小相乘来处理。",
            "next": [
              "一个因子用重要极限，另一个用绝对值估计。",
              "两个因子都有极限，可以相乘。",
              "写出乘积的极限。"
            ],
            "check": "导数之比会振荡，回到原式用有界因子与无穷小相乘来处理。\n分母的正弦可与一个 $x$ 配成重要极限，剩下的振荡因子怎样控制？"
          }
        }
      ],
      "topics": [
        "bounded"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "单个因子的振荡不足以决定整个乘积极限。",
          "signals": [
            "振荡所以乘积没有极限"
          ],
          "hint1": "单个因子的振荡不足以决定整个乘积极限。",
          "hint2": "估计整个式子的绝对值，看看是否被一个趋于0的量控制。"
        }
      ],
      "role": "practice",
      "variantId": "BND-01",
      "title": "(x→0)(x^2sin(1/x))/(sin x)"
    },
    {
      "id": "LECT-5906",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L5906–5908",
          "originalId": "LECT-5906"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to+\\infty}\\frac{x+\\sin x}{x+\\sin x}$。",
      "normalizedExpression": "\\lim_{x\\to+\\infty}\\frac{x+\\sin x}{x+\\sin x}",
      "direction": "\\(x\\to+\\infty\\)",
      "tags": [
        "洛必达法则",
        "无穷远极限",
        "恒等变形"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$1$",
      "answerValue": "1",
      "solutions": [
        {
          "topic": "algebra",
          "name": "恒等变形",
          "stage": 1,
          "conditions": [
            "只需充分大的正自变量使分母非零。"
          ],
          "steps": [
            "充分大的 $x$ 满足 $x+\\sin x\\ge x-1>0$。",
            "分子与分母相同，原商恒等于 $1$，极限也是 $1$。"
          ],
          "evidence": [
            [
              "x+sinx>=x-1",
              "分母充分大时为正"
            ],
            [
              "原商恒等于1",
              "相同的整体约去"
            ]
          ],
          "prompt": "先检查充分大的自变量下分母是否为零。分子和分母有什么关系？",
          "guidance": {
            "start": "先检查充分大的自变量下分母是否为零。分子和分母有什么关系？",
            "method": "先检查充分大的自变量下分母是否为零。分子和分母有什么关系？",
            "why": "分母导数会反复为零，但原商可以直接约分，法则的条件不足不决定原极限。",
            "next": [
              "充分大时原商有定义，把相同的整体约去。",
              "写出这个常数函数的极限。"
            ],
            "check": "分母导数会反复为零，但原商可以直接约分，法则的条件不足不决定原极限。\n先检查充分大的自变量下分母是否为零。分子和分母有什么关系？"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-01",
      "title": "(x→+∞)(x+sin x)/(x+sin x)"
    },
    {
      "id": "LECT-6264",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L6264–6273",
          "originalId": "LECT-6264"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to0}\\frac{\\cos x-1+(x/2)\\sin x}{[\\ln(1+x)]^4}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{\\cos x-1+(x/2)\\sin x}{[\\ln(1+x)]^4}",
      "direction": "\\(x\\to0\\)",
      "tags": [
        "泰勒公式"
      ],
      "difficulty": "综合",
      "kind": "计算",
      "chapter": "泰勒公式",
      "conclusion": "$-1/24$",
      "answerValue": "-1/24",
      "solutions": [
        {
          "topic": "taylor",
          "name": "泰勒公式",
          "stage": 3,
          "conditions": [
            "在 0 的邻域展开，余项相对于 $x^4$ 为小 o。"
          ],
          "steps": [
            "$[\\ln(1+x)]^4\\sim x^4$。",
            "$\\cos x=1-x^2/2+x^4/24+o(x^4)$，$(x/2)\\sin x=x^2/2-x^4/12+o(x^4)$。",
            "二次项抵消，分子剩 $-x^4/24+o(x^4)$，除以 $x^4$ 后趋于 $-1/24$。"
          ],
          "evidence": [
            [
              "[ln(1+x)]^4~x^4"
            ],
            [
              "cosx=1-x^2/2+x^4/24+o(x^4)"
            ],
            [
              "-x^4/24+o(x^4)"
            ]
          ],
          "prompt": "分母等价于几次幂？分子的二次项会抵消，要多保留哪一阶？",
          "guidance": {
            "start": "分母等价于几次幂？分子的二次项会抵消，要多保留哪一阶？",
            "method": "分母等价于几次幂？分子的二次项会抵消，要多保留哪一阶？",
            "why": "余弦要到四阶，正弦乘着一个 $x$，只需展开到三阶。分母可整体等价替换。",
            "next": [
              "分母已经有整体等价式。分别展开分子的两个函数，保留能贡献四次项的部分。",
              "将二次项消去，再合并两个四次系数。",
              "余项除以 $x^4$ 趋于零，写出所剩系数。"
            ],
            "check": "余弦要到四阶，正弦乘着一个 $x$，只需展开到三阶。分母可整体等价替换。\n分母等价于几次幂？分子的二次项会抵消，要多保留哪一阶？"
          }
        }
      ],
      "topics": [
        "taylor"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "小o表示趋近时误差的阶，余项通常还有值。",
          "signals": [
            "小o余项恒等于0"
          ],
          "hint1": "小o表示趋近时误差的阶，余项通常还有值。",
          "hint2": "把余项除以题目的分母，只有确认这部分趋于0才可以省略它对极限的贡献。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-6275",
      "title": "(x→0)(cos x-1+(x/2)sin x)/([ln(1+x)]^4)"
    },
    {
      "id": "LECT-6275",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/01_讲义与教材/讲义/(20261130)高等数学_1_2_课程讲义__新模板_.zip",
          "locator": "main.tex L6275–6283",
          "originalId": "LECT-6275"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to0}\\frac{e^{\\sin x}-e^x}{x^3}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{e^{\\sin x}-e^x}{x^3}",
      "direction": "\\(x\\to0\\)",
      "tags": [
        "泰勒公式"
      ],
      "difficulty": "综合",
      "kind": "计算",
      "chapter": "泰勒公式",
      "conclusion": "$-1/6$",
      "answerValue": "-1/6",
      "solutions": [
        {
          "topic": "taylor",
          "name": "泰勒公式",
          "stage": 3,
          "conditions": [
            "使用三阶正弦展开和 $e^u-1\\sim u$，且 $e^x\\to1$。"
          ],
          "steps": [
            "先写 $e^{\\sin x}-e^x=e^x(e^{\\sin x-x}-1)$。",
            "$\\sin x-x=-x^3/6+o(x^3)$，令 $u=\\sin x-x$，有 $e^u-1\\sim u$。",
            "因此分子为 $-x^3/6+o(x^3)$，除以 $x^3$ 后趋于 $-1/6$。"
          ],
          "evidence": [
            [
              "e^x(e^(sinx-x)-1)"
            ],
            [
              "sinx-x=-x^3/6+o(x^3)"
            ],
            [
              "-x^3/6+o(x^3)"
            ]
          ],
          "prompt": "先提取 $e^x$，把两个指数函数的差写成一个指数差。",
          "guidance": {
            "start": "先提取 $e^x$，把两个指数函数的差写成一个指数差。",
            "method": "先提取 $e^x$，把两个指数函数的差写成一个指数差。",
            "why": "直接把正弦换成 $x$ 会丢掉三次信息。先展开正弦与 $x$ 的差，再整体处理指数差。",
            "next": [
              "指数差里面的 $\\sin x-x$ 要保留到三次项。",
              "指数差整体等价于它的内层，再处理 $e^x$ 的极限。",
              "写出三次项系数作为极限。"
            ],
            "check": "直接把正弦换成 $x$ 会丢掉三次信息。先展开正弦与 $x$ 的差，再整体处理指数差。\n先提取 $e^x$，把两个指数函数的差写成一个指数差。"
          }
        }
      ],
      "topics": [
        "taylor"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "小o表示趋近时误差的阶，余项通常还有值。",
          "signals": [
            "小o余项恒等于0"
          ],
          "hint1": "小o表示趋近时误差的阶，余项通常还有值。",
          "hint2": "把余项除以题目的分母，只有确认这部分趋于0才可以省略它对极限的贡献。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-6264",
      "title": "(x→0)frac(e^(sin x)-e^x)(x^3)"
    },
    {
      "id": "G1-C3-A-M05",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/03_习题/08_微分中值定理与洛必达法则/微分中值定理与洛必达法则习题.tex",
          "locator": "G1-C3-A-M05，第 230–254 行",
          "originalId": "G1-C3-A-M05"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to0}\\left(\\frac1{\\sin2x}-\\frac1{2x}\\right)$。",
      "normalizedExpression": "\\lim_{x\\to0}\\left(\\frac1{\\sin2x}-\\frac1{2x}\\right)",
      "direction": "$x\\to0$",
      "tags": [
        "洛必达法则",
        "无穷大之差",
        "通分"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$0$",
      "answerValue": "0",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "通分后是 $0/0$，分母导数在充分小去心邻域非零。"
          ],
          "steps": [
            "通分为 $(2x-\\sin2x)/(2x\\sin2x)$。",
            "分别求导后，商为 $(2-2\\cos2x)/(2\\sin2x+4x\\cos2x)$。",
            "由 $1-\\cos2x\\sim2x^2$，分子等价于 $4x^2$，分母等价于 $8x$，极限为 0。"
          ],
          "evidence": [
            [
              "(2x-sin2x)/(2xsin2x)"
            ],
            [
              "(2-2cos2x)/(2sin2x+4xcos2x)"
            ],
            [
              "分子等价于4x^2",
              "分母等价于8x"
            ]
          ],
          "prompt": "先通分，将两个发散的分式合成一个商，再判断类型。",
          "guidance": {
            "start": "先通分，将两个发散的分式合成一个商，再判断类型。",
            "method": "先通分，将两个发散的分式合成一个商，再判断类型。",
            "why": "分母的导数在充分小去心邻域中与 $8x$ 同号且非零。求导后可配合等价无穷小收尾。",
            "next": [
              "用乘积求导法则写分母的导数。",
              "分别判断新分子、新分母的阶数，避免继续做复杂求导。",
              "高阶无穷小除以低阶无穷小，写出极限。"
            ],
            "check": "分母的导数在充分小去心邻域中与 $8x$ 同号且非零。求导后可配合等价无穷小收尾。\n先通分，将两个发散的分式合成一个商，再判断类型。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-5813",
      "title": "(x→0) (frac1(sin2x)-frac1(2x) )"
    },
    {
      "id": "G1-C3-A-M07",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/03_习题/08_微分中值定理与洛必达法则/微分中值定理与洛必达法则习题.tex",
          "locator": "G1-C3-A-M07，第 279–296 行",
          "originalId": "G1-C3-A-M07"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to+\\infty}\\frac{3x+\\sin2x}{x}$。",
      "normalizedExpression": "\\lim_{x\\to+\\infty}\\frac{3x+\\sin2x}{x}",
      "direction": "$x\\to+\\infty$",
      "tags": [
        "洛必达法则",
        "适用条件",
        "有界量乘无穷小",
        "导数比振荡",
        "有界与无穷小"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$3$",
      "answerValue": "3",
      "solutions": [
        {
          "topic": "bounded",
          "name": "有界与无穷小",
          "stage": 1,
          "conditions": [
            "在题目给定的定义域与趋近方向内，检查所用公式的条件。"
          ],
          "steps": [
            "拆成 $3+\\sin2x/x$。",
            "有 $|\\sin2x/x|\\le1/x\\to0$。",
            "所以原式的极限是 $3$。"
          ],
          "evidence": [
            [
              "3+sin2x/x"
            ],
            [
              "1/x趋于0",
              "正弦有界"
            ],
            [
              "振荡项趋于0"
            ]
          ],
          "prompt": "先把分子里的两项分别除以 $x$，其中振荡项的绝对值能被什么控制？",
          "guidance": {
            "start": "先把分子里的两项分别除以 $x$，其中振荡项的绝对值能被什么控制？",
            "method": "先把分子里的两项分别除以 $x$，其中振荡项的绝对值能被什么控制？",
            "why": "导数比没有极限也不妨碍原商有极限。这个原商拆开后可以直接估计。",
            "next": [
              "对振荡项取绝对值，用正弦有界控制它。",
              "振荡项趋于 0，原商还剩哪个常数？",
              "写出原商的极限。"
            ],
            "check": "导数比没有极限也不妨碍原商有极限。这个原商拆开后可以直接估计。\n先把分子里的两项分别除以 $x$，其中振荡项的绝对值能被什么控制？"
          }
        }
      ],
      "topics": [
        "bounded"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "单个因子的振荡不足以决定整个乘积极限。",
          "signals": [
            "振荡所以乘积没有极限"
          ],
          "hint1": "单个因子的振荡不足以决定整个乘积极限。",
          "hint2": "估计整个式子的绝对值，看看是否被一个趋于0的量控制。"
        }
      ],
      "role": "practice",
      "variantId": "BND-02",
      "title": "(x→+∞)(3x+sin2x)/(x)"
    },
    {
      "id": "G1-C3-A-M08",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/03_习题/08_微分中值定理与洛必达法则/微分中值定理与洛必达法则习题.tex",
          "locator": "G1-C3-A-M08，第 299–321 行",
          "originalId": "G1-C3-A-M08"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to0}(1+2x)^{\\sin3x/x^2}$。",
      "normalizedExpression": "\\lim_{x\\to0}(1+2x)^{\\sin3x/x^2}",
      "direction": "$x\\to0$",
      "tags": [
        "洛必达法则",
        "第二个重要极限",
        "取对数"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$e^6$",
      "answerValue": "e^6",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "在 0 的小邻域 $1+2x>0$，对数商满足洛必达条件。"
          ],
          "steps": [
            "原式写为 $\\exp[(\\sin3x/x)(\\ln(1+2x)/x)]$。",
            "$\\sin3x/x\\to3$，对对数商用洛必达得 $\\ln(1+2x)/x\\to2$。",
            "指数趋于 $6$，原式趋于 $e^6$。"
          ],
          "evidence": [
            [
              "ln(1+2x)/x",
              "取对数后拆成两个因子"
            ],
            [
              "ln(1+2x)/x趋于2"
            ],
            [
              "指数趋于6"
            ]
          ],
          "prompt": "取对数后会得到乘积，试把它分成两个分母都是 $x$ 的因子。",
          "guidance": {
            "start": "取对数后会得到乘积，试把它分成两个分母都是 $x$ 的因子。",
            "method": "取对数后会得到乘积，试把它分成两个分母都是 $x$ 的因子。",
            "why": "先确认正底数，把指数乘对数的整体拆成重要极限与对数极限，最后还原。",
            "next": [
              "正弦比值已有重要极限，对数比值使用洛必达。",
              "两个因子的极限相乘，还要通过指数函数。",
              "写出还原后的指数常数。"
            ],
            "check": "先确认正底数，把指数乘对数的整体拆成重要极限与对数极限，最后还原。\n取对数后会得到乘积，试把它分成两个分母都是 $x$ 的因子。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-5854",
      "title": "(x→0)(1+2x)^(sin3x/x^2)"
    },
    {
      "id": "G1-C3-A-J04",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/03_习题/08_微分中值定理与洛必达法则/微分中值定理与洛必达法则习题.tex",
          "locator": "G1-C3-A-J04，第 356–367 行",
          "originalId": "G1-C3-A-J04"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to0}\\frac{e^{x^2}-1}{x^2}$。",
      "normalizedExpression": "\\lim_{x\\to0}\\frac{e^{x^2}-1}{x^2}",
      "direction": "$x\\to0$",
      "tags": [
        "洛必达法则",
        "去心邻域",
        "适用条件"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$1$",
      "answerValue": "1",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "避开 0 的小邻域内可导，分母导数非零。"
          ],
          "steps": [
            "原式是 $0/0$，分母导数 $2x$ 在去心邻域内非零。",
            "导数比为 $2xe^{x^2}/(2x)=e^{x^2}$。",
            "$e^{x^2}\\to e^0=1$。"
          ],
          "evidence": [
            [
              "去心邻域内2x非零"
            ],
            [
              "2xe^(x^2)/(2x)=e^(x^2)"
            ],
            [
              "e^(x^2)趋于1"
            ]
          ],
          "prompt": "分母在趋近点的导数虽然为零，附近的导数怎样？先检查去心邻域。",
          "guidance": {
            "start": "分母在趋近点的导数虽然为零，附近的导数怎样？先检查去心邻域。",
            "method": "分母在趋近点的导数虽然为零，附近的导数怎样？先检查去心邻域。",
            "why": "法则检查的是去心邻域。指数复合函数求导需要乘内层导数。",
            "next": [
              "把分子导数写全，内层 $x^2$ 的导数是什么？",
              "约去相同的 $2x$ 后，可直接代入。",
              "写出所得极限。"
            ],
            "check": "法则检查的是去心邻域。指数复合函数求导需要乘内层导数。\n分母在趋近点的导数虽然为零，附近的导数怎样？先检查去心邻域。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "P82",
      "title": "(x→0)frac(e^(x^2)-1)(x^2)"
    },
    {
      "id": "G1-C3-A-J05",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/03_习题/08_微分中值定理与洛必达法则/微分中值定理与洛必达法则习题.tex",
          "locator": "G1-C3-A-J05，第 370–383 行",
          "originalId": "G1-C3-A-J05"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to+\\infty}\\frac{(\\ln x)^2}{x}$。",
      "normalizedExpression": "\\lim_{x\\to+\\infty}\\frac{(\\ln x)^2}{x}",
      "direction": "$x\\to+\\infty$",
      "tags": [
        "洛必达法则",
        "重复洛必达",
        "无穷比无穷"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "洛必达法则",
      "conclusion": "$0$",
      "answerValue": "0",
      "solutions": [
        {
          "topic": "lhopital",
          "name": "洛必达法则",
          "stage": 2,
          "conditions": [
            "充分大的正半轴可导，各次分母导数非零。"
          ],
          "steps": [
            "第一次洛必达得到 $2\\ln x/x$。",
            "新商仍为无穷比无穷，再次洛必达得到 $2/x$。",
            "$2/x\\to0$。"
          ],
          "evidence": [
            [
              "2lnx/x"
            ],
            [
              "2/x",
              "再求导得2/x"
            ],
            [
              "2/x趋于0"
            ]
          ],
          "prompt": "对数的平方是复合函数。先写它的导数，再判断新商能否继续求导。",
          "guidance": {
            "start": "对数的平方是复合函数。先写它的导数，再判断新商能否继续求导。",
            "method": "对数的平方是复合函数。先写它的导数，再判断新商能否继续求导。",
            "why": "第一次求导后仍有对数，第二次前要重查未定式，最后直接求极限。",
            "next": [
              "新商还满足哪种未定式？检查后再分别求导。",
              "这时分子常数、分母增长，停止求导即可。",
              "写出原极限。"
            ],
            "check": "第一次求导后仍有对数，第二次前要重查未定式，最后直接求极限。\n对数的平方是复合函数。先写它的导数，再判断新商能否继续求导。"
          }
        }
      ],
      "topics": [
        "lhopital"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "先检查原商是否为法则允许的未定式。",
          "signals": [
            "任何分式都能用洛必达"
          ],
          "hint1": "先检查原商是否为法则允许的未定式。",
          "hint2": "还要检查可导性、分母导数和导数之比，每次使用都重新检查。"
        }
      ],
      "role": "practice",
      "variantId": "LECT-5755",
      "title": "(x→+∞)((ln x)^2)/(x)"
    },
    {
      "id": "P20",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/02_重点难点/高等数学I_重点难点与概念问题.md",
          "locator": "P20 L1251–1260",
          "originalId": "P20"
        }
      ],
      "statement": "求极限 $\\lim_{n\\to\\infty}\\frac{4n^2-n+1}{2n^2+3n}$。",
      "normalizedExpression": "\\lim_{n\\to\\infty}\\frac{4n^2-n+1}{2n^2+3n}",
      "direction": "\\(n\\to\\infty\\)",
      "tags": [
        "无穷远极限",
        "无穷远主项"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "数列极限",
      "conclusion": "$2$",
      "answerValue": "2",
      "solutions": [
        {
          "topic": "degree",
          "name": "无穷远主项",
          "stage": 1,
          "conditions": [
            "在题目给定的定义域与趋近方向内，检查所用公式的条件。"
          ],
          "steps": [
            "分子分母同除 $n^2$，得 $(4-1/n+1/n^2)/(2+3/n)$。",
            "负幂项趋于零，原商趋于 $4/2=2$。"
          ],
          "evidence": [
            [
              "(4-1/n+1/n^2)/(2+3/n)"
            ],
            [
              "4/2=2"
            ]
          ],
          "prompt": "先判断最高次数，再把分子和分母的每一项都除以同一幂。",
          "guidance": {
            "start": "先判断最高次数，再把分子和分母的每一项都除以同一幂。",
            "method": "先判断最高次数，再把分子和分母的每一项都除以同一幂。",
            "why": "数列中的自变量为正整数，主项系数之比由同除后非零分母保证。",
            "next": [
              "把所有 $1/n$ 项的极限分别写出。",
              "剩余常数相除，写出原极限。"
            ],
            "check": "数列中的自变量为正整数，主项系数之比由同除后非零分母保证。\n先判断最高次数，再把分子和分母的每一项都除以同一幂。"
          }
        }
      ],
      "topics": [
        "degree"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "signals": [
            "无穷除以无穷等于1"
          ],
          "hint1": "无穷比无穷是未定式。先比较分子和分母的最高次数。",
          "hint2": "将分子分母同时除以同一最高次幂，并检查方向和系数。"
        }
      ],
      "role": "practice",
      "variantId": "DEG-07",
      "title": "(n→∞)(4n^2-n+1)/(2n^2+3n)"
    },
    {
      "id": "P21",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/02_重点难点/高等数学I_重点难点与概念问题.md",
          "locator": "P21 L1260–1270",
          "originalId": "P21"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to1}\\frac{x^2+2x-3}{x-1}$。",
      "normalizedExpression": "\\lim_{x\\to1}\\frac{x^2+2x-3}{x-1}",
      "direction": "\\(x\\to1\\)",
      "tags": [
        "函数极限",
        "恒等变形"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$4$",
      "answerValue": "4",
      "solutions": [
        {
          "topic": "algebra",
          "name": "恒等变形",
          "stage": 1,
          "conditions": [
            "在题目给定的定义域与趋近方向内，检查所用公式的条件。"
          ],
          "steps": [
            "$x^2+2x-3=(x-1)(x+3)$。",
            "在 $x\\ne1$ 时约去 $x-1$，剩下 $x+3\\to4$。"
          ],
          "evidence": [
            [
              "(x-1)(x+3)"
            ],
            [
              "约去x-1"
            ]
          ],
          "prompt": "分子在 1 处为零，试把它分成含 $x-1$ 的乘积。",
          "guidance": {
            "start": "分子在 1 处为零，试把它分成含 $x-1$ 的乘积。",
            "method": "分子在 1 处为零，试把它分成含 $x-1$ 的乘积。",
            "why": "极限只需去心邻域的函数值，约分后再代入有意义。",
            "next": [
              "找出共同因子，说明为什么在附近可以约去。",
              "代入剩下的一次式求极限。"
            ],
            "check": "极限只需去心邻域的函数值，约分后再代入有意义。\n分子在 1 处为零，试把它分成含 $x-1$ 的乘积。"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-02",
      "title": "(x→1)(x^2+2x-3)/(x-1)"
    },
    {
      "id": "P22",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/02_重点难点/高等数学I_重点难点与概念问题.md",
          "locator": "P22 L1270–1279",
          "originalId": "P22"
        }
      ],
      "statement": "求极限 $\\lim_{x\\to2}\\frac{x^2-4}{x^2-5x+6}$。",
      "normalizedExpression": "\\lim_{x\\to2}\\frac{x^2-4}{x^2-5x+6}",
      "direction": "\\(x\\to2\\)",
      "tags": [
        "函数极限",
        "恒等变形"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$-4$",
      "answerValue": "-4",
      "solutions": [
        {
          "topic": "algebra",
          "name": "恒等变形",
          "stage": 1,
          "conditions": [
            "在题目给定的定义域与趋近方向内，检查所用公式的条件。"
          ],
          "steps": [
            "$x^2-4=(x-2)(x+2)$，$x^2-5x+6=(x-2)(x-3)$。",
            "约去 $x-2$ 后得 $(x+2)/(x-3)$，代入 $x=2$ 得 $-4$。"
          ],
          "evidence": [
            [
              "(x-2)(x+2)",
              "(x-2)(x-3)"
            ],
            [
              "(x+2)/(x-3)"
            ]
          ],
          "prompt": "分子用平方差，分母拆成两个一次因子。共同因子是哪一个？",
          "guidance": {
            "start": "分子用平方差，分母拆成两个一次因子。共同因子是哪一个？",
            "method": "分子用平方差，分母拆成两个一次因子。共同因子是哪一个？",
            "why": "约分后分母趋于负数，别漏掉符号。",
            "next": [
              "约去共同因子，再检查剩余分母的值。",
              "分别计算剩余分子与分母的值并相除。"
            ],
            "check": "约分后分母趋于负数，别漏掉符号。\n分子用平方差，分母拆成两个一次因子。共同因子是哪一个？"
          }
        }
      ],
      "topics": [
        "algebra"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "零比零还不能确定结果，先做恒等变形。",
          "signals": [
            "0/0等于0"
          ],
          "hint1": "零比零还不能确定结果，先做恒等变形。",
          "hint2": "在去心邻域内因式分解或通分，约掉导致未定式的因子后才能继续。"
        }
      ],
      "role": "practice",
      "variantId": "ALG-04",
      "title": "(x→2)(x^2-4)/(x^2-5x+6)"
    },
    {
      "id": "P35",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/02_重点难点/高等数学I_重点难点与概念问题.md",
          "locator": "P35 L1807–1817",
          "originalId": "P35"
        }
      ],
      "statement": "求极限 $\\lim_{n\\to\\infty}n\\sum_{k=1}^n\\frac1{n^2+k\\pi}$。",
      "normalizedExpression": "\\lim_{n\\to\\infty}n\\sum_{k=1}^n\\frac1{n^2+k\\pi}",
      "direction": "\\(n\\to\\infty\\)",
      "tags": [
        "无穷远极限",
        "夹逼准则"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$1$",
      "answerValue": "1",
      "solutions": [
        {
          "topic": "squeeze",
          "name": "夹逼准则",
          "stage": 1,
          "conditions": [
            "在题目给定的定义域与趋近方向内，检查所用公式的条件。"
          ],
          "steps": [
            "对 $1\\le k\\le n$，有 $1/(n^2+n\\pi)\\le1/(n^2+k\\pi)\\le1/n^2$。",
            "求和再乘 $n$，有 $n^2/(n^2+n\\pi)\\le n\\sum_{k=1}^n1/(n^2+k\\pi)\\le1$。",
            "下界等于 $1/(1+\\pi/n)\\to1$，夹逼得极限为 1。"
          ],
          "evidence": [
            [
              "1/(n^2+npi)"
            ],
            [
              "n^2/(n^2+npi)"
            ],
            [
              "1/(1+pi/n)趋于1"
            ]
          ],
          "prompt": "总式有一个求和号外的 $n$。先控制每项，再数清总项数。",
          "guidance": {
            "start": "总式有一个求和号外的 $n$。先控制每项，再数清总项数。",
            "method": "总式有一个求和号外的 $n$。先控制每项，再数清总项数。",
            "why": "逐项界求和要乘 $n$，原式外面还有一个 $n$，不能漏乘。",
            "next": [
              "每项有了统一界，求和并再乘外面的 $n$。",
              "下界分子分母同除 $n^2$，与上界的极限相同吗？",
              "写出夹逼所得极限。"
            ],
            "check": "逐项界求和要乘 $n$，原式外面还有一个 $n$，不能漏乘。\n总式有一个求和号外的 $n$。先控制每项，再数清总项数。"
          }
        }
      ],
      "topics": [
        "squeeze"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "仅有一个收敛上界还不够。还需要下界。",
          "signals": [
            "只要上界收敛原式就收敛"
          ],
          "hint1": "仅有一个收敛上界还不够。还需要下界。",
          "hint2": "建立上下界，并确认它们趋于同一个数。"
        }
      ],
      "role": "practice",
      "variantId": "SQC-01",
      "title": "(n→∞)nsum_(k=1)^nfrac1(n^2+kπ)"
    },
    {
      "id": "P45",
      "sources": [
        {
          "file": "project14-2026-2027教材工程/高等数学1/02_重点难点/高等数学I_重点难点与概念问题.md",
          "locator": "P45 L2064–2072",
          "originalId": "P45"
        }
      ],
      "statement": "求极限 $\\lim_{n\\to\\infty}n\\left(\\sqrt[3]{1+6/n}-1\\right)$。",
      "normalizedExpression": "\\lim_{n\\to\\infty}n\\left(\\sqrt[3]{1+6/n}-1\\right)",
      "direction": "\\(n\\to\\infty\\)",
      "tags": [
        "无穷远极限",
        "等价无穷小"
      ],
      "difficulty": "提高",
      "kind": "计算",
      "chapter": "极限运算与存在",
      "conclusion": "$2$",
      "answerValue": "2",
      "solutions": [
        {
          "topic": "equivalent",
          "name": "等价无穷小",
          "stage": 1,
          "conditions": [
            "在题目给定的定义域与趋近方向内，检查所用公式的条件。"
          ],
          "steps": [
            "令 $u=6/n\\to0$，有 $(1+u)^{1/3}-1\\sim u/3$。",
            "根式差等价于 $2/n$，乘 $n$ 后趋于 2。"
          ],
          "evidence": [
            [
              "(1+u)^(1/3)-1~u/3"
            ],
            [
              "根式差等价于2/n"
            ]
          ],
          "prompt": "把 $6/n$ 看成一个整体无穷小，根式差可以套哪个固定幂公式？",
          "guidance": {
            "start": "把 $6/n$ 看成一个整体无穷小，根式差可以套哪个固定幂公式？",
            "method": "把 $6/n$ 看成一个整体无穷小，根式差可以套哪个固定幂公式？",
            "why": "整体替换根式差时要保留幂指数的系数，然后再与外面的 $n$ 相乘。",
            "next": [
              "代回 $u=6/n$，写出根式差的等价式。",
              "乘回原来外面的 $n$，写出极限。"
            ],
            "check": "整体替换根式差时要保留幂指数的系数，然后再与外面的 $n$ 相乘。\n把 $6/n$ 看成一个整体无穷小，根式差可以套哪个固定幂公式？"
          }
        }
      ],
      "topics": [
        "equivalent"
      ],
      "misconceptions": [
        {
          "id": "condition",
          "label": "作差时主项可能抵消。",
          "signals": [
            "等价就可以随便相减"
          ],
          "hint1": "作差时主项可能抵消。",
          "hint2": "先把和差整体变形，或保留更高阶项，确认没有丢掉决定极限的信息。"
        }
      ],
      "role": "practice",
      "variantId": "EQU-07",
      "title": "(n→∞)n (sqrt[3](1+6/n)-1 )"
    }
  ]
};
if (typeof module === "object" && module.exports) module.exports = LIMIT_COACH_PACK;
else globalThis.LIMIT_COACH_PACK = LIMIT_COACH_PACK;
