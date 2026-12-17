// app.js - connects the logic in engine.js to the screen
let current = Number(localStorage.getItem("step")) || 0;
applyReplacements(course);
if (typeof applyFixes === "function") applyFixes(course); if (typeof applyHabits === "function") applyHabits(course);
const endAt = course.findIndex(function (c) { return c.title === "כל הכבוד!"; });
if (endAt > -1) course.push(course.splice(endAt, 1)[0]);
const steps = buildSteps(course);
if (current >= steps.length) current = 0;

// ----- end-of-course exam: 20 random questions out of the bank, saved on the phone -----
const examCourse = course.find(function (c) { return c.exam; });
let examState = null;
function saveExam() { try { localStorage.setItem("exam", JSON.stringify(examState)); } catch (e) {} }
function newExam() {
  const n = examCourse.bank.length;
  const order = [];
  for (let i = 0; i < n; i++) order.push(i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = order[i];
    order[i] = order[j];
    order[j] = t;
  }
  examState = { picks: order.slice(0, examCourse.pick), answers: [], size: n, submitted: false };
  saveExam();
}
function loadExam() {
  if (!examCourse) return;
  try { examState = JSON.parse(localStorage.getItem("exam")); } catch (e) { examState = null; }
  if (!examState || !examState.picks || examState.picks.length !== examCourse.pick || examState.size !== examCourse.bank.length) newExam();
  if (typeof examState.submitted !== "boolean") examState.submitted = false;
}
loadExam();
function examQuestion(i) { return examCourse.bank[examState.picks[i]]; }
function examResultView(s) {
  const total = examCourse.pick;
  let right = 0;
  let answered = 0;
  const weak = [];
  examState.picks.forEach(function (bankIndex, i) {
    const q = examCourse.bank[bankIndex];
    const a = examState.answers[i];
    if (a !== undefined && a !== null) answered++;
    if (a === q.answer) right++;
    else if (weak.indexOf(q.topic) === -1) weak.push(q.topic);
  });
  if (!examState.submitted) {
    const open = [];
    examState.picks.forEach(function (bankIndex, i) { const v = examState.answers[i]; if (v === undefined || v === null) open.push(i + 1); });
    const before = ["ענית על " + answered + " מתוך " + total + " שאלות."];
    if (open.length) before.push("עדיין לא ענית על השאלות: " + open.join(", ") + ".");
    before.push("אפשר לחזור אחורה ולשנות תשובות כמה פעמים שרוצים. אחרי ההגשה אי אפשר לשנות, ואז תראו את הציון ואת התשובות הנכונות.");
    return {
      kind: "explain", ci: s.ci, title: s.title, paras: before,
      button: {
        label: "הגשת המבחן",
        onclick: function () {
          if (open.length && !window.confirm("עדיין לא ענית על " + open.length + " שאלות. להגיש בכל זאת?")) return;
          examState.submitted = true;
          saveExam();
          render();
        },
      },
    };
  }
  const paras = ["ענית נכון על " + right + " מתוך " + total + " שאלות."];
  if (right >= 18) paras.push("מצוין! שלטתם בחומר היטב.");
  else if (right >= 14) paras.push("עבודה טובה. כמעט הכול ברור.");
  else if (right >= 10) paras.push("התחלה טובה. כדאי לחזור על כמה נושאים.");
  else paras.push("כדאי לחזור על החומר ולנסות שוב. כל מבחן הוא תרגול.");
  if (answered < total) paras.push("לא ענית על " + (total - answered) + " שאלות. אפשר לחזור אליהן עם הכפתור הקודם.");
  if (weak.length) {
    paras.push("כדאי לחזור על הנושאים האלה:");
    weak.forEach(function (t) { paras.push("• " + t); });
  }
  return {
    kind: "explain", ci: s.ci, title: s.title, paras: paras,
    button: {
      label: "מבחן חדש",
      onclick: function () {
        newExam();
        current = steps.findIndex(function (x) { return x.ci === s.ci; });
        render();
      },
    },
  };
}

const stubs = {};
function $(id) {
  const el = document.getElementById(id);
  if (el) return el;
  if (!stubs[id]) stubs[id] = document.createElement("div");
  return stubs[id];
}

