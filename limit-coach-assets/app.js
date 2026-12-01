"use strict";

const app = (() => {
  const pack = globalThis.LIMIT_COACH_PACK;
  const coach = globalThis.LimitCoach;
  const $ = id => document.getElementById(id);
  const log = $("messages");
  const form = $("work-form");
  const input = $("work");
  const modeButtons = new Map();
  const storageKey = "高数极限方法陪练.练习次数.v1";
  const statsLabels = {
    independent: "独立完成",
    corrected: "经提示或纠正后完成",
    reviewed: "查看解析后结束",
    independentVariant: "独立完成变式"
  };
  let storageAvailable = true;
  let aggregate = readAggregate();
  let activeQuestion = null;
  let session = null;
  let settings = null;
  let seen = [];
  let busy = false;
  let engine = "local";

  function readAggregate() {
    let stored = {};
    try {
      stored = JSON.parse(localStorage.getItem(storageKey) || "{}") || {};
    } catch {
      storageAvailable = false;
    }
    return Object.fromEntries(Object.keys(statsLabels).map(key => [
      key, Number.isSafeInteger(stored[key]) && stored[key] >= 0 ? stored[key] : 0
    ]));
  }

  function record(result) {
    if (!Object.hasOwn(statsLabels, result)) return;
    aggregate[result] += 1;
    if (result === "independent" && activeQuestion.role === "variant") aggregate.independentVariant += 1;
    try {
      localStorage.setItem(storageKey, JSON.stringify(aggregate));
    } catch {
      storageAvailable = false;
    }
  }

  function typeset(element) {
    const math = globalThis.MathJax;
    if (math?.startup?.promise) {
      math.startup.promise.then(() => {
        if (!element.isConnected) return;
        math.typesetClear([element]);
        return math.typesetPromise([element]);
      }).catch(() => {
        // The LaTeX source remains visible if formula rendering is unavailable.
      });
    }
  }

  function message(author, text) {
    const article = document.createElement("article");
    article.className = "message " + (author === "你" ? "user" : "tutor");
    const label = document.createElement("strong");
    label.textContent = author;
    const textNode = document.createElement("div");
    textNode.textContent = text;
    article.append(label, textNode);
    log.append(article);
    if (author !== "你") typeset(textNode);
    log.scrollTop = log.scrollHeight;
  }

  function updateControls() {
    const ended = Boolean(session?.result);
    const following = ended ? coach.nextQuestion(pack, settings, session, seen) : null;
    form.hidden = ended || !activeQuestion;
    $("hint").hidden = ended || !activeQuestion;
    $("hint").disabled = busy;
    $("reveal").hidden = !session || (!coach.canReveal(session) && !["corrected", "independent"].includes(session.result)) ||
      session.result === "reviewed";
    $("reveal").disabled = busy;
    $("next").hidden = !following;
    $("next").textContent = following?.role === "variant" ? "练一道变式" : "开始下一题";
    $("send").disabled = busy;
    $("send").textContent = busy ? "正在看这一步…" : "提交这一步";
  }

  function openQuestion(question) {
    activeQuestion = question || null;
    session = activeQuestion ? coach.fresh(activeQuestion.id) : null;
    if (activeQuestion) seen.push(activeQuestion.id);
    input.value = "";
    log.replaceChildren();
    const box = $("question");
    globalThis.MathJax?.typesetClear?.([box]);
    box.textContent = activeQuestion?.statement || "当前教学阶段还没有可练习的题。";
    $("difficulty").textContent = activeQuestion?.difficulty || "";
    $("problem-kind").textContent = activeQuestion?.role === "variant" ? "同类变式" :
      (activeQuestion ? (activeQuestion.kind + "题") : "");
    $("question-select").value = activeQuestion?.id || "";
    typeset(box);
    if (activeQuestion) {
      message("陪练", activeQuestion.role === "variant"
        ? "这道题和上一题考查相近的判断。请先独立写出你的第一步。"
        : "先说说你打算用什么方法，再写出第一步。我会根据这一步接着问。");
    }
    updateControls();
  }

  function setMode(mode, stage = Number($("stage").value), question = null) {
    settings = coach.resolveSettings(pack, mode, stage);
    seen = [];
    for (const [key, button] of modeButtons) {
      button.setAttribute("aria-current", String(key === settings.mode));
    }
    $("stage-field").hidden = settings.mode !== "mixed";
    if (settings.mode === "mixed") $("stage").value = String(settings.stage);
    const topic = pack.topics.find(item => item.id === settings.mode);
    const pool = pack.questions.filter(item => coach.availableSolutions(item, settings).length);
    $("topic-note").textContent = (topic?.intro || "根据教学进度选题，能用学过的方法完成练习。") +
      " 当前可练 " + pool.length + " 道。";
    $("question-select").replaceChildren();
    for (const item of pool) {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.id + " · " + (item.title || item.tags[0] || item.chapter) +
        (item.role === "variant" ? " · 变式" : "");
      $("question-select").append(option);
    }
    const initial = question && coach.availableSolutions(question, settings).length ? question
      : coach.availableQuestions(pack, settings)[0];
    openQuestion(initial);
  }

  function respond(output) {
    const wasFinished = Boolean(session.result);
    session = output.state;
    if (!wasFinished && session.result) record(session.result);
    message("陪练", output.message);
    updateControls();
  }

  async function send(event) {
    event.preventDefault();
    const work = input.value.trim();
    if (!work || busy || !activeQuestion || session.result) return;
    const currentSession = session;
    const question = activeQuestion;
    const currentSettings = settings;
    busy = true;
    message("你", work);
    input.value = "";
    updateControls();
    let review = null;
    if (engine === "bailian") {
      try {
        const result = await fetch("/api/diagnose", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ work, questionId: question.id, ...currentSettings }),
          signal: AbortSignal.timeout(11500)
        });
        if (result.ok) {
          const payload = await result.json();
          review = payload.review;
          $("engine-status").textContent = payload.engine === "bailian" ? "百炼辅助判断" : "暂用本地提示";
        }
      } catch {
        $("engine-status").textContent = "暂用本地提示";
      }
    }
    busy = false;
    if (currentSession !== session) {
      updateControls();
      return;
    }
    respond(coach.judge(question, currentSettings, currentSession, work, review));
    if (!session.result) input.focus();
    else $("next").focus();
  }

  function openStats() {
    const list = $("stats-values");
    list.replaceChildren();
    for (const [key, label] of Object.entries(statsLabels)) {
      const title = document.createElement("dt");
      const value = document.createElement("dd");
      title.textContent = label;
      value.textContent = aggregate[key];
      list.append(title, value);
    }
    $("storage-message").textContent = storageAvailable ? "" : "本次浏览器未启用本地保存，关闭页面前可导出。";
    $("stats").showModal();
  }

  function downloadStats() {
    const data = JSON.stringify({ 单位: "作答次数", ...Object.fromEntries(
      Object.entries(statsLabels).map(([key, label]) => [label, aggregate[key]])
    ) }, null, 2);
    const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "极限陪练练习次数.json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function start() {
    if (!pack || !coach) {
      $("question").textContent = "题包尚未生成，请从项目根目录运行题库构建器。";
      form.hidden = true;
      $("hint").hidden = true;
      return;
    }
    for (const topic of [...pack.topics, { id: "mixed", name: "综合练习" }]) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "topic-choice";
      const total = topic.id === "mixed" ? pack.questions.length :
        pack.questions.filter(question => question.topics.includes(topic.id)).length;
      button.textContent = topic.name + "（" + total + "）";
      button.setAttribute("aria-label", topic.name);
      button.addEventListener("click", () => setMode(topic.id));
      $("topics").append(button);
      modeButtons.set(topic.id, button);
    }
    if (!globalThis.LIMIT_COACH_STATIC && location.protocol !== "file:") {
      fetch("/api/status").then(result => result.ok ? result.json() : {})
        .then(result => {
          if (result.engine !== "bailian") return;
          engine = "bailian";
          $("engine-status").textContent = "百炼辅助判断";
        }).catch(() => {});
    }
    $("stage").addEventListener("change", () => setMode("mixed"));
    $("question-select").addEventListener("change", () => {
      const selected = coach.findQuestion(pack, $("question-select").value);
      if (selected && coach.availableSolutions(selected, settings).length) openQuestion(selected);
    });
    $("equivalent-demo").hidden = !coach.findQuestion(pack, "EQU-09");
    $("equivalent-demo").addEventListener("click", () =>
      setMode("equivalent", 1, coach.findQuestion(pack, "EQU-09"))
    );
    $("demo").hidden = !coach.findQuestion(pack, "P82");
    $("demo").addEventListener("click", () => {
      const demo = coach.findQuestion(pack, "P82");
      const sameTopic = ["lhopital", "taylor"].includes(settings.mode);
      setMode(sameTopic ? settings.mode : "mixed", 3, demo);
    });
    $("hint").addEventListener("click", () => respond(coach.hint(activeQuestion, settings, session)));
    $("reveal").addEventListener("click", () => {
      respond(coach.reveal(activeQuestion, settings, session));
      $("reveal").hidden = true;
    });
    $("next").addEventListener("click", () => {
      openQuestion(coach.nextQuestion(pack, settings, session, seen));
      input.focus();
    });
    $("open-stats").addEventListener("click", openStats);
    $("export-stats").addEventListener("click", downloadStats);
    form.addEventListener("submit", send);
    setMode(pack.topics[0]?.id || "mixed");
  }

  return { start };
})();

app.start();
