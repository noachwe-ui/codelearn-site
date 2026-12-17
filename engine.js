// engine.js - the app's logic, with no screen code

// Text between backticks is code. It is shown left-to-right inside Hebrew text.
function parseRich(text) {
  text = String(text);
  const parts = [];
  const re = /`([^`]+)`/g;
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push({ code: false, v: text.slice(last, m.index) });
    parts.push({ code: true, v: m[1] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ code: false, v: text.slice(last) });
  return parts;
}

// For places that only accept plain text (titles, menu): wrap code in invisible direction marks
function plain(text) {
  return String(text).replace(/`([^`]+)`/g, "\u2066$1\u2069");
}

function show(v) {
  return v === undefined ? "undefined" : JSON.stringify(v);
}

// Protects against endless loops: each loop counts its rounds and the run stops after 200000
function guardLoops(code) {
  return "var __g = 0;\n" + code.replace(/\b(for|while)\s*(\((?:[^()]|\([^()]*\))*\))\s*\{/g, function (m) {
    return m + " if (++__g > 200000) { throw new Error('infinite loop'); }";
  });
}

const MUTATION_MESSAGE = "הפונקציה שינתה את הנתונים שקיבלה, אבל התבקשתם להשאיר את המקור כמות שהוא ולהחזיר ערך חדש. עבדו על עותק.";
const NOTHING_MESSAGE = "הפונקציה לא החזירה כלום. בדקו שכתבתם `return` לפני הערך שרוצים להחזיר.";

const LOOP_MESSAGE = "נראה שהלולאה לא נגמרת. בדקו שהמשתנה בלולאה משתנה בכל סבב ושהתנאי נהיה לא נכון בסופו של דבר.";
const SYNTAX_MESSAGE = "יש טעות בכתיבת הקוד. הסיבות הנפוצות: סוגר או מרכאה שלא נסגרו, פסיק או נקודה-פסיק שחסרים, או שגיאת הקלדה. עברו על הקוד שורה אחרי שורה.";

// Turns a technical JavaScript error into a friendly Hebrew explanation with a next step
function friendlyError(error) {
  const msg = String((error && error.message) || error);
  let m;
  if (/infinite loop/.test(msg)) return LOOP_MESSAGE;
  m = msg.match(/^(\S+) is not defined$/);
  if (m) return "המחשב לא מכיר את `" + m[1] + "`. בדקו שהאיות נכון (אותיות גדולות וקטנות חשובות), ושיצרתם אותו עם `let` או `const` לפני השימוש.";
  if (/Assignment to constant variable/.test(msg)) return "ניסיתם לשנות משתנה שנוצר עם `const`. אם צריך לשנות אותו, צרו אותו עם `let`.";
  m = msg.match(/^(\S+) is not a function$/);
  if (m) return "`" + m[1] + "` אינו פונקציה. בדקו את שם הפונקציה, ושכתבתם סוגריים אחרי השם.";
  if (/Cannot read propert(y|ies) of (undefined|null)/.test(msg)) return "ניסיתם לקרוא ערך ממשהו שאין בו כלום (`undefined`). בדקו שהמשתנה או המקום במערך באמת קיימים.";
  if (/has already been declared/.test(msg)) return "כבר יצרתם משתנה בשם הזה. אין צורך לכתוב `let` פעם נוספת, פשוט שנו את הערך.";
  if (/before initialization/.test(msg)) return "השתמשתם במשתנה לפני שיצרתם אותו. העבירו את השורה שיוצרת אותו למעלה.";
  if (/Unexpected|Invalid or unexpected|missing \)|Missing initializer|Illegal/.test(msg)) return SYNTAX_MESSAGE;
  return "משהו השתבש בהרצת הקוד. קראו את הקוד שורה אחרי שורה ובדקו שאין שגיאת הקלדה.";
}

// Runs code. Returns what it printed and the error it hit (if any).
function execute(code) {
  const lines = [];
  const fakeConsole = { log: function () { lines.push(Array.prototype.slice.call(arguments).map(function (a) { return a === undefined ? "undefined" : a === null ? "null" : a; }).join(" ")); } };
  let error = null;
  try { new Function("console", guardLoops(code))(fakeConsole); }
  catch (e) { error = e; }
  return { text: lines.join("\n"), error: error };
}