// Put text into an element. Pieces between backticks become left-to-right code.
function glueRich(parts) {
  // a short code piece never splits, and is not left alone at the start or end of a line:
  // it is tied to the word before it, and (when it is very short) to the word after it.
  // Only short neighbours are tied, so the tied piece always fits on a small screen.
  parts.forEach(function (p, i) {
    // a long English sentence stands on a line of its own, so the full stop after it is not needed
    if (p.code && p.v.length > 24 && (p.v.match(/ /g) || []).length >= 3 && parts[i + 1] && !parts[i + 1].code) parts[i + 1].v = parts[i + 1].v.replace(/^[.,]\s*/, "");
    if (!p.code || p.v.length > 24) return;
    const prev = parts[i - 1];
    const next = parts[i + 1];
    if (prev && !prev.code) {
      const m = prev.v.match(/(\S+) $/);
      if (m && m[1].length <= 10 && !/[,.:;]$/.test(m[1])) prev.v = prev.v.replace(/ $/, "\u00A0");
    }
    if (p.v.length <= 10 && next && !next.code) {
      const m = next.v.match(/^ (\S+)/);
      // no chains: a single word between two code pieces is tied to the one before it only
      const between = !!m && next.v.trim() === m[1] && !!parts[i + 2] && !!parts[i + 2].code;
      if (m && m[1].length <= 8 && !between) next.v = next.v.replace(/^ /, "\u00A0");
    }
  });
  return parts;
}
function fillRich(el, text) {
  el.innerHTML = "";
  glueRich(parseRich(text).map(function (p) { return { code: p.code, v: p.v }; })).forEach(function (part) {
    if (part.code) {
      const c = document.createElement("code");
      c.dir = "ltr";
      c.lang = "en";
      if (part.v.length <= 24) c.className = "nw";
      else if (part.v.length > 24 && (part.v.match(/ /g) || []).length >= 3) c.className = "blk";
      c.textContent = part.v;
      el.appendChild(c);
    } else {
      el.appendChild(document.createTextNode(part.v));
    }
  });
}

// ----- light / dark mode: follows the phone's setting, and the button can override it -----
function isDark() {
  const t = document.documentElement.getAttribute("data-theme");
  if (t) return t === "dark";
  return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
}
function showThemeIcon() { $("theme").textContent = isDark() ? "☀️" : "🌙"; }
const savedTheme = localStorage.getItem("theme");
if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
$("theme").onclick = function () {
  const next = isDark() ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  showThemeIcon();
};
showThemeIcon();

// ----- contents menu -----
course.forEach(function (c, ci) {
  const o = document.createElement("option");
  o.value = ci;
  o.textContent = plain(c.title);
  $("menu").appendChild(o);
});
$("menu").onchange = function () {
  const target = Number($("menu").value);
  current = steps.findIndex(function (s) { return s.ci === target; });
  render();
};

// The feedback card (hint, output, result) is shown only when it has something in it
function updateFeedback() {
  $("output").hidden = $("output").textContent === "";
  const any = !$("hint").hidden || !$("nudge").hidden || !$("output").hidden || $("result").textContent !== "";
  $("feedback").hidden = !any;
}

let quizPick = null;
function pickQuiz(j) {
  quizPick = j;
  const opts = $("options").children;
  for (let i = 0; i < opts.length; i++) opts[i].className = i === j ? "opt picked" : "opt";
  $("submitq").disabled = false;
}
$("submitq").onclick = function () {
  if (quizPick === null) return;
  $("quizactions").hidden = true;
  answerQuiz(quizPick);
};

function answerQuiz(choice) {
  const s = steps[current];
  const q = s.kind === "exam" ? examQuestion(s.exIndex) : s.quiz;
  if (s.kind === "exam" && !examState.submitted) {
    // before submitting an answer is only chosen: it can be changed, and nothing says if it is right
    examState.answers[s.exIndex] = choice;
    saveExam();
    const opts = $("options").children;
    for (let i = 0; i < opts.length; i++) opts[i].className = i === choice ? "opt picked" : "opt";
    $("result").textContent = "";
    $("result").className = "";
    updateFeedback();
    return;
  }
  const ok = choice === q.answer;
  if (s.kind === "quiz" && courseProgress.quiz[s.key] === undefined) {
    courseProgress.quiz[s.key] = ok ? 1 : 0;
    saveProgress();
  }
  const buttons = $("options").children;
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (i === q.answer) buttons[i].className = "opt right";
    else if (i === choice) buttons[i].className = "opt wrong";
  }
  fillRich($("result"), (ok ? "נכון! " : "לא נכון. ") + q.why);
  $("result").className = ok ? "ok" : "bad";
  updateFeedback();
}

function reviewUnanswered(q) {
  const buttons = $("options").children;
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (i === q.answer) buttons[i].className = "opt right";
  }
  fillRich($("result"), "לא ענית על השאלה הזו. " + q.why);
  $("result").className = "bad";
  updateFeedback();
}

