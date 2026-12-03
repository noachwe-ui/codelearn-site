// fixes.js - Batch 1 corrections. Runs on the final course, after applyReplacements.
// It works whether a lesson uses "explain" or "pages", and whether code is inside backticks or not.
// After it runs, applyFixes.report lists every edit and whether it was applied.
function applyFixes(course) {
  const report = [];
  function log(name, ok) { report.push({ name: name, ok: !!ok }); }
  function lesson(prefix) { return course.find(function (c) { return c.title.indexOf(prefix) === 0; }); }
  function strip(s) { return String(s).replace(/`/g, ""); }
  function task(fn) {
    let found = null;
    course.forEach(function (c) { (c.tasks || []).forEach(function (t) { if (t.fn === fn) found = t; }); });
    return found;
  }
  // every piece of lesson text, as [container, key]
  function slots(c) {
    const out = [];
    (c.explain || []).forEach(function (_, i) { out.push([c.explain, i]); });
    (c.pages || []).forEach(function (pg) {
      (pg.text || []).forEach(function (_, i) { out.push([pg.text, i]); });
      ["tip", "warn"].forEach(function (k) { if (pg[k]) out.push([pg, k]); });
    });
    return out;
  }
  // Replace a sentence inside the lesson text. "olds" are alternative spellings of the same sentence.
  function replaceText(prefix, olds, neu, name) {
    const c = lesson(prefix);
    let done = false;
    if (c && c.v2) { log(name + " (covered by the rewritten lesson)", true); return; }
    if (c) {
      slots(c).forEach(function (s) {
        const text = s[0][s[1]];
        if (typeof text !== "string") return;
        olds.forEach(function (old) {
          if (!done && text.indexOf(old) > -1) { s[0][s[1]] = text.replace(old, function () { return neu; }); done = true; }
        });
      });
    }
    log(name, done);
  }
  // Add paragraph(s) after the paragraph that contains "anchor" (ignoring backticks), or at the end.
  function addParagraphs(prefix, anchor, paras, name) {
    const c = lesson(prefix);
    let done = false;
    if (c && c.v2) { log(name + " (covered by the rewritten lesson)", true); return; }
    if (c) {
      const list = c.explain || (c.pages && c.pages[c.pages.length - 1].text);
      if (list) {
        let at = list.length;
        if (anchor) {
          const i = list.findIndex(function (t) { return strip(t).indexOf(anchor) > -1; });
          if (i > -1) at = i + 1;
        }
        Array.prototype.splice.apply(list, [at, 0].concat(paras));
        done = true;
      }
    }
    log(name, done);
  }
  function setField(fn, name, fnEdit, label) {
    const t = task(fn);
    let done = false;
    if (t) { done = fnEdit(t) !== false; }
    log(label + " (" + name + ")", done);
  }

  // 1. Intro: JSON.parse appears before it is taught
  (function () {
    const c = lesson("ברוכים הבאים");
    let done = false;
    if (c && c.pages) {
      c.pages.forEach(function (pg) {
        if (pg.example && pg.example.indexOf("JSON.parse") > -1 && !pg.tip) {
          pg.tip = "זו תצוגה מקדימה של התמונה הגדולה. אין צורך להבין עכשיו את `JSON.parse` או את האובייקטים, נלמד אותם בהמשך הקורס.";
          done = true;
        }
      });
    }
    log("intro: JSON.parse preview note", done);
  })();

  // 2. Lesson 11 (while): the warning was out of date
  replaceText("שיעור 11:",
    ["אזהרה: לולאה אינסופית תתקע את האפליקציה. אם זה קרה, סגרו אותה לגמרי ופתחו מחדש."],
    "אזהרה: לולאה אינסופית היא טעות נפוצה. האפליקציה תעצור אותה אחרי זמן קצר ותציג הודעה, אבל בתוכנות אמיתיות לולאה כזו יכולה לתקוע את כל התוכנית.",
    "lesson 11: infinite loop warning");

  // 3. Lesson 13: arrow functions with braces need return
  addParagraphs("שיעור 13:", "פונקציית חץ",
    ["אפשר לכתוב פונקציית חץ גם עם סוגריים מסולסלים: `(n) => { return n * 2; }`. כשיש סוגריים מסולסלים צריך לכתוב `return` בעצמכם, ובלעדיו הפונקציה מחזירה `undefined`. בלי סוגריים מסולסלים, התוצאה מוחזרת אוטומטית."],
    "lesson 13: braces and return");

  // 4. Lesson 14: map with braces and no return
  addParagraphs("שיעור 14:", "לא משנות את המערך המקורי",
    ["טעות נפוצה: לכתוב `nums.map(n => { n * 2 })` עם סוגריים מסולסלים ובלי `return`. התוצאה היא מערך מלא ב-`undefined`. או שמסירים את הסוגריים המסולסלים, או שמוסיפים `return`. ב-`forEach` משתמשים בדרך כלל בסוגריים מסולסלים, כי לא צריך להחזיר ערך."],
    "lesson 14: map without return");

  // 5. Lesson 9: looping over the letters of a string
  addParagraphs("שיעור 9:", "",
    ["אפשר לעבור על האותיות של מחרוזת בלולאה, בדיוק כמו על איברי מערך: `for (let ch of \"abc\")` נותנת בכל סבב אות אחת."],
    "lesson 9: for...of over a string");

  // 6. Lesson 7: console.log is a function; parameter vs argument
  addParagraphs("שיעור 7:", "",
    ["גם `console.log` שהכרתם בשיעור הראשון היא פונקציה, שמישהו כתב מראש בשבילכם. כשכותבים `console.log(\"Hello\")`, מפעילים אותה ומעבירים לה את הטקסט `\"Hello\"`.",
     "הנתונים שהפונקציה מקבלת נקראים פרמטרים. הערכים שמעבירים לה בפועל בשעת ההפעלה נקראים ארגומנטים. ב-`twice(5)` המספר `5` הוא ארגומנט, וב-`function twice(n)` השם `n` הוא פרמטר."],
    "lesson 7: console.log is a function, parameter vs argument");

  // 7. Lesson 17: how the sort comparison works
  addParagraphs("שיעור 17:", "ממיינת מערך",
    ["איך `(a, b) => a - b` עובדת? המחשב משווה זוגות של איברים. אם התוצאה שלילית, `a` יבוא לפני `b`. אם היא חיובית, `b` יבוא לפני `a`. למשל כשמשווים את `9` ו-`10`, הביטוי `9 - 10` נותן `-1`, ולכן `9` בא לפני `10`."],
    "lesson 17: how the sort comparison works");

  // 8-9. Wording: plural imperative, and the name of %
  replaceText("שיעור 2:",
    ["קח את הערך הנוכחי, הוסף 5, ושמור חזרה", "קח את הערך הנוכחי, הוסף `5`, ושמור חזרה"],
    "קחו את הערך הנוכחי, הוסיפו 5 ושמרו חזרה",
    "lesson 2: plural imperative in the tip");
  replaceText("שיעור 3:",
    ["ו-`%` שארית החילוק.", "ו-% שארית החילוק."],
    "ו-`%` שארית החילוק, שנקראת גם מודולו.",
    "lesson 3: % is also called modulo");

  // 10. findMax: empty array
  setField("findMax", "empty array", function (t) {
    if (t.desc.indexOf("null") === -1) t.desc = t.desc + ". אם המערך ריק, החזירו `null`";
    const has = t.tests.some(function (x) { return JSON.stringify(x[0]) === "[[]]"; });
    if (!has) t.tests.push([[[]], null]);
    if (t.hint.indexOf("length === 0") === -1) {
      const before = t.hint;
      t.hint = t.hint.replace("function findMax(list) {\n", "function findMax(list) {\n  if (list.length === 0) {\n    return null;\n  }\n");
      if (t.hint === before) return false;
    }
    t.whyFail = (t.whyFail || []).concat([{ when: "findMax([])", say: "למערך ריק אין מקסימום. בדקו את האורך לפני שאתם קוראים ל-`list[0]`." }]);
  }, "findMax handles an empty array");

  // 11. reverseString: for...of on a string
  setField("reverseString", "for...of note", function (t) {
    if (t.desc.indexOf("for...of") === -1) t.desc = t.desc + " (אפשר לעבור על האותיות של מחרוזת עם `for...of`, כמו על איברי מערך)";
  }, "reverseString mentions for...of");

  // 12. fizz: specific message when 3 is checked before 15
  setField("fizz", "whyFail", function (t) {
    const say = "המספר מתחלק גם ב-3 וגם ב-5. אם בודקים קודם חלוקה ב-3, הפונקציה חוזרת מיד ולא מגיעה לבדיקה של שניהם. בדקו קודם את המקרה הספציפי ביותר.";
    t.whyFail = (t.whyFail || []).concat([{ when: "fizz(15)", say: say }, { when: "fizz(30)", say: say }]);
  }, "fizz explains the order of checks");

  // 13. Tasks that must leave their input unchanged
  ["sortNumbers", "discount"].forEach(function (fn) {
    setField(fn, "unchanged", function (t) { t.unchanged = true; }, "unchanged check");
  });

  // 15. Two hints that were not complete solutions (fixed here, or already complete)
  (function () {
    const c6 = lesson("שיעור 6:");
    const c11 = lesson("שיעור 11:");
    let ok6 = false, ok11 = false;
    const t6 = c6 && c6.tasks && c6.tasks[0];
    if (t6) {
      if (t6.hint.indexOf("console.log(i)") > -1 && t6.hint.indexOf("for") === -1) {
        t6.hint = "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}";
      }
      ok6 = t6.hint.indexOf("for") > -1;
    }
    const t11 = c11 && c11.tasks && c11.tasks[0];
    if (t11) {
      if (t11.hint.indexOf("let n") === -1) t11.hint = "let n = 1;\n" + t11.hint;
      ok11 = t11.hint.indexOf("let n") > -1;
    }
    log("lesson 6 task 1: hint is code, not a sentence", ok6);
    log("lesson 11 task 1: hint includes let n", ok11);
  })();

  // 14. Nudges: a first, gentler hint (a question, not the solution)
  const nudges = {
    fizz: "חשבו על מספר שמתחלק גם ב-`3` וגם ב-`5`, למשל `15`. איזה תנאי צריך להיבדק ראשון כדי שהוא יתפוס אותו?",
    findMax: "במה כדאי להתחיל את המקסימום: ב-`0`, או באיבר הראשון? חשבו על מערך שכולו מספרים שליליים. ומה אמור לקרות כשהמערך ריק?",
    reverseString: "אם עוברים על האותיות מהראשונה לאחרונה, איפה צריך להוסיף כל אות חדשה לתוצאה כדי שהסדר יתהפך: בסוף או בהתחלה?",
    sortNumbers: "הפקודה `sort` משנה את המערך המקורי. איך אפשר לעבוד על עותק שלו, כך שהמקור יישאר כמו שהוא?",
    isEven: "מה השארית של חילוק ב-`2` כשהמספר זוגי? ומה היא כשהוא אי-זוגי?",
    sumArray: "התחילו מסכום של `0`. מה צריך לעשות עם כל איבר במערך כדי שהסכום יגדל?",
    countWords: "לכל מילה צריך מונה. מה עושים כשהמילה כבר קיימת באובייקט, ומה עושים כשהיא מופיעה בפעם הראשונה?",
    oldest: "עברו על האנשים וזכרו מי הכי מבוגר עד עכשיו. מתי מחליפים אותו באדם אחר?",
    discount: "הנחה של `10` אחוז פירושה תשלום על `90` אחוז מהמחיר. ואיך יוצרים אובייקט חדש בלי לשנות את המקורי?",
    longestWord: "שמרו את המילה הארוכה ביותר שראיתם עד עכשיו. איך משווים אליה את האורך של מילה חדשה?",
    addItem: "קודם חפשו בלולאה אם הפריט כבר במלאי. מה עושים אם מצאתם אותו, ומה עושים אם לא מצאתם אותו עד סוף הלולאה?",
    tryDivide: "איפה צריך לזרוק את השגיאה, ובאיזה בלוק תופסים אותה כדי שהפונקציה תחזיר טקסט במקום להתרסק?",
    safeParse: "איזו שורה עלולה לזרוק שגיאה כשהטקסט לא תקין? שימו אותה בתוך `try`, וב-`catch` החזירו `null`.",
    describe: "מערך הוא סוג מיוחד: `typeof` נותן עבורו `\"object\"`. איזו בדיקה אחרת מזהה מערך, ואיפה כדאי לבדוק אותה?",
    report: "לכל פריט צריכה להיות שורה אחת בצורה `name: qty`. איזו פקודה הופכת כל פריט בלוח לשורה, ואיזו מחברת את השורות עם ירידת שורה?",
    lowStock: "קודם סננו את הפריטים שהכמות שלהם קטנה מ-`limit`, ואחר כך הפכו אותם לרשימה של שמות בלבד."
  };
  Object.keys(nudges).forEach(function (fn) {
    setField(fn, "nudge", function (t) { t.nudge = nudges[fn]; }, "nudge");
  });
  (function () {
    const c = lesson("שיעור 2:");
    let done = false;
    if (c && c.tasks) {
      c.tasks.forEach(function (t) {
        if (t.desc.indexOf("החליפו בין הערכים") > -1) {
          t.nudge = "אם תכתבו `a = b`, מה יקרה לערך הישן של `a`? איפה אפשר לשמור אותו לפני כן?";
          done = true;
        }
      });
    }
    log("nudge (swap two variables)", done);
  })();

  applyFixes.report = report;
  return report.filter(function (r) { return r.ok; }).length;
}