// Used by the "run example" button
function runCode(code) {
  const r = execute(code);
  return r.error ? (r.text ? r.text + "\n" : "") + "Error: " + r.error.message : r.text;
}

function runTests(code, fnName, tests, options) {
  const fakeConsole = { log: function () {} };
  const names = options && options.fns && options.fns.length ? options.fns : [fnName];
  let fns;
  try {
    const pick = "return {" + names.map(function (n) { return JSON.stringify(n) + ": typeof " + n + " === 'function' ? " + n + " : undefined"; }).join(", ") + "};";
    fns = new Function("console", guardLoops(code) + "\n" + pick)(fakeConsole);
  } catch (e) {
    return { status: "error", passed: 0, total: tests.length, lines: [], error: e, mutated: false, failed: [], missing: null };
  }
  const missing = names.filter(function (n) { return !fns[n]; });
  if (missing.length) return { status: "missing", passed: 0, total: tests.length, lines: [], error: null, mutated: false, failed: [], missing: missing[0] };
  let passed = 0;
  let firstError = null;
  let mutated = false;
  const failed = [];
  const lines = tests.map(function (t) {
    const args = t[0];
    const want = t[1];
    const name = t[3] || fnName;
    const fn = fns[name];
    const copy = JSON.parse(JSON.stringify(args));
    let got;
    try { got = fn.apply(null, copy); } catch (e) { if (!firstError) firstError = e; got = "Error: " + e.message; }
    const changed = !!(options && options.unchanged) && JSON.stringify(copy) !== JSON.stringify(args);
    if (changed) mutated = true;
    const ok = show(got) === show(want) && !changed;
    const call = name + "(" + args.map(show).join(", ") + ")";
    if (ok) { passed++; return "\u2713 " + call + " = " + show(want); }
    failed.push({ call: call, got: got });
    if (changed) return "\u2717 " + call + " \u2192 the input was changed";
    return "\u2717 " + call + " \u2192 expected " + show(want) + ", got " + show(got);
  });
  return { status: passed === tests.length ? "pass" : "fail", passed: passed, total: tests.length, lines: lines, error: firstError, mutated: mutated, failed: failed, missing: null };
}