function render() {
  homeOpen = false;
  document.documentElement.classList.remove("home-open");
  markOpened(steps[current].ci);
  if (steps[current].kind === "explain") markProgress("seen", steps[current].key);
  let s = steps[current];
  if (s.kind === "examResult") s = examResultView(s);
  const isExplain = s.kind === "explain";
  const isTask = s.kind === "task";
  const isExam = s.kind === "exam";
  const qz = isExam ? examQuestion(s.exIndex) : (s.kind === "quiz" ? s.quiz : null);
  const isQuiz = !!qz;
  $("menu").value = s.ci;
  $("step").textContent = "שלב " + (current + 1) + " מתוך " + steps.length;
  const percent = Math.round(((current + 1) / steps.length) * 100);
  $("bar").style.width = percent + "%";
  $("progress").setAttribute("aria-valuenow", String(percent));
  $("title").textContent = plain(s.title);
  $("ptitle").textContent = plain(shortTitle(s));
  updateUnitView();
  nav.after();

  $("explain").innerHTML = "";
  if (isExplain) {
    s.paras.forEach(function (text) {
      const p = document.createElement("p");
      fillRich(p, text);
      $("explain").appendChild(p);
    });
    if (s.trace) {
      const box = document.createElement("div");
      box.className = "trace";
      s.trace.forEach(function (row) {
        const line = document.createElement("div");
        line.className = "trow";
        const code = document.createElement("code");
        code.className = row[0].indexOf("\n") === -1 ? "tcode nowrap" : "tcode";
        code.dir = "ltr";
        code.lang = "en";
        code.textContent = row[0];
        const note = document.createElement("p");
        note.className = "tnote";
        fillRich(note, row[1]);
        line.appendChild(code);
        line.appendChild(note);
        box.appendChild(line);
      });
      $("explain").appendChild(box);
    }
    if (s.list) {
      const box = document.createElement("div");
      box.className = "list";
      s.list.forEach(function (row) {
        const item = document.createElement("div");
        item.className = "lrow";
        const label = document.createElement("strong");
        label.className = "llabel";
        fillRich(label, row[0]);
        const note = document.createElement("p");
        note.className = "lnote";
        fillRich(note, row[1]);
        item.appendChild(label);
        item.appendChild(note);
        box.appendChild(item);
      });
      $("explain").appendChild(box);
    }
    [["tip", s.tip], ["warn", s.warn]].forEach(function (pair) {
      if (!pair[1]) return;
      const box = document.createElement("div");
      box.className = "callout " + pair[0];
      const label = document.createElement("strong");
      label.textContent = pair[0] === "tip" ? "טיפ: " : "שימו לב: ";
      box.appendChild(label);
      const body = document.createElement("span");
      fillRich(body, pair[1]);
      box.appendChild(body);
      $("explain").appendChild(box);
    });
  }
  if (isExplain && s.button) {
    const b = document.createElement("button");
    b.className = "btn btn-primary";
    b.type = "button";
    b.textContent = s.button.label;
    b.onclick = s.button.onclick;
    $("explain").appendChild(b);
  }
  $("explain").hidden = !isExplain;

  const sample = isExplain ? (s.example || "") : (isQuiz ? (qz.code || "") : "");
  $("example").textContent = sample;
  $("example").className = sample.indexOf("\n") === -1 ? "nowrap" : "";
  const editable = isExplain && !!s.example;
  $("example").hidden = !sample || editable;
  $("exedit").hidden = !editable;
  $("exedit").value = editable ? s.example : "";
  if (editable) {
    const nl = s.example.replace(/\n+$/, "").split("\n").length;
    $("exedit").rows = Math.min(Math.max(nl, 2), 14);
    $("exedit").setAttribute("wrap", nl === 1 ? "off" : "soft");
  }
  $("exreset").hidden = !editable;
  $("demo").hidden = !(isExplain && s.example);
  if (s.lang && typeof preloadLang === "function") preloadLang(s.lang);
  $("demo").textContent = isExplain && s.html ? "הצג תוצאה" : "הרץ דוגמה";
  const isHtmlTask = isTask && !!s.task.html;
  const isCoach = isTask && !!s.task.coach;
  $("run").textContent = isHtmlTask || isCoach ? "בדוק" : "הרץ";
  $("output").dir = isHtmlTask || isCoach ? "rtl" : "ltr";
  $("code").dir = isCoach ? "rtl" : "ltr";
  $("code").lang = isHtmlTask ? "en" : isCoach ? "he" : "";
  showPreview(isHtmlTask ? s.task.start : null);

  $("desc").hidden = isExplain;
  if (isTask) fillRich($("desc"), s.task.desc);
  if (isQuiz) fillRich($("desc"), qz.q);
  $("code").hidden = !isTask;
  $("run").hidden = !isTask;
  $("hintbtn").hidden = !isTask || isCoach;
  if (isTask) {
    $("code").value = s.task.start;
    const n = s.task.start.split("\n").length;
    $("code").style.height = n > 6 ? Math.min(30, n * 1.6 + 2) + "rem" : "";
  }

  $("options").innerHTML = "";
  if (isQuiz) {
    qz.options.forEach(function (opt, j) {
      const b = document.createElement("button");
      b.className = "opt";
      b.type = "button";
      fillRich(b, opt);
      b.onclick = function () { if (s.kind === "quiz") pickQuiz(j); else answerQuiz(j); };
      $("options").appendChild(b);
    });
  }
  $("options").hidden = !isQuiz;
  quizPick = null;
  $("submitq").disabled = true;
  $("quizactions").hidden = s.kind !== "quiz";

  $("hint").hidden = true;
  $("hint").textContent = "";
  $("nudge").hidden = true;
  $("nudge").textContent = "";
  $("hintbtn").textContent = "רמז";
  $("output").textContent = "";
  $("result").textContent = "";
  $("result").className = "";
  updateFeedback();

  if (isExam) {
    const given = examState.answers[s.exIndex];
    if (given !== undefined && given !== null) answerQuiz(given);
    else if (examState.submitted) reviewUnanswered(qz);
  }
  // (previous / next state is set in updateUnitView)
  localStorage.setItem("step", current);

  // small slide-in animation each time the screen changes
  const card = $("mainCard");
  card.classList.remove("enter");
  void card.offsetWidth;
  card.classList.add("enter");
  window.scrollTo(0, 0);
}

