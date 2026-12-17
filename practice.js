// practice.js - the practice screen: endless multiple-choice questions on the lessons,
// plus code questions that are made fresh every time (the app runs the code to find the answer).
// Questions come from: the quiz of every unit, the exam bank, extra banks (PRACTICE_EXTRA), and the code templates below.

const PRACTICE_EXTRA = []; // extra banks push rows here: { unit: "title start", q, code, options, answer, why }

// PTEXT-BEGIN
const PTEXT = {
  title: "תרגול",
  back: "חזרה לרשימה",
  sub: "שאלות בלי סוף על מה שלמדתם. בחרו נושא, ובכל פעם תקבלו שאלה אחרת.",
  topic: "נושא",
  all: "הכול, מכל היחידות",
  genAll: "שאלות קוד חדשות (כל השפות)",
  genJs: "שאלות קוד חדשות: JavaScript",
  genPython: "שאלות קוד חדשות: Python",
  genSql: "שאלות קוד חדשות: SQL",
  exam: "שאלות המבחן הסופי",
  asked: "שאלות שענית עליהן: ",
  right: "נכונות: ",
  submit: "שליחה",
  next: "שאלה חדשה",
  loading: "מכינים שאלה...",
  engine: "טוענים את המנוע. בפעם הראשונה זה לוקח כמה שניות.",
  ok: "נכון!",
  bad: "לא נכון.",
  correctIs: "הפלט הנכון:",
  from: "מתוך: ",
  codeQ: "שאלת קוד",
  qPrint: "מה יודפס?",
  qQuery: "מה תציג השאילתה?",
  empty: "אין עדיין שאלות בנושא הזה. בחרו נושא אחר.",
  genFail: "לא הצלחנו להכין שאלת קוד עכשיו. לחצו על שאלה חדשה כדי לנסות שוב.",
  whyArith: "בחשבון כפל וחילוק קודמים לחיבור וחיסור. קודם מחשבים את הכפל, ורק אחר כך מוסיפים.",
  whyLoop: "בכל סבב מוסיפים ערך לסכום. כדאי לרשום את הערך של המשתנה אחרי כל סבב, ולבדוק בדיוק באיזה ערך הלולאה מתחילה ובאיזה היא נגמרת.",
  whyString: "הפעולות על טקסט מחזירות טקסט חדש. הפעולה שהופכת לאותיות גדולות לא משנה את אורך הטקסט.",
  whyList: "הספירה ברשימה או במערך מתחילה מ-`0`, ואורך הרשימה הוא מספר הערכים בה.",
  whyIf: "התנאים נבדקים מלמעלה למטה, והקוד שבתנאי הראשון שנכון הוא היחיד שרץ. שימו לב אם ההשוואה כוללת גם שוויון.",
  whyFunc: "הפונקציה מקבלת ערך, מחשבת לפי הנוסחה ומחזירה את התוצאה. קודם מחשבים את הכפל ואחר כך מוסיפים.",
  whyDiv: "הסימן `//` נותן את החלק השלם של החילוק, והסימן `%` נותן את השארית.",
  whyRange: "הפונקציה `range` נגמרת לפני המספר האחרון שכתוב בה, ולכן המספר הזה לא נכלל בסכום.",
  whyDict: "במילון כל ערך נשמר לפי מפתח. הוספת מפתח חדש מגדילה את מספר הפריטים, ו-`len` סופרת אותם.",
  whyWhile: "בכל סבב מחלקים את המספר ב-`2` בלי שארית, וסופרים סבב. הלולאה נגמרת כשהמספר הוא `1`.",
  whyWhere: "`WHERE` משאירה רק את השורות שמקיימות את התנאי. שימו לב אם ההשוואה כוללת גם שוויון.",
  whyOrder: "`ORDER BY` מסדרת את השורות, ו-`DESC` הופכת את הסדר ליורד. אחר כך `LIMIT` לוקחת רק את הראשונות.",
  whyCount: "`COUNT(*)` סופרת את השורות שנשארו אחרי `WHERE`, ומחזירה מספר אחד.",
  whyGroup: "`GROUP BY` מקבצת לפי עמודה, ו-`HAVING` משאירה רק קבוצות שמקיימות תנאי על הסיכום.",
};
// PTEXT-END

