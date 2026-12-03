course.push(
  { title: 'שיעור 16: סוגי נתונים והמרות',
    explain: [
      'לכל ערך בקוד יש סוג. הסוגים העיקריים: מספר (`number`), טקסט (`string`), אמת או שקר (`boolean`), ומערך.',
      'הפקודה `typeof` אומרת מה הסוג של ערך. שימו לב: `"5"` בין מרכאות הוא טקסט, ו-`5` בלי מרכאות הוא מספר, והם מתנהגים אחרת.',
      'אפשר להמיר בין סוגים: `Number("5")` הופכת טקסט למספר, ו-`String(5)` הופכת מספר לטקסט. אם הטקסט אינו מספר, התוצאה היא `NaN`, שמשמעותו "לא מספר".',
      'כדי לבדוק אם ערך הוא מערך משתמשים ב-`Array.isArray(value)`. הפקודה `typeof` נותנת `"object"` גם למערכים, ולכן היא לא מספיקה.'
    ],
    example: 'console.log(typeof 5);\nconsole.log(typeof "5");\nconsole.log(Number("5") + 3);\nconsole.log(Number("abc"));',
    tasks: [
      { desc: 'כתבו פונקציה `addStrings` שמקבלת שני טקסטים שמכילים מספרים, ומחזירה את סכומם כמספר. למשל `"2"` ו-`"3"` נותנים `5`, ולא `"23"`', start: 'function addStrings(a, b) {\n  \n}', fn: 'addStrings', tests: [[["2", "3"], 5], [["10", "15"], 25], [["0", "7"], 7]], hint: 'function addStrings(a, b) {\n  return Number(a) + Number(b);\n}' },
      { desc: 'כתבו פונקציה `isNumber` שמחזירה `true` אם הערך הוא מספר, ואחרת `false`. בדקו עם `typeof`', start: 'function isNumber(value) {\n  \n}', fn: 'isNumber', tests: [[[5], true], [["5"], false], [[true], false], [[0], true]], hint: 'function isNumber(value) {\n  return typeof value === "number";\n}' },
      { desc: 'כתבו פונקציה `describe` שמקבלת ערך ומחזירה את הסוג שלו כטקסט: `"number"`, `"string"`, `"boolean"`, ואם זה מערך: `"array"`', start: 'function describe(value) {\n  \n}', fn: 'describe', tests: [[[5], "number"], [["a"], "string"], [[[1, 2]], "array"], [[false], "boolean"]], hint: 'function describe(value) {\n  if (Array.isArray(value)) {\n    return "array";\n  }\n  return typeof value;\n}' }
    ],
    quiz: [
      { code: 'console.log("5" + 3);', q: 'מה יודפס?', options: ['`8`', '`53`', '`NaN`', 'שגיאה'], answer: 1, why: 'כש-`+` פוגש טקסט, הוא מחבר טקסטים. המספר 3 הופך לטקסט, והתוצאה היא `53`.' },
      { code: 'console.log(Number("abc"));', q: 'מה יודפס?', options: ['`0`', '`"abc"`', '`NaN`', 'שגיאה'], answer: 2, why: 'הטקסט `"abc"` אינו מספר, ולכן ההמרה נותנת `NaN`. זו לא שגיאה, אלא ערך מיוחד שמסמן שהתוצאה אינה מספר.' },
      { q: 'מה מחזיר `typeof [1, 2, 3]`?', options: ['`"array"`', '`"list"`', '`"object"`', '`"number"`'], answer: 2, why: '`typeof` נותן `"object"` עבור מערכים. כדי לזהות מערך משתמשים ב-`Array.isArray`.' }
    ] },
  { title: 'שיעור 17: חיפוש, מיון וצמצום במערכים',
    explain: [
      '`find` מחזירה את האיבר הראשון שעומד בתנאי, או `undefined` אם אין כזה. למשל `list.find(n => n > 10)`.',
      '`sort` ממיינת מערך, אבל בלי הוראות היא ממיינת לפי סדר האלף-בית של טקסט, ולכן `10` מגיע לפני `9`. למיון מספרים כותבים `list.sort((a, b) => a - b)`.',
      'שימו לב ש-`sort` משנה את המערך המקורי. כדי לא לשנות אותו, קודם מעתיקים אותו עם `list.slice()`.',
      '`reduce` מצמצמת מערך לערך אחד. היא מקבלת פונקציה וערך התחלתי: `list.reduce((sum, n) => sum + n, 0)` נותנת את הסכום.'
    ],
    example: 'let nums = [10, 9, 100];\nconsole.log(nums.slice().sort().join(","));\nconsole.log(nums.slice().sort((a, b) => a - b).join(","));\nconsole.log(nums.find(n => n > 50));\nconsole.log(nums.reduce((sum, n) => sum + n, 0));',
    tasks: [
      { desc: 'כתבו פונקציה `sortNumbers` שמקבלת מערך מספרים ומחזירה מערך חדש ממוין מהקטן לגדול, בלי לשנות את המערך המקורי', start: 'function sortNumbers(list) {\n  \n}', fn: 'sortNumbers', tests: [[[[3, 1, 2]], [1, 2, 3]], [[[10, 9, 100]], [9, 10, 100]], [[[]], []]], hint: 'function sortNumbers(list) {\n  return list.slice().sort((a, b) => a - b);\n}' },
      { desc: 'כתבו פונקציה `firstEven` שמחזירה את המספר הזוגי הראשון במערך (בעזרת `find`), או `undefined` אם אין כזה', start: 'function firstEven(list) {\n  \n}', fn: 'firstEven', tests: [[[[1, 3, 4, 6]], 4], [[[1, 3]], undefined], [[[8]], 8]], hint: 'function firstEven(list) {\n  return list.find(n => n % 2 === 0);\n}' },
      { desc: 'כתבו פונקציה `total` שמחזירה את סכום המערך בעזרת `reduce`', start: 'function total(list) {\n  \n}', fn: 'total', tests: [[[[1, 2, 3, 4]], 10], [[[]], 0], [[[5]], 5]], hint: 'function total(list) {\n  return list.reduce((sum, n) => sum + n, 0);\n}' },
      { desc: 'כתבו פונקציה `longestWord` שמקבלת מערך של מילים ומחזירה את הארוכה ביותר', start: 'function longestWord(words) {\n  \n}', fn: 'longestWord', tests: [[[["a", "abc", "ab"]], "abc"], [[["xx"]], "xx"], [[["hi", "hello", "hey"]], "hello"]], hint: 'function longestWord(words) {\n  let longest = words[0];\n  for (let w of words) {\n    if (w.length > longest.length) {\n      longest = w;\n    }\n  }\n  return longest;\n}' }
    ],
    quiz: [
      { code: 'let nums = [10, 9, 100];\nconsole.log(nums.sort().join(","));', q: 'מה יודפס?', options: ['`9,10,100`', '`10,100,9`', '`100,10,9`', '`10,9,100`'], answer: 1, why: 'בלי הוראות, `sort` ממיינת כמו טקסט: `"10"` ו-`"100"` מגיעים לפני `"9"`, כי התו `1` קודם לתו `9`.' },
      { code: 'console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));', q: 'מה יודפס?', options: ['`6`', '`16`', '`10`', '`123`'], answer: 1, why: 'הערך ההתחלתי הוא 10, ואליו מוסיפים 1, 2 ו-3. התוצאה היא `16`.' },
      { q: 'מה מחזירה `find` כשאף איבר לא עומד בתנאי?', options: ['`null`', '`0`', '`undefined`', 'שגיאה'], answer: 2, why: '`find` מחזירה `undefined` כשהיא לא מוצאת. בדקו את זה לפני שאתם משתמשים בתוצאה.' }
    ] },
  { title: 'שיעור 18: אובייקטים ורשימות נתונים',
    explain: [
      'בתוכנות אמיתיות המידע נשמר בדרך כלל כרשימה של אובייקטים, למשל רשימת עובדים, מוצרים או הזמנות. הכלים שלמדנו, `map`, `filter` ולולאות, עובדים גם עליהם.',
      'אפשר להשתמש באובייקט כמונה: שם הפריט הוא המפתח והכמות היא הערך. `counts[word]` קורא את הערך, ו-`counts[word] = 1` קובע אותו. אם המפתח עדיין לא קיים, הקריאה נותנת `undefined`.',
      'כדי לפצל טקסט למילים משתמשים ב-`text.split(" ")`, שמחזירה מערך. למשל `"a b"` הופך ל-`["a", "b"]`.'
    ],
    example: 'let text = "to be or to go";\nlet counts = {};\nfor (let w of text.split(" ")) {\n  if (counts[w]) {\n    counts[w] = counts[w] + 1;\n  } else {\n    counts[w] = 1;\n  }\n}\nconsole.log(counts.to);\nconsole.log(counts.go);',
    tasks: [
      { desc: 'כתבו פונקציה `getNames` שמקבלת מערך של אובייקטים עם `name` ומחזירה מערך של השמות בלבד (בעזרת `map`)', start: 'function getNames(people) {\n  \n}', fn: 'getNames', tests: [[[[{ name: "Dan", age: 20 }, { name: "Noa", age: 30 }]], ["Dan", "Noa"]], [[[]], []]], hint: 'function getNames(people) {\n  return people.map(p => p.name);\n}' },
      { desc: 'כתבו פונקציה `oldest` שמקבלת מערך של אנשים (עם `name` ו-`age`) ומחזירה את השם של המבוגר ביותר', start: 'function oldest(people) {\n  \n}', fn: 'oldest', tests: [[[[{ name: "Dan", age: 20 }, { name: "Noa", age: 30 }, { name: "Yael", age: 25 }]], "Noa"], [[[{ name: "Omer", age: 40 }]], "Omer"]], hint: 'function oldest(people) {\n  let best = people[0];\n  for (let p of people) {\n    if (p.age > best.age) {\n      best = p;\n    }\n  }\n  return best.name;\n}' },
      { desc: 'כתבו פונקציה `countWords` שמקבלת משפט ומחזירה אובייקט שבו כל מילה היא מפתח והערך הוא כמה פעמים היא מופיעה', start: 'function countWords(text) {\n  \n}', fn: 'countWords', tests: [[["a b a"], { a: 2, b: 1 }], [["x"], { x: 1 }], [["to be or not to be"], { to: 2, be: 2, or: 1, not: 1 }]], hint: 'function countWords(text) {\n  let counts = {};\n  for (let w of text.split(" ")) {\n    if (counts[w]) {\n      counts[w] = counts[w] + 1;\n    } else {\n      counts[w] = 1;\n    }\n  }\n  return counts;\n}' },
      { desc: 'כתבו פונקציה `discount` שמקבלת מוצר עם `name` ו-`price`, ואחוז הנחה, ומחזירה אובייקט חדש עם אותו שם והמחיר אחרי ההנחה. למשל מוצר במחיר 100 עם הנחה של 10 אחוז עולה 90', start: 'function discount(product, percent) {\n  \n}', fn: 'discount', tests: [[[{ name: "Book", price: 100 }, 10], { name: "Book", price: 90 }], [[{ name: "Pen", price: 20 }, 50], { name: "Pen", price: 10 }]], hint: 'function discount(product, percent) {\n  return { name: product.name, price: product.price - product.price * percent / 100 };\n}' }
    ],
    quiz: [
      { code: 'let counts = {};\ncounts["a"] = 1;\nconsole.log(counts["b"]);', q: 'מה יודפס?', options: ['`0`', '`null`', '`undefined`', 'שגיאה'], answer: 2, why: 'מפתח שלא קיים באובייקט נותן `undefined`, בלי שגיאה.' },
      { code: 'console.log("a-b-c".split("-").length);', q: 'מה יודפס?', options: ['`1`', '`3`', '`5`', '`"a-b-c"`'], answer: 1, why: '`split("-")` חותכת את הטקסט בכל מקום שיש בו `-` ומחזירה מערך עם שלושה איברים.' },
      { code: 'let p = { name: "Dan", age: 20 };\np.age = p.age + 1;\nconsole.log(p.age);', q: 'מה יודפס?', options: ['`20`', '`21`', '`"Dan"`', '`undefined`'], answer: 1, why: 'הערך `p.age` היה 20, ואחרי ההוספה הוא 21.' }
    ] },
  { title: 'שיעור 19: טיפול בשגיאות',
    explain: [
      'בתוכנות אמיתיות דברים משתבשים: משתמש מקליד טקסט במקום מספר, קובץ חסר, חיבור לאינטרנט נופל. תוכנה טובה מתמודדת עם זה בלי להתרסק.',
      'הבלוק `try` מריץ קוד שעלול להיכשל. אם נזרקת שגיאה, הריצה קופצת לבלוק `catch`, שבו מחליטים מה לעשות. שגיאה אפשר גם לזרוק בעצמנו עם `throw new Error("bad input")`.',
      '`JSON.parse` הופכת טקסט שנראה כמו מידע, למשל `"[1, 2]"`, למידע אמיתי. אם הטקסט לא תקין היא זורקת שגיאה, ולכן היא דוגמה טובה לשימוש ב-`try`.',
      'דרך נוספת להתגונן היא לבדוק את הקלט מראש עם `if`. כשאפשר, בדיקה מראש פשוטה יותר מ-`try` ו-`catch`.'
    ],
    example: 'function parse(text) {\n  try {\n    return JSON.parse(text);\n  } catch (e) {\n    return "bad input";\n  }\n}\nconsole.log(parse("[1, 2]"));\nconsole.log(parse("oops"));',
    tasks: [
      { desc: 'כתבו פונקציה `toNumberOrZero` שמקבלת טקסט ומחזירה אותו כמספר, ואם הוא לא מספר, מחזירה `0`. רמז: `isNaN` בודקת אם ערך הוא `NaN`', start: 'function toNumberOrZero(text) {\n  \n}', fn: 'toNumberOrZero', tests: [[["5"], 5], [["abc"], 0], [["3.5"], 3.5], [["x1"], 0]], hint: 'function toNumberOrZero(text) {\n  let n = Number(text);\n  if (isNaN(n)) {\n    return 0;\n  }\n  return n;\n}' },
      { desc: 'כתבו פונקציה `safeParse` שמקבלת טקסט ומחזירה את התוצאה של `JSON.parse`, ואם הטקסט לא תקין, מחזירה `null`. השתמשו ב-`try` וב-`catch`', start: 'function safeParse(text) {\n  \n}', fn: 'safeParse', tests: [[["[1,2]"], [1, 2]], [["not json"], null], [['{"a":1}'], { a: 1 }]], hint: 'function safeParse(text) {\n  try {\n    return JSON.parse(text);\n  } catch (e) {\n    return null;\n  }\n}' },
      { desc: 'כתבו פונקציה `tryDivide` שמחלקת `a` ב-`b`. אם `b` הוא `0`, זרקו שגיאה עם `throw`, ותפסו אותה עם `catch` כך שהפונקציה תחזיר `"error"`', start: 'function tryDivide(a, b) {\n  \n}', fn: 'tryDivide', tests: [[[10, 2], 5], [[7, 0], "error"], [[9, 3], 3]], hint: 'function tryDivide(a, b) {\n  try {\n    if (b === 0) {\n      throw new Error("zero");\n    }\n    return a / b;\n  } catch (e) {\n    return "error";\n  }\n}' }
    ],
    quiz: [
      { q: 'מתי רץ הבלוק `catch`?', options: ['תמיד, אחרי `try`', 'רק אם נזרקה שגיאה בתוך `try`', 'רק אם `try` הצליח', 'לעולם לא'], answer: 1, why: 'הבלוק `catch` רץ רק כשנזרקה שגיאה בתוך `try`. אם הכול עבר בשלום, מדלגים עליו.' },
      { code: 'try {\n  console.log("A");\n  null.x;\n  console.log("B");\n} catch (e) {\n  console.log("C");\n}', q: 'מה יודפס?', options: ['`A` ואז `B`', '`A` ואז `C`', '`A`, `B` ואז `C`', '`C` בלבד'], answer: 1, why: 'הקוד מדפיס `A`, ואז `null.x` זורקת שגיאה, ולכן מדלגים על `B` וקופצים אל `catch`, שמדפיס `C`.' }
    ] },
  { title: 'פרויקט 3: ניהול מלאי',
    explain: [
      'בפרויקט הזה תבנו את הלב של מערכת מלאי לחנות: הוספת פריטים, ספירה, דוח ובדיקת מלאי נמוך. כל פריט הוא אובייקט עם `name` ו-`qty`, והמלאי הוא מערך של פריטים.',
      'כל משימה נבדקת בבדיקות אוטומטיות. בכל שלב הפונקציות מהשלבים הקודמים כבר כתובות בשבילכם.'
    ],
    tasks: [
      { desc: 'כתבו פונקציה `addItem` שמקבלת מלאי, שם וכמות. אם הפריט כבר קיים, מוסיפים לכמות שלו. אחרת מוסיפים פריט חדש. הפונקציה מחזירה את המלאי', start: 'function addItem(items, name, qty) {\n  \n}', fn: 'addItem', tests: [[[[], "milk", 2], [{ name: "milk", qty: 2 }]], [[[{ name: "milk", qty: 2 }], "milk", 3], [{ name: "milk", qty: 5 }]], [[[{ name: "milk", qty: 2 }], "eggs", 12], [{ name: "milk", qty: 2 }, { name: "eggs", qty: 12 }]]], hint: 'function addItem(items, name, qty) {\n  for (let item of items) {\n    if (item.name === name) {\n      item.qty = item.qty + qty;\n      return items;\n    }\n  }\n  items.push({ name: name, qty: qty });\n  return items;\n}' },
      { desc: 'כתבו פונקציה `totalItems` שמקבלת מלאי ומחזירה את סך כל הכמויות', start: 'function addItem(items, name, qty) {\n  for (let item of items) {\n    if (item.name === name) {\n      item.qty = item.qty + qty;\n      return items;\n    }\n  }\n  items.push({ name: name, qty: qty });\n  return items;\n}\n\nfunction totalItems(items) {\n  \n}', fn: 'totalItems', tests: [[[[{ name: "milk", qty: 2 }, { name: "eggs", qty: 12 }]], 14], [[[]], 0]], hint: 'function totalItems(items) {\n  return items.reduce((sum, i) => sum + i.qty, 0);\n}' },
      { desc: 'כתבו פונקציה `report` שמחזירה טקסט עם שורה לכל פריט בצורה `milk: 2`, כשהשורות מופרדות בירידת שורה (`"\\n"`). אפשר להשתמש ב-`map` וב-`join`', start: 'function report(items) {\n  \n}', fn: 'report', tests: [[[[{ name: "milk", qty: 2 }, { name: "eggs", qty: 12 }]], "milk: 2\neggs: 12"], [[[]], ""]], hint: 'function report(items) {\n  return items.map(i => i.name + ": " + i.qty).join("\\n");\n}' },
      { desc: 'כתבו פונקציה `lowStock` שמקבלת מלאי ומספר `limit`, ומחזירה מערך של שמות הפריטים שהכמות שלהם קטנה מ-`limit`', start: 'function lowStock(items, limit) {\n  \n}', fn: 'lowStock', tests: [[[[{ name: "milk", qty: 2 }, { name: "eggs", qty: 12 }, { name: "salt", qty: 1 }], 5], ["milk", "salt"]], [[[{ name: "a", qty: 9 }], 5], []]], hint: 'function lowStock(items, limit) {\n  return items.filter(i => i.qty < limit).map(i => i.name);\n}' }
    ] }
);