function showPreview(code) {
  $("preview").hidden = code === null;
  $("previewlabel").hidden = code === null;
  if (code !== null) $("preview").srcdoc = previewDoc(code);
}
// held-down backspace: at most one character per 120 ms, never whole words
(function () {
  let last = 0;
  function slow(el) {
    if (!el || !el.addEventListener) return;
    el.addEventListener("beforeinput", function (e) {
      if (e.isComposing) return;
      if (e.inputType !== "deleteContentBackward" && e.inputType !== "deleteWordBackward") return;
      const now = Date.now();
      if (now - last < 70) { e.preventDefault(); return; }
      last = now;
      if (e.inputType === "deleteWordBackward" && el.selectionStart === el.selectionEnd && el.selectionStart > 0) {
        e.preventDefault();
        el.setRangeText("", el.selectionStart - 1, el.selectionStart, "end");
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }
    });
  }
  slow($("code"));
  slow($("exedit"));
})();
$("code").oninput = function () { const s = steps[current]; if (s.kind === "task" && s.task.html) showPreview($("code").value); };
function exampleCode() { return $("exedit").hidden ? steps[current].example : $("exedit").value; }
$("exreset").onclick = function () {
  $("exedit").value = steps[current].example;
  $("output").textContent = "";
  $("result").textContent = "";
  $("result").className = "";
  if (steps[current].html) showPreview(null);
  updateFeedback();
};
async function runLangDemo() {
  const s = steps[current];
  const at = current;
  fillRich($("result"), LOADING_TEXT);
  $("result").className = "";
  updateFeedback();
  const r = await demoLang(s.lang, exampleCode(), s.setup);
  if (at !== current) return;
  $("output").textContent = r.text;
  if (r.message) { fillRich($("result"), r.message); $("result").className = "bad"; }
  else { $("result").textContent = ""; $("result").className = ""; }
  updateFeedback();
}
async function runLangTask() {
  const s = steps[current];
  const at = current;
  fillRich($("result"), LOADING_TEXT);
  $("result").className = "";
  updateFeedback();
  const r = await checkLang(s.task, $("code").value, s.lang, s.setup);
  if (r.ok) markProgress("tasks", s.key);
  if (at !== current) return;
  $("output").textContent = r.output;
  fillRich($("result"), r.message);
  $("result").className = r.ok ? "ok" : "bad";
  updateFeedback();
}
$("demo").onclick = function () {
  if (steps[current].lang) { runLangDemo(); return; }
  if (steps[current].html) { showPreview(exampleCode()); return; }
  const r = execute(exampleCode());
  $("output").textContent = r.text;
  if (r.error) {
    fillRich($("result"), friendlyError(r.error));
    $("result").className = "bad";
  } else {
    $("result").textContent = "";
    $("result").className = "";
  }
  updateFeedback();
};
$("run").onclick = function () {
  if (steps[current].lang) { runLangTask(); return; }
  if (steps[current].task.html) showPreview($("code").value);
  const r = checkTask(steps[current].task, $("code").value);
  $("output").textContent = r.output;
  fillRich($("result"), r.message);
  $("result").className = r.ok ? "ok" : "bad";
  if (r.ok) markProgress("tasks", steps[current].key);
  updateFeedback();
};
$("hintbtn").onclick = function () {
  const t = steps[current].task;
  if (t.nudge && $("nudge").hidden) {
    fillRich($("nudge"), t.nudge);
    $("nudge").hidden = false;
    $("hintbtn").textContent = "הצג פתרון";
  } else {
    $("hint").textContent = t.hint;
    $("hint").hidden = false;
  }
  updateFeedback();
};
$("prev").onclick = function () { if (current > 0 && steps[current - 1].ci === steps[current].ci) { current--; render(); } };
$("next").onclick = function () { if (current < steps.length - 1) { current++; render(); } };