// the table the SQL code questions work on (the same pets table as in the SQL units)
const PRACTICE_SQL_SETUP = "CREATE TABLE pets (id INTEGER, name TEXT, type TEXT, age INTEGER, weight INTEGER); INSERT INTO pets VALUES (1, 'Mia', 'cat', 3, 4), (2, 'Rex', 'dog', 5, 18), (3, 'Bo', 'dog', 1, 6), (4, 'Luna', 'cat', 7, 4), (5, 'Coco', 'bird', 2, 1), (6, 'Max', 'dog', 9, 25), (7, 'Nala', 'cat', 1, 3), (8, 'Kiwi', 'bird', 4, 1);";

const PRACTICE_STATS_KEY = "practice-stats-v1";
const practice = { topic: "all", seen: {}, token: 0, cur: null, picked: -1, done: false };

function practiceStats() {
  try { const s = JSON.parse(localStorage.getItem(PRACTICE_STATS_KEY)); if (s && typeof s.asked === "number") return s; } catch (e) {}
  return { asked: 0, right: 0 };
}
function practiceSaveStats(wasRight) {
  const s = practiceStats();
  s.asked++;
  if (wasRight) s.right++;
  try { localStorage.setItem(PRACTICE_STATS_KEY, JSON.stringify(s)); } catch (e) {}
}

