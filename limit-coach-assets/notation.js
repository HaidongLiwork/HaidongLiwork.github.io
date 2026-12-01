(function (root, factory) {
  const notation = factory();
  if (typeof module === "object" && module.exports) module.exports = notation;
  else root.LimitNotation = notation;
})(typeof globalThis === "object" ? globalThis : this, function () {
  "use strict";

  const superscript = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻";
  const plainPower = "0123456789+-";
  const chineseDigits = "零一二三四五六七八九";
  const finalNumber = "[+-]?(?:\\(?[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)\\)?)(?:/\\(?[+-]?\\d+\\)?)?";
  const quotientTerm = "[+-]?(?:\\d+(?:\\.\\d+)?|(?:\\d*|ln|sin|cos|tan)[a-z](?:\\^[+-]?\\d+)?)";
  const wrappedQuotientTerm = new RegExp(
    "(?<![a-z0-9^)])\\((" + quotientTerm + ")\\)(?=/)|(?<=/)\\((" + quotientTerm + ")\\)", "g"
  );

  function integerFromChinese(text) {
    const units = { 十: 10, 百: 100, 千: 1000, 万: 10000 };
    const digits = text.replace(/[〇两]/g, char => char === "〇" ? "零" : "二");
    if (![...digits].some(char => units[char])) {
      return Number([...digits].map(char => chineseDigits.indexOf(char)).join(""));
    }
    let total = 0;
    let section = 0;
    let digit = 0;
    for (const char of digits) {
      if (char === "万") {
        total += (section + digit || 1) * 10000;
        section = 0;
        digit = 0;
      } else if (units[char]) {
        section += (digit || 1) * units[char];
        digit = 0;
      } else {
        digit = chineseDigits.indexOf(char);
      }
    }
    return total + section + digit;
  }

  function texArgument(text, start) {
    while (/\s/.test(text[start] || "")) start += 1;
    if (text[start] !== "{") {
      return text[start] ? { text: text[start], end: start + 1 } : null;
    }
    let depth = 1;
    for (let position = start + 1; position < text.length; position += 1) {
      if (text[position] === "{") depth += 1;
      if (text[position] === "}") depth -= 1;
      if (depth === 0) return { text: text.slice(start + 1, position), end: position + 1 };
    }
    return null;
  }

  function texFractions(text) {
    const commands = /\\(?:dfrac|tfrac|frac|sqrt)(?![a-zA-Z])/g;
    let cursor = 0;
    let output = "";
    for (let match = commands.exec(text); match; match = commands.exec(text)) {
      const first = texArgument(text, commands.lastIndex);
      const isRoot = match[0] === "\\sqrt";
      if (!first || (isRoot && first.text === "[")) continue;
      const second = isRoot ? null : texArgument(text, first.end);
      if (!isRoot && !second) continue;
      output += text.slice(cursor, match.index);
      if (isRoot) output += "sqrt(" + texFractions(first.text) + ")";
      else output += "(" + texFractions(first.text) + ")/(" + texFractions(second.text) + ")";
      cursor = second ? second.end : first.end;
      commands.lastIndex = cursor;
    }
    return output + text.slice(cursor);
  }

  function normalize(value) {
    const raw = String(value ?? "").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, (power, offset, text) => {
      const plain = [...power].map(char => plainPower[superscript.indexOf(char)]).join("");
      return (text[offset - 1] === "^" ? "" : "^") + plain;
    });
    const text = texFractions(raw.normalize("NFKC").toLowerCase());
    return text
      .replace(/[−–—﹣]/g, "-")
      .replace(/[→⟶]|趋(?:向|近于?|于)/g, "to")
      .replace(/\\(?:to|rightarrow|longrightarrow)(?![a-z])/g, "to")
      .replace(/\\(?:sim|simeq|approx)(?![a-z])|[∼≈≃≍]/g, "~")
      .replace(/(?:等价于|近似于|近似等于|约等于|约为)/g, "~")
      .replace(/(?:根号下?|平方根)(\d+)/g, "sqrt($1)")
      .replace(/e的平方/g, "e^2")
      .replace(/e的([一二三四五六七八九])次(?:方|幂)/g, (_, power) => "e^" + integerFromChinese(power))
      .replace(/\\(?:ne|neq)(?![a-z])|≠/g, "!=")
      .replace(/\\(?:left|right|limits|displaystyle|bigl|bigr|quad)(?![a-z])|\\[,!;]/g, "")
      .replace(/\\(?:cdot|times)(?![a-z])|[×·⋅]/g, "*")
      .replace(/\\infty(?![a-z])/g, "∞")
      .replace(/正无穷(?:大)?/g, "+∞")
      .replace(/负无穷(?:大)?/g, "-∞")
      .replace(/无穷大/g, "∞")
      .replace(/[、，;；\r\n]+/g, ",")
      .replace(/[÷]/g, "/")
      .replace(/\\([a-z]+)/g, "$1")
      .replace(/\^\{([+-]?\d+|[a-z])\}/g, "^$1")
      .replace(/\^\{([^{}]+)\}/g, "^($1)")
      .replace(/[{}\\$\u0060]/g, "")
      .replace(/\s+/g, "")
      .replace(/(?:正切|正弦|余弦)/g, word => ({ 正切: "tan", 正弦: "sin", 余弦: "cos" })[word])
      .replace(/(tan|sin|cos)([一二两三四五六七八九])(?:倍)?([a-z])/g,
        (_, name, coefficient, variable) => name + integerFromChinese(coefficient) + variable)
      .replace(/([a-z0-9)])(?:的)?(平方|立方)/g, (_, base, power) => base + (power === "平方" ? "^2" : "^3"))
      .replace(/([a-z0-9)])\^\(([+-]?\d+)\)/g, "$1^$2")
      .replace(/(?<![a-z])(sin|cos|tan|ln)\((\d*[a-z](?:\^[+-]?\d+)?)\)/g, "$1$2")
      .replace(/([负正]?)([零〇一二两三四五六七八九十百千万]+)分之([零〇一二两三四五六七八九十百千万]+)/g,
        (_, sign, denominator, numerator) =>
          (sign === "负" ? "-" : sign === "正" ? "+" : "") +
          integerFromChinese(numerator) + "/" + integerFromChinese(denominator))
      .replace(/[负正](?=\d)/g, sign => sign === "负" ? "-" : "+")
      .replace(/(?:0|零)(?:比|除以)(?:0|零)/g, "0/0")
      .replace(/(to|等于|为|是|得到|得|=|和)零(?![点阶次散])/g, (_, prefix) => prefix + "0")
      .replace(/(?:不为0|不等于0|非0)(?![\d.])/g, "非零")
      .replace(/\/\(1\/([a-z])(?:\^(\d+))?\)/g, (_, variable, exponent) => "/" + variable + "^-" + (exponent || "1"))
      .replace(wrappedQuotientTerm, "$1$2");
  }

  function parseNumber(value) {
    let text = normalize(value);
    if (/^(?:\+?∞|正无穷(?:大)?)$/.test(text)) return "+∞";
    if (/^(?:-∞|负无穷(?:大)?)$/.test(text)) return "-∞";
    if (/^(?:不存在|极限不存在|不收敛|发散)$/.test(text)) return "不存在";
    const constant = text.match(/^([+-]?)(?:e(?:\^([+-]?\d+))?|sqrt\((\d+)\)|1\/e)$/);
    if (constant) {
      const magnitude = constant[3] ? Math.sqrt(Number(constant[3]))
        : text.endsWith("1/e") ? 1 / Math.E : Math.exp(Number(constant[2] ?? 1));
      return (constant[1] === "-" ? -1 : 1) * magnitude;
    }
    if (/^[负正]?[零〇一二两三四五六七八九十百千万]+$/.test(text)) {
      return (text.startsWith("负") ? -1 : 1) * integerFromChinese(text.replace(/^[负正]/, ""));
    }
    text = text.replace(/^\(([^()]+)\)$/, "$1");
    const single = text.match(/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/);
    if (single) return Number.isFinite(Number(text)) ? Number(text) : null;
    const ratio = text.match(/^([+-]?\d+)\/([+-]?\d+)$/);
    if (!ratio || Number(ratio[2]) === 0) return null;
    const result = Number(ratio[1]) / Number(ratio[2]);
    return Number.isFinite(result) ? result : null;
  }

  function affirmedAt(text, start, end) {
    const before = text.slice(0, start).split(/[,。!?]/).at(-1);
    const after = text.slice(end).split(/[,。!?]/)[0];
    return !/(?:不能|不可|不应|不是|不要|没有|无需|无须|(?<!分)别|错误是|不应该|并非)[^,。!?]{0,5}$/.test(before) &&
      !/^(?:这种做法|的做法|的说法|这个结论)?(?:不对|不行|不成立|是错误|是错的)/.test(after);
  }

  function containsAffirmed(value, pattern) {
    const text = normalize(value);
    const needle = normalize(pattern);
    if (!needle) return false;
    for (let start = text.indexOf(needle); start !== -1; start = text.indexOf(needle, start + 1)) {
      const end = start + needle.length;
      const leftBounded = !/^[a-z0-9]/.test(needle) || !/[a-z0-9^]/.test(text[start - 1] || "");
      const rightBounded = !/[a-z0-9)]$/.test(needle) || !/[a-z0-9^/]/.test(text[end] || "");
      if (leftBounded && rightBounded && affirmedAt(text, start, end)) return true;
    }
    return false;
  }

  function numericAnswer(value) {
    const text = normalize(value).replace(/[,。.!?]+$/, "");
    const direct = parseNumber(text);
    if (direct !== null) return { value: direct, bare: true };

    const simpleGuess = parseNumber(
      text.replace(/^(?:是|为|=|我(?:得到|答|算得|算出|猜|觉得|认为)(?:是|为)?)(?=.)/, "")
    );
    if (simpleGuess !== null) return { value: simpleGuess, bare: true };

    const marker = "(?:极限(?:值)?|答案|结果|原式)(?:应该|大概|可能)?(?:等于|为|是|得|:|=)?";
    const follow = "(?:最终|最后|所以|因此|故而|故|从而|由此)(?:算出|算得|算出来|得到|得|等于|为|是)?";
    const number = "(?:[+-]?(?:e(?:\\^[+-]?\\d+)?|sqrt\\(\\d+\\)|1/e)|[+-]?∞|不存在|不收敛|发散)|" +
      finalNumber + "|[负正]?[零〇一二两三四五六七八九十百千万]+";
    const explicit = new RegExp("(" + marker + "|" + follow + ")(" + number + ")(?=$|[,。!?]|吧|吗|元)", "g");
    let result = null;
    for (const match of text.matchAll(explicit)) {
      const before = text.slice(0, match.index).split(/[,。!?]/).at(-1);
      if (/(?:分子|分母|导数|余项|[一二三]次项|[上下]面|其他项)(?:的)?$/.test(before)) continue;
      if (before.endsWith("的") && !/(?:原式|本题|该式|这个式子|这个比值|它)的$/.test(before)) continue;
      if (!affirmedAt(text, match.index, match.index + match[0].length)) continue;
      const parsed = parseNumber(match[2]);
      const onlyCue = /^(?:我(?:猜|想|认为|觉得)|所以|故|因此|从而|最终|最后|由此|那(?:么)?|本题)*$/;
      if (parsed !== null) result = { value: parsed, bare: onlyCue.test(text.slice(0, match.index)) };
    }
    if (result) return result;

    const lastClause = text.split(/[,。!?]/).at(-1);
    const equation = lastClause.match(new RegExp("^([a-z0-9∞+*^/()_.{}:|=\\-]+?)(=|to)(" + number + ")$"));
    if (equation) {
      const [, left, operator, right] = equation;
      const explicitLimit = /^lim(?:_|[a-z0-9(])/.test(left);
      const ratioApproaches = operator === "to" && left.includes("/");
      const cancellation = operator === "=" && /^\(?[+-]?\d+x(?:\^[+-]?\d+)?\)?\/\(?[+-]?\d+x(?:\^[+-]?\d+)?\)?$/.test(left);
      if (explicitLimit || ratioApproaches || cancellation) {
        return { value: parseNumber(right), bare: false, expression: true };
      }
    }
    return { value: null, bare: false };
  }

  return { normalize, parseNumber, containsAffirmed, numericAnswer };
});