fillRich($("credit"), "סדר הנושאים בהשראת תוכנית הלימודים הפתוחה של `freeCodeCamp` (`freecodecamp.org`)");
// ----- progress: what was explained, solved and answered, saved on the phone -----
let courseProgress = { seen: {}, tasks: {}, quiz: {}, opened: {} };
try {
  const savedProgress = JSON.parse(localStorage.getItem("courseProgress"));
  if (savedProgress && savedProgress.seen && savedProgress.tasks && savedProgress.quiz) courseProgress = savedProgress;
} catch (e) {}
if (!courseProgress.opened) courseProgress.opened = {};
const keyCounters = {};
steps.forEach(function (s) {
  const k = s.ci + "|" + s.kind;
  keyCounters[k] = (keyCounters[k] || 0) + 1;
  s.key = course[s.ci].title + "|" + s.kind + "|" + keyCounters[k];
});
function saveProgress() { try { localStorage.setItem("courseProgress", JSON.stringify(courseProgress)); } catch (e) {} }
function markOpened(ci) {
  const t = course[ci].title;
  if (!courseProgress.opened[t]) { courseProgress.opened[t] = 1; saveProgress(); }
}
function markProgress(kind, key) {
  if (!courseProgress[kind][key]) { courseProgress[kind][key] = 1; saveProgress(); }
}


// ----- the lesson screen: back link, tabs, dots, counter -----
const TAB_NAMES = { explain: "הסבר", task: "תרגול", quiz: "חידון", exam: "שאלות", examResult: "תוצאה" };
function tabName(c, kind) { return c.exam && kind === "explain" ? "הוראות" : TAB_NAMES[kind]; }
function shortTitle(s) {
  const t = course[s.ci].title;
  if (s.title.indexOf(t + " - ") === 0) return s.title.slice(t.length + 3);
  if (s.title === t) return tabName(course[s.ci], s.kind) || t;
  return s.title;
}
function stepDone(s) {
  if (s.kind === "explain") return !!courseProgress.seen[s.key];
  if (s.kind === "task") return !!courseProgress.tasks[s.key];
  if (s.kind === "quiz") return courseProgress.quiz[s.key] !== undefined;
  return false;
}
function unitIndexes(ci, kind) {
  const list = [];
  steps.forEach(function (s, i) { if (s.ci === ci && (!kind || s.kind === kind)) list.push(i); });
  return list;
}
function updateUnitView() {
  const cur = steps[current];
  const ci = cur.ci;
  const c = course[ci];
  $("unitname").textContent = plain(c.title);
  const kinds = [];
  steps.forEach(function (s) { if (s.ci === ci && kinds.indexOf(s.kind) === -1) kinds.push(s.kind); });
  const tabs = $("tabs");
  tabs.innerHTML = "";
  tabs.hidden = kinds.length < 2;
  kinds.forEach(function (k) {
    const b = makeEl("button", k === cur.kind ? "tab on" : "tab", tabName(c, k));
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", k === cur.kind ? "true" : "false");
    b.onclick = function () {
      const list = unitIndexes(ci, k);
      let target = list[0];
      for (let i = 0; i < list.length; i++) { if (!stepDone(steps[list[i]])) { target = list[i]; break; } }
      current = target;
      render();
    };
    tabs.appendChild(b);
  });
  const list = unitIndexes(ci, cur.kind);
  const pos = list.indexOf(current);
  const dots = $("dots");
  dots.innerHTML = "";
  dots.hidden = list.length < 2;
  if (list.length > 12) {
    const bar = makeEl("div", "dotbar");
    const fill = makeEl("div", "dotfill");
    fill.style.width = Math.round(((pos + 1) / list.length) * 100) + "%";
    bar.appendChild(fill);
    dots.appendChild(bar);
  } else {
    list.forEach(function (idx, k) {
      const d = makeEl("button", "dot" + (k === pos ? " cur" : "") + (stepDone(steps[idx]) ? " fin" : ""));
      d.type = "button";
      d.setAttribute("aria-label", "שלב " + (k + 1) + " מתוך " + list.length);
      d.onclick = function () { current = idx; render(); };
      dots.appendChild(d);
    });
  }
  $("counter").textContent = (pos + 1) + " מתוך " + list.length;
  const all = unitIndexes(ci);
  const atEnd = current === all[all.length - 1];
  $("prev").disabled = current === all[0];
  $("next").textContent = atEnd && current < steps.length - 1 ? "ליחידה הבאה" : "הבא";
  $("next").disabled = current === steps.length - 1;
  updateNoteCard();
}
$("back").onclick = function () { showHome(); };
$("resetunit").onclick = function () {
  const ci = steps[current].ci;
  if (!window.confirm("לאפס את ההתקדמות ביחידה הזו?")) return;
  steps.forEach(function (s) {
    if (s.ci !== ci) return;
    delete courseProgress.seen[s.key];
    delete courseProgress.tasks[s.key];
    delete courseProgress.quiz[s.key];
  });
  delete courseProgress.opened[course[ci].title];
  if (course[ci].exam) newExam();
  saveProgress();
  showHome();
};