function pRand(n) { return Math.floor(Math.random() * n); }
function pRange(a, b) { return a + pRand(b - a + 1); }
function pShuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = pRand(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function pPick(list) { return list[pRand(list.length)]; }

// ----- the question bank -----
function isCodeUnit(c) { return !c.exam && !c.lang && !c.html && !/^(בינה|AI )/.test(c.title); }
function practiceBank() {
  const out = [];
  course.forEach(function (c, ci) {
    if (c.exam) {
      (c.bank || []).forEach(function (q, i) { out.push({ id: "e" + i, ci: ci, topic: "exam", label: q.topic, q: q.q, code: q.code, options: q.options, answer: q.answer, why: q.why }); });
    } else {
      (c.quiz || []).forEach(function (q, i) { out.push({ id: ci + ":" + i, ci: ci, topic: "u:" + ci, label: c.title, q: q.q, code: q.code, options: q.options, answer: q.answer, why: q.why }); });
    }
  });
  PRACTICE_EXTRA.forEach(function (q, i) {
    const ci = course.findIndex(function (c) { return c.title.indexOf(q.unit) === 0; });
    if (ci < 0) return;
    out.push({ id: "x" + i, ci: ci, topic: "u:" + ci, label: course[ci].title, q: q.q, code: q.code, options: q.options, answer: q.answer, why: q.why });
  });
  return out;
}
const P_POSITION_WORDS = /התשובות|שתי התשובות|שניהם|שתיהן|אף אחת|both|all of the|none of the|the above|answers/i;
function practiceFromBank(item) {
  let options = item.options.slice();
  let answer = item.answer;
  if (!options.some(function (o) { return P_POSITION_WORDS.test(o); })) {
    const order = pShuffle(options.map(function (o, i) { return i; }));
    options = order.map(function (i) { return item.options[i]; });
    answer = order.indexOf(item.answer);
  }
  return { id: item.id, label: item.label, q: item.q, code: item.code || "", options: options, answer: answer, why: item.why || "", mono: false };
}

// ----- code questions made fresh each time -----
function pCode(lang, code, setup) {
  if (lang === "js") { const r = execute(code); return Promise.resolve(r.error ? null : r.text); }
  return demoLang(lang, code, setup).then(function (r) { return r.message ? null : r.text; });
}
function pPerturb(text) {
  const out = [];
  const re = /-?\d+(\.\d+)?/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const v = Number(m[0]);
    [v + 1, v - 1, v * 2, v + 10].forEach(function (nv) {
      if (nv === v) return;
      out.push(text.slice(0, m.index) + String(nv) + text.slice(m.index + m[0].length));
    });
  }
  const lines = text.split("\n");
  if (lines.length > 1) { out.push(lines.slice(0, -1).join("\n")); out.push(lines.slice().reverse().join("\n")); }
  if (/[a-z]/.test(text)) out.push(text.toUpperCase());
  return pShuffle(out);
}
const GENS = [
  { lang: "js", make: function () {
    const a = pRange(2, 9), b = pRange(2, 9), c = pRange(2, 9);
    const head = "let a = " + a + ";\nlet b = " + b + ";\n";
    return { code: head + "console.log(a + b * " + c + ");", alts: [head + "console.log((a + b) * " + c + ");", head + "console.log(a * b + " + c + ");", head + "console.log(a + b + " + c + ");"], why: "whyArith" };
  } },
  { lang: "js", make: function () {
    const n = pRange(3, 6);
    const code = function (cond, add) { return "let total = 0;\nfor (let i = 1; " + cond + "; i++) {\n  total += " + add + ";\n}\nconsole.log(total);"; };
    return { code: code("i <= " + n, "i"), alts: [code("i < " + n, "i"), code("i <= " + (n + 1), "i"), code("i <= " + n, "i * 2")], why: "whyLoop" };
  } },
  { lang: "js", make: function () {
    const w = pPick(["hello", "coding", "phone", "robot", "apple", "banana", "window"]);
    const code = function (m, l) { return "let word = \"" + w + "\";\nconsole.log(word." + m + "());\nconsole.log(word.length" + l + ");"; };
    return { code: code("toUpperCase", ""), alts: [code("toLowerCase", ""), code("toUpperCase", " + 1"), code("toLowerCase", " - 1")], why: "whyString" };
  } },
  { lang: "js", make: function () {
    const v = [pRange(1, 9), pRange(10, 19), pRange(20, 29), pRange(30, 39)];
    const k = pRange(0, 2);
    const head = "let nums = [" + v.join(", ") + "];\n";
    return { code: head + "console.log(nums[" + k + "]);\nconsole.log(nums.length);", alts: [head + "console.log(nums[" + (k + 1) + "]);\nconsole.log(nums.length);", head + "console.log(nums[" + (k + 1) + "]);\nconsole.log(nums.length - 1);", head + "console.log(nums[nums.length]);\nconsole.log(nums.length);"], why: "whyList" };
  } },
  { lang: "js", make: function () {
    const t = pRange(5, 9) * 10, s = t + pPick([0, 0, -10, 10, 20]);
    const code = function (op1, op2) { return "let score = " + s + ";\nif (score " + op1 + " " + (t + 10) + ") {\n  console.log(\"A\");\n} else if (score " + op2 + " " + t + ") {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}"; };
    return { code: code(">=", ">="), alts: [code(">", ">"), code(">", ">="), code(">=", ">")], extra: ["A", "B", "C", "undefined"], why: "whyIf" };
  } },
  { lang: "js", make: function () {
    const m = pRange(2, 5), k = pRange(1, 5), a = pRange(2, 6);
    const code = function (body) { return "function f(x) {\n  return " + body + ";\n}\nconsole.log(f(" + a + "));"; };
    return { code: code("x * " + m + " + " + k), alts: [code("x + " + m + " * " + k), code("(x + " + k + ") * " + m), code("x * " + m)], why: "whyFunc" };
  } },
  { lang: "python", make: function () {
    const a = pRange(15, 49), b = pRange(3, 9);
    const head = "a = " + a + "\nb = " + b + "\n";
    return { code: head + "print(a // b)\nprint(a % b)", alts: [head + "print(a / b)\nprint(a % b)", head + "print(a % b)\nprint(a // b)", head + "print(a // b)\nprint(a // b)"], why: "whyDiv" };
  } },
  { lang: "python", make: function () {
    const n = pRange(4, 8);
    const code = function (r) { return "total = 0\nfor i in range(" + r + "):\n    total += i\nprint(total)"; };
    return { code: code("1, " + n), alts: [code("1, " + (n + 1)), code(String(n)), code("0, " + (n + 1))], why: "whyRange" };
  } },
  { lang: "python", make: function () {
    const w = pPick(["hello", "coding", "phone", "robot", "apple", "banana", "window"]);
    const code = function (i, m) { return "word = \"" + w + "\"\nprint(word." + m + "())\nprint(word[" + i + "])\nprint(len(word))"; };
    return { code: code(0, "upper"), alts: [code(-1, "upper"), code(0, "lower"), code(1, "upper")], why: "whyString" };
  } },
  { lang: "python", make: function () {
    const v = [pRange(1, 9), pRange(10, 19), pRange(20, 29), pRange(30, 39), pRange(40, 49)];
    const head = "items = [" + v.join(", ") + "]\n";
    return { code: head + "print(items[-1])\nprint(items[1])\nprint(len(items))", alts: [head + "print(items[0])\nprint(items[1])\nprint(len(items))", head + "print(items[-1])\nprint(items[2])\nprint(len(items))", head + "print(items[-1])\nprint(items[1])\nprint(len(items) - 1)"], why: "whyList" };
  } },
  { lang: "python", make: function () {
    const n = pRange(3, 30);
    const code = function (x, y) { return "n = " + n + "\nif n > " + x + ":\n    print(\"big\")\nelif n > " + y + ":\n    print(\"medium\")\nelse:\n    print(\"small\")"; };
    return { code: code(20, 10), alts: [code(10, 5), code(25, 15), code(15, 5)], extra: ["big", "medium", "small"], why: "whyIf" };
  } },
  { lang: "python", make: function () {
    const x = pRange(1, 9), y = pRange(10, 19), z = pRange(20, 29);
    const head = "d = {\"a\": " + x + ", \"b\": " + y + "}\n";
    return { code: head + "d[\"c\"] = " + z + "\nprint(len(d))\nprint(d[\"b\"])", alts: [head + "print(len(d))\nprint(d[\"b\"])", head + "d[\"c\"] = " + z + "\nprint(len(d))\nprint(d[\"a\"])", head + "d[\"c\"] = " + z + "\nprint(len(d))\nprint(d[\"c\"])"], why: "whyDict" };
  } },
  { lang: "python", make: function () {
    const n = pRange(5, 60);
    const code = function (cond) { return "n = " + n + "\nsteps = 0\nwhile " + cond + ":\n    n = n // 2\n    steps += 1\nprint(steps)"; };
    return { code: code("n > 1"), alts: [code("n > 0"), code("n > 2"), code("n >= 1")], why: "whyWhile" };
  } },
  { lang: "sql", make: function () {
    const n = pRange(2, 6);
    const code = function (op) { return "SELECT name FROM pets\nWHERE age " + op + " " + n + ";"; };
    return { code: code(">"), alts: [code(">="), code("<"), code("=")], why: "whyWhere" };
  } },
  { lang: "sql", make: function () {
    const k = pRange(2, 3);
    const code = function (dir, lim) { return "SELECT name, age FROM pets\nORDER BY age " + dir + "\nLIMIT " + lim + ";"; };
    return { code: code("DESC", k), alts: [code("ASC", k), code("DESC", k + 1), code("ASC", k + 1)], why: "whyOrder" };
  } },
  { lang: "sql", make: function () {
    const t = pPick(["cat", "dog", "bird"]);
    const code = function (type) { return "SELECT COUNT(*) FROM pets\nWHERE type = '" + type + "';"; };
    const others = ["cat", "dog", "bird"].filter(function (x) { return x !== t; });
    return { code: code(t), alts: [code(others[0]), code(others[1]), "SELECT COUNT(*) FROM pets;"], why: "whyCount" };
  } },
  { lang: "sql", make: function () {
    const k = pRange(1, 2);
    const code = function (having) { return "SELECT type, COUNT(*) FROM pets\nGROUP BY type" + having + ";"; };
    return { code: code("\nHAVING COUNT(*) > " + k), alts: [code(""), code("\nHAVING COUNT(*) >= " + k), code("\nHAVING COUNT(*) > " + (k + 1))], why: "whyGroup" };
  } },
  { lang: "sql", make: function () {
    const t = pPick(["cat", "dog"]);
    const w = t === "cat" ? pPick([4, 5, 10]) : pPick([7, 10, 20]);
    const code = function (op, type) { return "SELECT name FROM pets\nWHERE type = '" + type + "' AND weight " + op + " " + w + ";"; };
    return { code: code("<", t), alts: [code(">", t), code("<", t === "cat" ? "dog" : "cat"), code("<=", t)], why: "whyWhere" };
  } },
];
async function practiceGenerated(lang) {
  const list = GENS.filter(function (g) { return lang === "all" || g.lang === lang; });
  for (let tries = 0; tries < 8; tries++) {
    const g = pPick(list);
    const spec = g.make();
    const setup = g.lang === "sql" ? PRACTICE_SQL_SETUP : "";
    const correct = await pCode(g.lang, spec.code, setup);
    if (correct === null || correct === "") continue;
    if (g.lang === "sql" && correct.split("\n").length > 7) continue;
    const wrong = [];
    for (let i = 0; i < spec.alts.length; i++) {
      const r = await pCode(g.lang, spec.alts[i], setup);
      if (r !== null && r !== "" && r !== correct && wrong.indexOf(r) < 0) wrong.push(r);
    }
    (spec.extra || []).forEach(function (e) { if (e !== correct && wrong.indexOf(e) < 0) wrong.push(e); });
    pPerturb(correct).forEach(function (p) { if (p !== correct && wrong.indexOf(p) < 0) wrong.push(p); });
    if (wrong.length < 3) continue;
    const three = pShuffle(wrong).slice(0, 3);
    const options = pShuffle([correct].concat(three));
    return { id: "g" + Date.now() + ":" + tries, label: PTEXT.codeQ, q: g.lang === "sql" ? PTEXT.qQuery : PTEXT.qPrint, code: spec.code, options: options, answer: options.indexOf(correct), why: PTEXT[spec.why] || "", mono: true, shownAnswer: correct };
  }
  return null;
}

