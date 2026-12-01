(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./notation.js"), require("./guidance.js"));
  } else {
    root.LimitCoach = factory(root.LimitNotation, root.LimitGuidance);
  }
})(typeof globalThis === "object" ? globalThis : this, function (notation, guidance) {
  "use strict";

  const { normalize, parseNumber, numericAnswer, containsAffirmed } = notation;
  const methodWords = {
    substitute: ["直接代入", "连续性", "代入"],
    algebra: ["因式分解", "提公因式", "有理化", "通分", "展开", "约分", "求和公式"],
    degree: ["同除最高次", "最高次幂", "分子分母同除"],
    important: ["重要极限", "凑标准形式"],
    squeeze: ["夹逼", "上下界", "放缩"],
    bounded: ["有界", "夹逼", "振荡因子"],
    monotone: ["单调有界", "单调", "归纳法", "递推"],
    onesided: ["左右极限", "子列", "两条路径", "不存在"],
    equivalent: ["等价无穷小", "等价替换", "重要极限", "三角恒等"],
    lhopital: ["洛必达", "洛比达", "l'hopital", "lhopital", "分别求导", "上下求导"],
    taylor: ["泰勒", "麦克劳林", "taylor", "展开到", "展开式", "二阶展开", "三阶展开", "几阶"]
  };
  const extraExpressions = {
    "EQU-09": { equivalent: { 0: ["sinx(cosx-1)/cosx", "sinx(1-1/cosx)", "sinx-sinx/cosx"] } },
    P82: {
      lhopital: { 1: ["4/(1+4x)-4", "(-16x/(1+4x))/(2x)"] },
      taylor: { 0: ["ln(1+4x)=4x-8x^2+o(x^2)"] }
    },
    "LH-V01": {
      lhopital: { 1: ["2/(1+2x)-2", "(-4x/(1+2x))/(2x)"] },
      taylor: { 0: ["ln(1+2x)=2x-2x^2+o(x^2)"] }
    },
    P83: { lhopital: { 0: ["lnx/x^-2"] } },
    "LH-V03": { lhopital: { 0: ["lnx/x^-3"] } }
  };

  function resolveSettings(pack, mode, stage) {
    const topic = pack.topics.find(item => item.id === mode);
    return {
      mode: topic ? topic.id : "mixed",
      stage: topic ? topic.stage : Math.min(3, Math.max(1, Number(stage) || 1))
    };
  }

  function availableSolutions(question, settings) {
    return question.solutions.filter(solution =>
      solution.stage <= settings.stage &&
      (settings.mode === "mixed" || solution.topic === settings.mode)
    );
  }

  function availableQuestions(pack, settings, role = "practice") {
    return pack.questions.filter(question =>
      question.role === role && availableSolutions(question, settings).length > 0
    );
  }

  function fresh(questionId) {
    return { questionId, turns: 0, wrong: 0, support: 0, progress: {}, mistakeId: "", result: "" };
  }

  function findQuestion(pack, id) {
    return pack.questions.find(question => question.id === id);
  }

  function nextQuestion(pack, settings, state, seen = []) {
    const current = findQuestion(pack, state?.questionId);
    const misconception = current?.misconceptions.find(item => item.id === state.mistakeId);
    const variant = findQuestion(pack, misconception?.variantId || current?.variantId);
    if (variant && availableSolutions(variant, settings).length && !seen.includes(variant.id)) {
      return variant;
    }
    const pool = pack.questions.filter(question => availableSolutions(question, settings).length);
    return pool.find(question => question.id !== current?.id && !seen.includes(question.id))
      || pool.find(question => question.id !== current?.id)
      || pool[0];
  }

  function teaching(question, solution) {
    if (solution.guidance) return solution.guidance;
    const card = guidance[question.id];
    return (card && (card[solution.topic] || card.general)) || {};
  }

  function knownFormulas(step) {
    return [...step.matchAll(/\$([^$]+)\$/g)].map(([, expression]) => normalize(expression))
      .filter(expression => /[=~]/.test(expression) && !/^[a-z](?:to|=)[+-]?\d+[a-z]?$/.test(expression));
  }

  function formulaAgreement(text, term) {
    if (containsAffirmed(text, term)) return true;
    const substitution = term.match(/^(tan|sin|cos)(\d*x(?:\^\d+)?)~(-?\d*x(?:\^\d+)?)$/);
    if (!substitution) return false;
    const [, name, argument, value] = substitution;
    return [name + argument, name].some(left =>
      ["换成", "换为", "代成", "写成", "~"].some(word => containsAffirmed(text, left + word + value)) ||
      ["代换", "替换", "代替"].some(word => containsAffirmed(text, left + "可以用" + value + word) ||
        containsAffirmed(text, left + "用" + value + word))
    );
  }

  function matchesEvidence(question, text, solution, previousParts) {
    const cues = teaching(question, solution).cues || [];
    const extras = extraExpressions[question.id]?.[solution.topic] || {};
    const hits = [];
    const reasoning = [];
    const parts = { ...previousParts };
    let partial = "";
    let equalityUsed = false;
    for (const [index, step] of solution.steps.entries()) {
      const formulas = knownFormulas(step);
      const terms = [...(solution.evidence?.[index] || []), ...(cues[index] || []), ...(extras[index] || [])];
      const agreement = term => normalize(term).length > 1 && formulaAgreement(text, normalize(term));
      const recognizedTerms = terms.filter(agreement);
      const recognized = formulas.filter(agreement);
      if (recognized.length) parts[index] = [...new Set([...(parts[index] || []), ...recognized])];
      const fullFormula = recognized.length && formulas.every(formula => parts[index].includes(formula));
      if (recognizedTerms.length || fullFormula) {
        hits.push(index);
        if (fullFormula || recognizedTerms.some(term => !/0\/0|分子分母都趋|2x趋于0|指数.{0,2}固定|指数是|邻域内2x|指数m=/.test(term))) {
          reasoning.push(index);
        }
        continue;
      }
      if (recognized.length) partial = recognized[0].match(/^(tan|sin|cos|e\^)/)?.[1] || "factor";
      equalityUsed ||= formulas.some(formula => formula.includes("~") &&
        containsAffirmed(text, formula.replace("~", "=")));
    }
    return { hits, reasoning, partial, parts, equalityUsed };
  }

  function inferIntent(text) {
    const explanation = /为什么|为何|啥意思|什么意思|怎么知道|有何区别|理由是什么|能解释|为什么不行/.test(text);
    const stuck = /不会|没思路|没头绪|不知道怎么|没看懂|不懂|还是不明白|卡住|给.{0,4}提示|求提示|怎么做|怎么开始|怎么展开|怎么求导|从哪|下一步怎么|^提示[?。!]*$/.test(text);
    const solution = /直接告诉.{0,3}答案|给.{0,4}(完整|详细)解析|看解析|讲一下完整过程/.test(text);
    return { explanation, stuck, solution };
  }

  function selectedMethod(text, question) {
    const declared = question.solutions.map((solution, index) => ({ solution, index }));
    return declared.find(({ solution }) =>
      [solution.name, ...(methodWords[solution.topic] || [])].some(word => containsAffirmed(text, word)) ||
      (solution.topic === "taylor" && /(?:展开|泰勒).{0,5}(?:二|三|四|五)阶/.test(text))
    );
  }

  function currentRoute(question, settings, state) {
    const current = question.solutions[state.solutionIndex];
    if (current && current.stage <= settings.stage) return { solution: current, index: state.solutionIndex };
    const solution = availableSolutions(question, settings)[0];
    return { solution, index: question.solutions.indexOf(solution) };
  }

  function completedIndex(state, index) {
    return Math.max(-1, ...(state.progress[index] || []));
  }

  function nextPrompt(question, route, state) {
    if (!route.solution) return "先从题给的趋近方向出发，检查什么时候表达式有定义。";
    const card = teaching(question, route.solution);
    const missing = route.solution.requiredSteps?.find(index => !(state.progress[route.index] || []).includes(index));
    if (missing !== undefined) {
      return missing === 0 ? card.start || route.solution.prompt : card.next?.[missing - 1];
    }
    const last = completedIndex(state, route.index);
    if (last >= 0) {
      return card.next?.[last] || "用你已写出的式子继续化简，说明怎样得到极限值。";
    }
    if (state.structure) return card.structure || card.method || route.solution.prompt || route.solution.steps[0];
    return card.start || route.solution.prompt || route.solution.steps[0];
  }

  function identifiesStructure(text, question) {
    if (!guidance[question.id] && !question.solutions.some(solution => solution.guidance)) return false;
    if (["P83", "LH-V03"].includes(question.id)) {
      return /0(?:乘|-?\*)-?∞|零乘负?无穷|0.{0,5}乘.{0,4}无穷/.test(text);
    }
    return containsAffirmed(text, "0/0") ||
      /(?:分子分母|上下|上面下面|两项|两个|都).{0,10}(?:都|各|也是)?(?:to|变成|等于|是|=)0/.test(text) ||
      /分子(?:to|=|是)0.{0,6}分母(?:to|=|是)0/.test(text);
  }

  function enabledMistakes(question, settings) {
    return question.misconceptions.filter(item => !item.topic || settings.mode === "mixed" ||
      item.topic === settings.mode);
  }

  function findMistake(text, question, settings) {
    for (const mistake of enabledMistakes(question, settings)) {
      if (mistake.signals.some(signal => containsAffirmed(text, signal))) return mistake;
      if (mistake.id === "cancel" && /换成x|用x代[换替]|~x/.test(text) &&
        /(?:相减|分子|上面).{0,7}(?:得|为|是|=)0/.test(text) && !/不能|不可|错误/.test(text)) return mistake;
      if (mistake.id === "point" && /分母.{0,5}导数.{0,12}(?:等于|=|为|是)0/.test(text) &&
        /不能用?|不适用/.test(text) && !/不能因为|不能只看/.test(text)) return mistake;
    }
    return null;
  }

  function inspect(question, settings, state, input) {
    const text = normalize(input);
    const numeric = numericAnswer(input);
    const expected = parseNumber(normalize(question.answerValue));
    const mistake = findMistake(text, question, settings);
    const declared = selectedMethod(text, question);
    const matches = [];
    question.solutions.forEach((solution, index) => {
      const result = matchesEvidence(question, text, solution, state.partialFormulas?.[index]);
      if (result.hits.length || result.partial || result.equalityUsed) matches.push({ solution, index, ...result });
    });
    matches.sort((first, second) =>
      second.hits.length - first.hits.length ||
      Number(second.index === declared?.index) - Number(first.index === declared?.index)
    );
    return { text, mistake, matches, declared, numeric, expected, intent: inferIntent(text) };
  }

  function verifiedReview(review, question, settings, input) {
    const quote = normalize(review?.quote);
    if (quote.length < 2 || !normalize(input).includes(quote)) return null;
    if (review.status === "mistake") {
      const mistake = enabledMistakes(question, settings).find(item => item.id === review.misconceptionId);
      return mistake ? { mistake } : null;
    }
    if (!["progress", "solved", "alternative", "outside_stage"].includes(review.status)) return null;
    const index = review.solutionIndex;
    const solution = Number.isInteger(index) ? question.solutions[index] : null;
    if (!solution || !Number.isInteger(review.stepIndex) ||
      review.stepIndex < 0 || review.stepIndex >= solution.steps.length) return null;
    return {
      match: {
        solution, index, hits: [review.stepIndex], reasoning: review.stepIndex > 0 || review.status === "solved" ? [review.stepIndex] : []
      },
      solved: review.status === "solved"
    };
  }

  function canReveal(state) {
    return state.wrong + (state.support || 0) >= 2;
  }

  function coaching(question, route, state, lead = "", preference = "") {
    const next = { ...state, support: (state.support || 0) + 1 };
    const card = route.solution ? teaching(question, route.solution) : {};
    const last = completedIndex(state, route.index);
    let prompt = preference || nextPrompt(question, route, state);
    const focus = route.index + ":" + last + ":" + Number(Boolean(state.structure)) + ":" + prompt;
    const depth = focus === state.helpFocus ? state.helpDepth + 1 : 1;
    if (depth === 2 && route.solution) {
      const nextStep = last + 1;
      if (nextStep < route.solution.steps.length - 1) {
        prompt = "我先示范这一小步。\n" + route.solution.steps[nextStep] +
          "\n" + (card.next?.[nextStep] || "接下来继续化简，看看还剩哪些项。");
      } else {
        prompt = card.why || "这里已经到最后一步。用你写出的式子代入趋近点，或者打开解析核对。";
      }
    }
    if (depth >= 3) prompt = "这里可以打开解析，对照上一步再做一道变式。你也可以继续问其中哪一部分。";
    next.helpFocus = focus;
    next.helpDepth = depth;
    return { status: "hint", state: next, message: lead + prompt, canReveal: canReveal(next) };
  }

  function judge(question, settings, state, input, modelReview) {
    if (state.result) return { status: "complete", state, message: "本题已结束，可以开始下一题。" };

    const trial = inspect(question, settings, state, input);
    const review = trial.mistake ? null : verifiedReview(modelReview, question, settings, input);
    const next = { ...state, turns: state.turns + 1, progress: { ...state.progress } };
    const recognized = review?.match || trial.matches[0];
    const mentioned = recognized || trial.declared;
    let route = currentRoute(question, settings, state);
    if (mentioned?.solution.stage <= settings.stage) {
      next.solutionIndex = mentioned.index;
      route = mentioned;
    }
    const card = route.solution ? teaching(question, route.solution) : {};
    const structure = identifiesStructure(trial.text, question);
    const mistaken = trial.mistake || review?.mistake;

    if (trial.intent.explanation) {
      const indeterminate = /0\/0/.test(trial.text) && /结果|值|等于|=0|代入/.test(trial.text);
      const explanation = indeterminate
        ? "$0/0$ 只说明分子分母都趋于零。商的极限还取决于两者趋零的速度。\n" + nextPrompt(question, route, next)
        : card.why || mistaken?.hint1 || card.method;
      return coaching(question, route, next, "", explanation);
    }
    if (mistaken) {
      next.wrong += 1;
      next.mistakeId = mistaken.id;
      const message = next.wrong > 1 ? mistaken.hint2 : mistaken.hint1;
      return { status: "mistake", message, state: next, canReveal: canReveal(next) };
    }
    if (mentioned?.solution.stage > settings.stage) {
      return {
        status: "outside_stage", state: next,
        message: mentioned.solution.name + "会在后续章节用到。当前可以这样开始。\n" + nextPrompt(question, route, next)
      };
    }

    if (recognized?.parts) {
      next.partialFormulas = { ...state.partialFormulas, [recognized.index]: recognized.parts };
    }
    if (recognized?.equalityUsed && !recognized.hits.length) {
      return coaching(question, route, next, "这里可以写等价关系 $\\sim$。带变量的两个式子在附近通常不恒等。\n",
        card.method);
    }

    const inferred = trial.numeric.value;
    const numericResult = inferred !== null && trial.expected !== null &&
      !(trial.numeric.expression && recognized?.hits.length);
    const correctNumber = numericResult && (typeof inferred === "string" || typeof trial.expected === "string"
      ? inferred === trial.expected : Math.abs(inferred - trial.expected) <= 1e-9 * Math.max(1, Math.abs(trial.expected)));
    if (recognized?.hits.length) {
      const index = recognized.index;
      const previous = next.progress[index] || [];
      next.progress[index] = Array.from(new Set([...previous, ...recognized.hits]));
      next.hasReasoning = Boolean(next.hasReasoning || recognized.reasoning.length);
    }
    if (numericResult && !correctNumber) {
      next.wrong += 1;
      return {
        status: "mistake", state: next, canReveal: canReveal(next),
        message: "这个结论还需要核对。\n" + (card.check || nextPrompt(question, route, next))
      };
    }
    const completeReasoning = !route.solution.requiredSteps ||
      route.solution.requiredSteps.every(index => (next.progress[route.index] || []).includes(index));
    if (completeReasoning && ((correctNumber && next.hasReasoning) ||
      (review?.solved && recognized && !trial.numeric.bare))) {
      next.result = next.wrong > 0 || next.support > 0 ? "corrected" : "independent";
      return {
        status: "solved", state: next,
        message: "思路和结果对得上。用" + route.solution.name + "，极限是 " + question.conclusion +
          "\n可以做一道变式，试试能否独立用出这一步。"
      };
    }
    if (correctNumber) {
      return {
        status: "clarify", state: next, message: "这个数值对。请补写理由，看它是不是由前面的变形得到的。\n" +
          nextPrompt(question, route, next)
      };
    }
    if (recognized?.hits.length) {
      const hasAdvanced = completedIndex(next, route.index) > completedIndex(state, route.index) ||
        state.solutionIndex !== route.index;
      if (!hasAdvanced) {
        return coaching(question, route, next, "这一步已经核对过了。\n");
      }
      return {
        status: "progress", state: next,
        message: "这一步可以继续。\n" + nextPrompt(question, route, next)
      };
    }
    if (recognized?.partial) {
      return { status: "progress", state: next,
        message: card.partial?.[recognized.partial] ||
          "你写对了这一步中的一部分。\n" + (card.method || nextPrompt(question, route, next)) };
    }
    if (structure && !state.structure) {
      next.structure = true;
      const comment = ["P83", "LH-V03"].includes(question.id)
        ? "你认出了零乘无穷的结构。" : "你已经认出了 $0/0$ 型，接下来要处理这个未定式。";
      return { status: "progress", state: next, message: comment + "\n" + nextPrompt(question, route, next) };
    }
    if (trial.intent.solution && canReveal(state)) return reveal(question, settings, next);
    if (trial.intent.stuck || trial.intent.solution) return coaching(question, route, next);
    if (trial.declared) {
      const choice = trial.declared.solution.name;
      const alternative = settings.mode !== "mixed" && route.solution.topic !== settings.mode;
      return {
        status: alternative ? "alternative" : "hint", state: next,
        message: choice + "在这道题可以用。\n" + (card.method || nextPrompt(question, route, next))
      };
    }
    return coaching(question, route, next);
  }

  function reveal(question, settings, state) {
    const { solution } = currentRoute(question, settings, state);
    if (!solution) return { status: "clarify", state, message: "当前阶段没有可展示的解析。" };
    return {
      status: "solution",
      state: state.result ? state : { ...state, result: "reviewed" },
      message: [solution.name, ...solution.steps.map((step, index) => `${index + 1}. ${step}`),
        `结论 ${question.conclusion}`].join("\n")
    };
  }

  function hint(question, settings, state) {
    if (state.result) return { status: "complete", state, message: "本题已结束，可以开始下一题。" };
    const current = enabledMistakes(question, settings).find(item => item.id === state.mistakeId);
    return coaching(question, currentRoute(question, settings, state), state, "",
      current && (state.wrong > 0 ? current.hint2 : current.hint1));
  }

  function modelPayload(question, settings, input) {
    return {
      statement: question.statement, conclusion: question.conclusion,
      topic: settings.mode, stage: settings.stage, work: input,
      solutions: question.solutions.map((solution, index) => ({
        index, method: solution.name, topic: solution.topic, stage: solution.stage,
        conditions: solution.conditions, steps: solution.steps
      })),
      misconceptions: enabledMistakes(question, settings).map(({ id, label }) => ({ id, label }))
    };
  }

  return {
    resolveSettings, availableQuestions, availableSolutions, findQuestion, nextQuestion, fresh,
    judge, reveal, hint, canReveal, modelPayload
  };
});