// ----- the back button: our own list of visited screens (no browser history) -----
let homeOpen = false;
let homeView = "list";
let notesOpenCi = -1;
const nav = (function () {
  let stack = [];
  return {
    // call after every screen is drawn. A screen is the home list, or one unit (moving between its pages adds nothing)
    after: function () {
      if (homeOpen && (homeView === "notes" || homeView === "practice")) {
        if (!stack.length) stack.push({ id: "home" });
        if (stack[stack.length - 1].id !== homeView) stack.push({ id: homeView });
        return;
      }
      if (homeOpen) { stack = [{ id: "home" }]; return; }
      const id = "unit:" + steps[current].ci;
      const top = stack[stack.length - 1];
      if (top && top.id === id) { top.current = current; return; }
      if (!stack.length) stack.push({ id: "home" });
      stack.push({ id: id, current: current });
    },
    // go to the previous screen; false means there is none (we are at the root)
    back: function () {
      if (stack.length <= 1) return false;
      stack.pop();
      const t = stack[stack.length - 1];
      if (t.id === "home") showHome(); else if (t.id === "notes") showNotes(); else if (t.id === "practice") showPractice(); else { current = t.current; render(); }
      return true;
    },
    size: function () { return stack.length; },
  };
})();
(function () {
  const capApp = typeof window !== "undefined" && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (!capApp || !capApp.addListener) return;
  // once a listener exists, Capacitor leaves the button to us, so at the root we close the app ourselves
  capApp.addListener("backButton", function () { if (!nav.back()) capApp.exitApp(); });
})();