// ----- choosing the next question -----
function practicePickBank(topic) {
  const pool = practiceBank().filter(function (q) { return topic === "all" || q.topic === topic; });
  if (!pool.length) return null;
  let fresh = pool.filter(function (q) { return !practice.seen[q.id]; });
  if (!fresh.length) { pool.forEach(function (q) { delete practice.seen[q.id]; }); fresh = pool; }
  const item = pPick(fresh);
  practice.seen[item.id] = true;
  return practiceFromBank(item);
}
async function practiceNext() {
  const my = ++practice.token;
  const t = practice.topic;
  const box = practice.box;
  if (!box) return;
  box.innerHTML = "";
  box.appendChild(makeEl("p", "caption", PTEXT.loading));
  let q = null;
  let failed = false;
  if (t === "gen" || t === "gen:js" || t === "gen:python" || t === "gen:sql") {
    q = await practiceGenerated(t === "gen" ? "all" : t.slice(4));
    failed = !q;
  } else {
    let wantGen = "";
    if (t === "all") { if (pRand(5) === 0) wantGen = "js"; }
    else if (t.indexOf("u:") === 0) {
      const c = course[Number(t.slice(2))];
      if (c && c.lang === "python" && pRand(2) === 0) wantGen = "python";
      else if (c && c.lang === "sql" && pRand(2) === 0) wantGen = "sql";
      else if (c && isCodeUnit(c) && pRand(3) === 0) wantGen = "js";
    }
    if (wantGen) q = await practiceGenerated(wantGen);
    if (!q) q = practicePickBank(t);
  }
  if (my !== practice.token) return;
  practice.cur = q;
  practice.picked = -1;
  practice.done = false;
  practiceDraw(failed);
}