// ----- web page tasks: a small reader for HTML and CSS, so tasks can be checked without a browser -----
const VOID_TAGS = ["br", "hr", "img", "input", "meta", "link"];
function decodeEntities(s) {
  return String(s).replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
}
function parseHtml(src) {
  const root = { tag: "#root", attrs: {}, children: [], text: "", parent: null };
  const stack = [root];
  const errors = [];
  const styles = [];
  const code = String(src).replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, function (m, css) { styles.push(css); return "<style></style>"; });
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>/g;
  let last = 0;
  let m;
  function addText(t) { if (t) stack[stack.length - 1].text += decodeEntities(t); }
  while ((m = re.exec(code)) !== null) {
    addText(code.slice(last, m.index));
    last = m.index + m[0].length;
    if (m[0].indexOf("<!--") === 0) continue;
    if (m[1]) {
      const name = m[1].toLowerCase();
      let k = stack.length - 1;
      while (k > 0 && stack[k].tag !== name) k--;
      if (k === 0) { errors.push({ type: "stray", tag: name }); continue; }
      while (stack.length - 1 > k) { errors.push({ type: "unclosed", tag: stack[stack.length - 1].tag }); stack.pop(); }
      stack.pop();
    } else {
      const name = m[2].toLowerCase();
      const attrs = {};
      const ar = /([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
      let a;
      while ((a = ar.exec(m[3] || "")) !== null) attrs[a[1].toLowerCase()] = decodeEntities(a[2] !== undefined ? a[2] : a[3] !== undefined ? a[3] : a[4] !== undefined ? a[4] : "");
      const node = { tag: name, attrs: attrs, children: [], text: "", parent: stack[stack.length - 1] };
      node.parent.children.push(node);
      if (VOID_TAGS.indexOf(name) === -1 && !m[4]) stack.push(node);
    }
  }
  addText(code.slice(last));
  while (stack.length > 1) { errors.push({ type: "unclosed", tag: stack[stack.length - 1].tag }); stack.pop(); }
  return { root: root, errors: errors, styles: styles };
}
function nodeText(n) {
  return (n.text + n.children.map(nodeText).join(" ")).replace(/\s+/g, " ").trim();
}
function parseSelector(sel) {
  const out = [];
  let comb = " ";
  String(sel).trim().replace(/\s*>\s*/g, " > ").split(/\s+/).forEach(function (p) {
    if (p === ">") { comb = ">"; return; }
    const c = { comb: comb, tag: null, id: null, classes: [] };
    const m = p.match(/^([a-zA-Z][\w-]*|\*)?((?:[.#][\w-]+)*)$/);
    if (m) {
      c.tag = m[1] && m[1] !== "*" ? m[1].toLowerCase() : null;
      (m[2].match(/[.#][\w-]+/g) || []).forEach(function (x) { if (x[0] === "#") c.id = x.slice(1); else c.classes.push(x.slice(1)); });
    } else c.bad = true;
    out.push(c);
    comb = " ";
  });
  return out;
}
function compoundMatches(n, c) {
  if (!n || c.bad || n.tag === "#root") return false;
  if (c.tag && n.tag !== c.tag) return false;
  if (c.id && n.attrs.id !== c.id) return false;
  const cls = (n.attrs["class"] || "").split(/\s+/);
  return c.classes.every(function (x) { return cls.indexOf(x) > -1; });
}
function nodeMatches(n, chain) {
  let k = chain.length - 1;
  if (!compoundMatches(n, chain[k])) return false;
  let cur = n;
  while (k > 0) {
    const comb = chain[k].comb;
    k--;
    cur = cur.parent;
    if (comb === ">") { if (!compoundMatches(cur, chain[k])) return false; }
    else { while (cur && !compoundMatches(cur, chain[k])) cur = cur.parent; if (!cur) return false; }
  }
  return true;
}
function selectAll(tree, sel) {
  const chain = parseSelector(sel);
  const out = [];
  (function walk(n) { n.children.forEach(function (c) { if (nodeMatches(c, chain)) out.push(c); walk(c); }); })(tree.root);
  return out;
}
function normValue(v) { return String(v).toLowerCase().replace(/\s+/g, " ").replace(/\s*!\s*important/, " !important").trim(); }
function parseCss(text) {
  const rules = [];
  String(text).replace(/\/\*[\s\S]*?\*\//g, "").replace(/([^{}]+)\{([^{}]*)\}/g, function (m, sels, body) {
    const props = {};
    body.split(";").forEach(function (d) {
      const at = d.indexOf(":");
      if (at > 0) props[d.slice(0, at).trim().toLowerCase()] = normValue(d.slice(at + 1));
    });
    sels.split(",").forEach(function (s) { rules.push({ sel: s.trim().replace(/\s*>\s*/g, " > ").replace(/\s+/g, " "), props: props }); });
    return "";
  });
  return rules;
}
function inlineStyle(n) {
  const props = {};
  String(n.attrs.style || "").split(";").forEach(function (d) {
    const at = d.indexOf(":");
    if (at > 0) props[d.slice(0, at).trim().toLowerCase()] = normValue(d.slice(at + 1));
  });
  return props;
}
const HTML_ERROR_TEXT = {
  unclosed: function (t) { return "התגית `<" + t + ">` נפתחה ולא נסגרה. כל תגית פותחת צריכה תגית סוגרת, כמו `</" + t + ">`."; },
  stray: function (t) { return "יש תגית סוגרת `</" + t + ">` בלי תגית פותחת. בדקו שלא כתבתם אותה פעמיים או במקום הלא נכון."; },
};
// One rule: { sel, text | contains, count | min, attr: [name, value?], inline: [prop, value] } or { css: [selector, property, value or [values]] }. what = the line shown, say = the hint when it fails.
function htmlRuleOk(rule, tree, rules, code) {
  if (rule.re) return new RegExp(rule.re, "i").test(String(code || ""));
  if (rule.css) {
    const want = Array.isArray(rule.css[2]) ? rule.css[2] : [rule.css[2]];
    const wantSel = rule.css[0].replace(/\s*>\s*/g, " > ").replace(/\s+/g, " ");
    return rules.some(function (r) { return r.sel === wantSel && want.some(function (w) { return r.props[rule.css[1]] === normValue(w); }); });
  }
  const found = selectAll(tree, rule.sel).filter(function (n) {
    if (rule.text !== undefined && nodeText(n) !== rule.text) return false;
    if (rule.contains !== undefined && nodeText(n).indexOf(rule.contains) === -1) return false;
    if (rule.attr) {
      const v = n.attrs[rule.attr[0]];
      if (v === undefined) return false;
      if (rule.attr.length > 1 && v !== rule.attr[1]) return false;
    }
    if (rule.inline && inlineStyle(n)[rule.inline[0]] !== normValue(rule.inline[1])) return false;
    return true;
  });
  if (rule.count !== undefined) return found.length === rule.count;
  return found.length >= (rule.min || 1);
}
function checkHtmlTask(task, code) {
  const tree = parseHtml(code);
  const rules = [];
  tree.styles.forEach(function (css) { parseCss(css).forEach(function (r) { rules.push(r); }); });
  if (tree.errors.length) return { ok: false, output: "", message: HTML_ERROR_TEXT[tree.errors[0].type](tree.errors[0].tag) };
  const results = (task.rules || []).map(function (r) { return { rule: r, ok: htmlRuleOk(r, tree, rules, code) }; });
  const lines = results.map(function (x) { return (x.ok ? "\u2713 " : "\u2717 ") + x.rule.what; });
  const bad = results.filter(function (x) { return !x.ok; });
  if (!bad.length) return { ok: true, output: lines.join("\n"), message: "נכון! כל הבדיקות עברו" };
  return { ok: false, output: lines.join("\n"), message: "עברו " + (results.length - bad.length) + " מתוך " + results.length + " בדיקות. " + (bad[0].rule.say || "") };
}
// The page shown in the preview: a bare snippet gets a white page with Hebrew direction
function previewDoc(code) {
  if (/<html[\s>]/i.test(code)) return code;
  return '<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{font-family:sans-serif;margin:12px;color:#111;background:#fff;line-height:1.5}</style></head><body>' + code + "</body></html>";
}

// ----- prompt coach: checks a request written to an AI tool against a list of things a good request has. It points at what is missing and never writes the answer. -----
function checkCoachTask(task, text) {
  const t = String(text).replace(/\s+/g, " ").trim();
  const words = t ? t.split(" ").length : 0;
  const c = task.coach;
  const lines = [];
  let missing = 0;
  c.criteria.forEach(function (cr) {
    const ok = cr.any.some(function (re) { return new RegExp(re, "i").test(t); });
    lines.push((ok ? "\u2713 " : "\u2717 ") + cr.name + (ok ? "" : ": " + cr.ask));
    if (!ok) missing++;
  });
  const need = c.minWords || 8;
  if (words < need) return { ok: false, output: lines.join("\n"), message: "הבקשה קצרה מדי. כתבו משפט שלם או שניים, ואז בדקו שוב." };
  if (missing) return { ok: false, output: lines.join("\n"), message: "בבקשה חסרים " + missing + " דברים, והם מסומנים ב-\u2717 למעלה. חשבו על השאלה שליד כל אחד, שפרו ובדקו שוב." };
  return { ok: true, output: lines.join("\n"), message: "הבקשה ברורה ומלאה. כך מקבלים תשובה טובה יותר מכלי `AI`." };
}

// Check one task. Returns { ok, output, message }. The message is Hebrew and may contain `code`.
function checkTask(task, code) {
  if (task.html) return checkHtmlTask(task, code);
  if (task.coach) return checkCoachTask(task, code);
  if (task.tests) {
    const r = runTests(code, task.fn, task.tests, { unchanged: !!task.unchanged, fns: task.fns });
    const all = r.lines.join("\n");
    if (r.status === "missing") return { ok: false, output: "", message: "לא נמצאה פונקציה בשם `" + (r.missing || task.fn) + "`. בדקו את האיות, ושכתבתם `function` לפני השם." };
    if (r.error) return { ok: false, output: all, message: friendlyError(r.error) };
    if (r.mutated) return { ok: false, output: all, message: MUTATION_MESSAGE };
    if (r.status === "pass") return { ok: true, output: all, message: "נכון! כל הבדיקות עברו" };
    const base = "עברו " + r.passed + " מתוך " + r.total + " בדיקות. הבדיקות שנכשלו מסומנות ב-`\u2717`. ";
    const hit = (task.whyFail || []).find(function (w) { return r.failed.some(function (f) { return f.call === w.when; }); });
    if (hit) return { ok: false, output: all, message: base + hit.say };
    if (r.failed.every(function (f) { return f.got === undefined; })) return { ok: false, output: all, message: base + NOTHING_MESSAGE };
    return { ok: false, output: all, message: base + "שימו לב מה הפונקציה החזירה בפועל." };
  }
  const r = execute(code);
  if (r.error) return { ok: false, output: r.text, message: friendlyError(r.error) };
  const ok = r.text.trim() === task.expected;
  return { ok: ok, output: r.text, message: ok ? "נכון! כל הכבוד" : "עדיין לא. השוו את מה שהודפס למה שהתבקשתם להדפיס, או לחצו על רמז." };
}

// A lesson can replace an older one: { replaces: "שיעור 1:", ... } takes the place of the lesson whose title starts with that text
function applyReplacements(course) {
  for (let i = 0; i < course.length; i++) {
    const c = course[i];
    if (!c.replaces) continue;
    const at = course.slice(0, i).findIndex(function (o) { return o.title.indexOf(c.replaces) === 0; });
    if (at > -1) {
      course.splice(i, 1);
      course[at] = c;
      i--;
    }
  }
  return course;
}

// Turn the course into one flat list of steps: explanation pages, then tasks, then quiz questions.
// A lesson may have "pages" (each with text, example, trace, tip, warn) or the older single "explain" + "example".
function buildSteps(course) {
  const steps = [];
  course.forEach(function (c, ci) {
    if (c.exam) {
      steps.push({ kind: "explain", ci: ci, title: c.title + " - הוראות", paras: c.intro || [], tip: c.tip });
      for (let i = 0; i < c.pick; i++) {
        steps.push({ kind: "exam", ci: ci, title: c.title + " - שאלה " + (i + 1) + " מתוך " + c.pick, exIndex: i });
      }
      steps.push({ kind: "examResult", ci: ci, title: c.title + " - התוצאה" });
      return;
    }
    if (c.pages) {
      c.pages.forEach(function (pg) {
        steps.push({ kind: "explain", ci: ci, html: !!c.html, lang: c.lang, setup: c.setup, title: pg.title ? c.title + " - " + pg.title : c.title, paras: pg.text || [], example: pg.example, trace: pg.trace, list: pg.list, tip: pg.tip, warn: pg.warn });
      });
    } else {
      steps.push({ kind: "explain", ci: ci, lang: c.lang, setup: c.setup, title: c.title, paras: c.explain || [], example: c.example });
    }
    (c.tasks || []).forEach(function (t, i) {
      steps.push({ kind: "task", ci: ci, html: !!c.html, lang: c.lang, setup: c.setup, title: c.title + " - משימה " + (i + 1) + " מתוך " + c.tasks.length, task: t });
    });
    (c.quiz || []).forEach(function (q, i) {
      steps.push({ kind: "quiz", ci: ci, title: c.title + " - שאלה " + (i + 1) + " מתוך " + c.quiz.length, quiz: q });
    });
  });
  return steps;
}

if (typeof module !== "undefined") {
  module.exports = { parseRich: parseRich, plain: plain, runCode: runCode, execute: execute, friendlyError: friendlyError, runTests: runTests, checkTask: checkTask, checkHtmlTask: checkHtmlTask, checkCoachTask: checkCoachTask, parseHtml: parseHtml, previewDoc: previewDoc, buildSteps: buildSteps, applyReplacements: applyReplacements };
}