// ----- my notes: one note per unit, kept on the phone, with a way to copy them all -----
function loadNotes() {
  try { const n = JSON.parse(localStorage.getItem("notes") || "{}"); return n && typeof n === "object" ? n : {}; } catch (e) { return {}; }
}
function saveNotes(n) { try { localStorage.setItem("notes", JSON.stringify(n)); } catch (e) {} }
function noteOf(ci) { return loadNotes()[course[ci].title] || ""; }
function setNote(ci, text) {
  const n = loadNotes();
  if (text.trim()) n[course[ci].title] = text; else delete n[course[ci].title];
  saveNotes(n);
}
function noteCount() { return Object.keys(loadNotes()).length; }
function refreshNoteButton(ci) { $("notebtn").className = noteOf(ci) ? "notebtn has" : "notebtn"; }
function updateNoteCard() {
  const ci = steps[current].ci;
  const open = notesOpenCi === ci;
  $("notecard").hidden = !open;
  $("notebtn").setAttribute("aria-expanded", open ? "true" : "false");
  refreshNoteButton(ci);
  if (open) {
    $("notename").textContent = "הערות ליחידה: " + plain(course[ci].title);
    $("notetext").value = noteOf(ci);
    $("notestatus").textContent = "";
  }
}
$("notebtn").onclick = function () {
  const ci = steps[current].ci;
  notesOpenCi = notesOpenCi === ci ? -1 : ci;
  updateNoteCard();
  if (notesOpenCi === ci && $("notetext").focus) $("notetext").focus();
};
$("notetext").oninput = function () {
  const ci = steps[current].ci;
  setNote(ci, $("notetext").value);
  refreshNoteButton(ci);
  $("notestatus").textContent = "נשמר";
};
$("noteclear").onclick = function () {
  const ci = steps[current].ci;
  if (noteOf(ci) && !window.confirm("למחוק את ההערה ליחידה הזו?")) return;
  setNote(ci, "");
  updateNoteCard();
};
function allNotesText() {
  const n = loadNotes();
  const parts = [];
  course.forEach(function (c) { if (n[c.title]) parts.push(plain(c.title) + "\n" + n[c.title]); });
  return parts.length ? "ההערות שלי\n\n" + parts.join("\n\n") : "";
}
function copyText(text, done) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      return;
    }
  } catch (e) {}
  done(false);
}
function showNotes() {
  homeOpen = true;
  homeView = "notes";
  document.documentElement.classList.add("home-open");
  const home = $("home");
  home.innerHTML = "";
  const top = makeEl("div", "unitbar notes-top");
  const back = makeEl("button", "linkbtn", "חזרה לרשימה");
  back.type = "button";
  back.onclick = function () { showHome(); };
  top.appendChild(back);
  home.appendChild(top);
  home.appendChild(makeEl("h2", "home-title", "ההערות שלי"));
  const n = loadNotes();
  const withNotes = [];
  course.forEach(function (c, ci) { if (n[c.title]) withNotes.push(ci); });
  if (!withNotes.length) {
    home.appendChild(makeEl("p", "home-sub", "עוד אין הערות. בכל יחידה יש כפתור הערות, ושם אפשר לכתוב."));
  } else {
    home.appendChild(makeEl("p", "home-sub", "כל ההערות שכתבתם, לפי יחידה. אפשר להעתיק אותן ולשלוח."));
    const status = makeEl("p", "caption notes-status");
    const copy = makeEl("button", "btn btn-primary home-continue", "העתק הכול");
    copy.type = "button";
    copy.onclick = function () {
      const text = allNotesText();
      copyText(text, function (ok) {
        if (ok) { status.textContent = "הועתק. אפשר להדביק בשיחה."; return; }
        status.textContent = "ההעתקה האוטומטית לא עבדה. סמנו את הטקסט למטה והעתיקו ידנית.";
        let box = home.querySelector ? home.querySelector(".notes-all") : null;
        if (!box) { box = makeEl("textarea", "notes-all"); box.readOnly = true; home.appendChild(box); }
        box.value = text;
        if (box.select) box.select();
      });
    };
    home.appendChild(copy);
    home.appendChild(status);
    withNotes.forEach(function (ci) {
      const card = makeEl("div", "noteitem");
      const t = makeEl("button", "noteitem-title", plain(course[ci].title));
      t.type = "button";
      t.onclick = function () { notesOpenCi = ci; current = unitTarget(ci); render(); };
      card.appendChild(t);
      card.appendChild(makeEl("p", "noteitem-text", n[course[ci].title]));
      home.appendChild(card);
    });
  }
  nav.after();
  window.scrollTo(0, 0);
}