// ----- drawing -----
function practiceDraw(failed) {
  const box = practice.box;
  box.innerHTML = "";
  const q = practice.cur;
  if (!q) {
    box.appendChild(makeEl("p", "home-sub", failed ? PTEXT.genFail : PTEXT.empty));
    const again = makeEl("button", "btn btn-primary", PTEXT.next);
    again.type = "button";
    again.onclick = function () { practiceNext(); };
    box.appendChild(again);
    return;
  }
  const card = makeEl("div", "practice-card");
  const tag = makeEl("p", "practice-tag");
  tag.textContent = PTEXT.from + plain(q.label);
  card.appendChild(tag);
  const qp = makeEl("p", "practice-q");
  fillRich(qp, q.q);
  card.appendChild(qp);
  if (q.code) {
    const pre = makeEl("pre", "practice-code", q.code);
    pre.setAttribute("dir", "ltr");
    card.appendChild(pre);
  }
  const opts = makeEl("div", "practice-opts");
  const buttons = [];
  q.options.forEach(function (o, i) {
    const b = makeEl("button", q.mono ? "opt opt-code" : "opt");
    b.type = "button";
    if (q.mono) b.textContent = o; else fillRich(b, o);
    b.onclick = function () {
      if (practice.done) return;
      practice.picked = i;
      buttons.forEach(function (x, k) { x.className = (q.mono ? "opt opt-code" : "opt") + (k === i ? " picked" : ""); });
      submit.disabled = false;
    };
    buttons.push(b);
    opts.appendChild(b);
  });
  card.appendChild(opts);
  const msg = makeEl("div", "practice-msg");
  const actions = makeEl("div", "practice-actions");
  const submit = makeEl("button", "btn btn-primary", PTEXT.submit);
  submit.type = "button";
  submit.disabled = true;
  const next = makeEl("button", "btn btn-primary", PTEXT.next);
  next.type = "button";
  next.hidden = true;
  next.onclick = function () { practiceNext(); };
  submit.onclick = function () {
    if (practice.picked < 0 || practice.done) return;
    practice.done = true;
    const right = practice.picked === q.answer;
    practiceSaveStats(right);
    buttons.forEach(function (x, k) {
      const base = q.mono ? "opt opt-code" : "opt";
      if (k === q.answer) x.className = base + " right";
      else if (k === practice.picked) x.className = base + " wrong";
      else x.className = base;
      x.disabled = true;
    });
    msg.innerHTML = "";
    msg.appendChild(makeEl("p", right ? "practice-result ok" : "practice-result bad", right ? PTEXT.ok : PTEXT.bad));
    if (q.mono && !right) {
      msg.appendChild(makeEl("p", "caption", PTEXT.correctIs));
      const pre = makeEl("pre", "practice-code", q.shownAnswer);
      pre.setAttribute("dir", "ltr");
      msg.appendChild(pre);
    }
    if (q.why) { const w = makeEl("p", "practice-why"); fillRich(w, q.why); msg.appendChild(w); }
    submit.hidden = true;
    next.hidden = false;
    practiceDrawStats();
  };
  actions.appendChild(submit);
  actions.appendChild(next);
  card.appendChild(actions);
  card.appendChild(msg);
  box.appendChild(card);
}
function practiceDrawStats() {
  if (!practice.statsEl) return;
  const s = practiceStats();
  practice.statsEl.textContent = PTEXT.asked + s.asked + ". " + PTEXT.right + s.right;
}

function practiceTopics() {
  const list = [["all", PTEXT.all], ["gen", PTEXT.genAll], ["gen:js", PTEXT.genJs], ["gen:python", PTEXT.genPython], ["gen:sql", PTEXT.genSql], ["exam", PTEXT.exam]];
  const have = {};
  practiceBank().forEach(function (q) { have[q.topic] = true; });
  course.forEach(function (c, ci) { if (!c.exam && have["u:" + ci]) list.push(["u:" + ci, plain(c.title)]); });
  return list;
}
function showPractice() {
  homeOpen = true;
  homeView = "practice";
  document.documentElement.classList.add("home-open");
  const home = $("home");
  home.innerHTML = "";
  const top = makeEl("div", "practice-top");
  const back = makeEl("button", "linkbtn", PTEXT.back);
  back.type = "button";
  back.onclick = function () { practice.token++; showHome(); };
  top.appendChild(back);
  home.appendChild(top);
  home.appendChild(makeEl("h2", "home-title", PTEXT.title));
  home.appendChild(makeEl("p", "home-sub", PTEXT.sub));
  const pick = makeEl("div", "practice-pick");
  const lab = makeEl("label", "caption", PTEXT.topic);
  pick.appendChild(lab);
  const sel = makeEl("select", "practice-select");
  practiceTopics().forEach(function (t) {
    const o = makeEl("option", "", t[1]);
    o.value = t[0];
    if (t[0] === practice.topic) o.selected = true;
    sel.appendChild(o);
  });
  sel.onchange = function () { practice.topic = sel.value; practiceNext(); };
  pick.appendChild(sel);
  home.appendChild(pick);
  practice.statsEl = makeEl("p", "caption practice-stats");
  home.appendChild(practice.statsEl);
  practiceDrawStats();
  practice.box = makeEl("div", "practice-box");
  home.appendChild(practice.box);
  nav.after();
  window.scrollTo(0, 0);
  practiceNext();
}