// ----- the home screen -----
const groupList = typeof UNIT_GROUPS !== "undefined" ? UNIT_GROUPS : [];
const blurbList = typeof UNIT_BLURBS !== "undefined" ? UNIT_BLURBS : {};
function groupOf(ci) {
  let name = groupList.length ? groupList[0][1] : "";
  for (let i = 0; i <= ci; i++) {
    groupList.forEach(function (g) { if (course[i].title.indexOf(g[0]) === 0) name = g[1]; });
  }
  return name;
}
function blurbOf(title) {
  let best = "";
  Object.keys(blurbList).forEach(function (k) { if (title.indexOf(k) === 0 && k.length > best.length) best = k; });
  return best ? blurbList[best] : "";
}
function unitStats(ci) {
  const c = course[ci];
  const st = { explainTotal: 0, explainSeen: 0, taskTotal: 0, taskDone: 0, quizTotal: 0, quizAnswered: 0, quizRight: 0, exam: !!c.exam, examAnswered: 0, examRight: 0, opened: !!courseProgress.opened[c.title] };
  steps.forEach(function (s) {
    if (s.ci !== ci) return;
    if (s.kind === "explain") { st.explainTotal++; if (courseProgress.seen[s.key]) st.explainSeen++; }
    else if (s.kind === "task") { st.taskTotal++; if (courseProgress.tasks[s.key]) st.taskDone++; }
    else if (s.kind === "quiz") {
      st.quizTotal++;
      const v = courseProgress.quiz[s.key];
      if (v !== undefined) { st.quizAnswered++; if (v === 1) st.quizRight++; }
    }
  });
  if (c.exam && examState) {
    examState.picks.forEach(function (bankIndex, i) {
      const a = examState.answers[i];
      if (a !== undefined && a !== null) st.examAnswered++;
      if (a === examCourse.bank[bankIndex].answer) st.examRight++;
    });
  }
  return st;
}
function unitStatus(st) {
  if (st.exam) return st.examAnswered === 0 ? (st.opened ? "progress" : "new") : (st.examAnswered >= examCourse.pick ? "done" : "progress");
  const total = st.explainTotal + st.taskTotal + st.quizTotal;
  const done = st.explainSeen + st.taskDone + st.quizAnswered;
  return done === 0 ? (st.opened ? "progress" : "new") : (done >= total ? "done" : "progress");
}
function unitTarget(ci) {
  let first = -1;
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i];
    if (s.ci !== ci) continue;
    if (first === -1) first = i;
    const finished = s.kind === "explain" ? courseProgress.seen[s.key] : s.kind === "task" ? courseProgress.tasks[s.key] : s.kind === "quiz" ? courseProgress.quiz[s.key] !== undefined : true;
    if (!finished) return i;
  }
  return first;
}
function makeEl(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
function makeChip(text, done) { return makeEl("span", done ? "chip done" : "chip", (done ? "\u2713 " : "") + text); }
function showHome() {
  homeOpen = true;
  homeView = "list";
  document.documentElement.classList.add("home-open");
  const home = $("home");
  home.innerHTML = "";
  home.appendChild(makeEl("h2", "home-title", "הקורס שלכם"));
  home.appendChild(makeEl("p", "home-sub", "לומדים צעד אחר צעד, ובודקים את עצמכם."));
  if (localStorage.getItem("step") !== null) {
    const cont = makeEl("button", "btn btn-primary home-continue", "המשיכו מהמקום שעצרתם");
    cont.type = "button";
    cont.onclick = function () { render(); };
    home.appendChild(cont);
  }
  const nc = noteCount();
  const notesBtn = makeEl("button", "btn btn-outline home-notes", nc ? "ההערות שלי (" + nc + ")" : "ההערות שלי");
  notesBtn.type = "button";
  notesBtn.onclick = function () { showNotes(); };
  home.appendChild(notesBtn);
  if (typeof showPractice === "function") {
    const practiceBtn = makeEl("button", "btn btn-primary home-practice", "תרגול: שאלות בלי סוף");
    practiceBtn.type = "button";
    practiceBtn.onclick = function () { showPractice(); };
    home.appendChild(practiceBtn);
  }
  let nextCi = -1;
  course.forEach(function (c, ci) { if (nextCi === -1 && unitStatus(unitStats(ci)) !== "done") nextCi = ci; });
  let lastGroup = null;
  course.forEach(function (c, ci) {
    const group = groupOf(ci);
    if (group !== lastGroup) { home.appendChild(makeEl("h3", "home-group", group)); lastGroup = group; }
    const st = unitStats(ci);
    const status = unitStatus(st);
    const card = makeEl("button", "unit " + status + (ci === nextCi ? " next" : ""));
    card.type = "button";
    const head = makeEl("span", "unit-head");
    head.appendChild(makeEl("span", "unit-title", plain(c.title)));
    head.appendChild(makeEl("span", "unit-status", status === "done" ? "\u2713 הושלם" : status === "progress" ? "\u25D0 בתהליך" : "\u25CB עוד לא התחלתם"));
    card.appendChild(head);
    const blurb = blurbOf(c.title);
    if (blurb) { const p = makeEl("span", "unit-blurb"); fillRich(p, blurb); card.appendChild(p); }
    const meta = makeEl("span", "unit-meta");
    if (st.exam) {
      if (st.examAnswered >= examCourse.pick) meta.appendChild(makeChip("ציון אחרון: " + st.examRight + " מתוך " + examCourse.pick, true));
      else meta.appendChild(makeChip(st.examAnswered === 0 ? "המבחן טרם נעשה" : "נענו " + st.examAnswered + " מתוך " + examCourse.pick, false));
    } else {
      if (st.explainTotal) meta.appendChild(makeChip("הסבר: " + st.explainSeen + " מתוך " + st.explainTotal, st.explainSeen === st.explainTotal));
      if (st.taskTotal) meta.appendChild(makeChip("תרגול: " + st.taskDone + " מתוך " + st.taskTotal, st.taskDone === st.taskTotal));
      if (st.quizTotal) {
        const all = st.quizAnswered === st.quizTotal;
        meta.appendChild(makeChip(st.quizAnswered === 0 ? "חידון: טרם נעשה" : all ? "חידון: " + st.quizRight + " מתוך " + st.quizTotal + " נכון" : "חידון: נענו " + st.quizAnswered + " מתוך " + st.quizTotal, all));
      }
    }
    card.appendChild(meta);
    if (ci === nextCi) card.appendChild(makeEl("span", "unit-next", "המשך"));
    card.onclick = function () { current = unitTarget(ci); render(); };
    home.appendChild(card);
  });
  nav.after();
  window.scrollTo(0, 0);
}
$("homebtn").onclick = function () {
  if (document.documentElement.classList.contains("home-open")) render();
  else showHome();
};
if (localStorage.getItem("step") === null) showHome(); else render();
