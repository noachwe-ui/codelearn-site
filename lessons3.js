course.push(
  { title: 'חזרה: חידון על היסודות',
    explain: [
      'זמן לבדוק מה נשאר בראש. בחידון הזה יש שש שאלות. בוחרים תשובה, ומיד מקבלים הסבר, גם כשהתשובה נכונה.',
      'אל תדאגו מטעויות. טעות בחידון היא הזדמנות ללמוד, והיא עוזרת לזכור טוב יותר מאשר תשובה נכונה בלי מאמץ.'
    ],
    quiz: [
      { q: 'מה מדפיסה הפקודה `console.log(2 + 3);`?', options: ['`5`', '`23`', '`"2 + 3"`', 'שגיאה'], answer: 0, why: 'המחשב מחשב קודם את הביטוי `2 + 3` ומדפיס את התוצאה: `5`.' },
      { q: 'איזו שורה יוצרת משתנה שאפשר לשנות אחר כך?', options: ['`let x = 5;`', '`const x = 5;`', '`print x = 5;`', '`x == 5;`'], answer: 0, why: 'המילה `let` יוצרת משתנה שאפשר לשנות. `const` יוצרת ערך קבוע.' },
      { q: 'מה המקום של האיבר הראשון במערך?', options: ['`0`', '`1`', '`-1`', 'תלוי באורך המערך'], answer: 0, why: 'הספירה במערכים מתחילה מ-0, לכן האיבר הראשון נמצא במקום 0.' },
      { q: 'מה מדפיס הקוד `console.log(5 > 3 && 2 > 4);`?', options: ['`true`', '`false`', '`undefined`', 'שגיאה'], answer: 1, why: 'התנאי הראשון נכון והשני לא נכון. `&&` דורש ששניהם יהיו נכונים, ולכן התוצאה היא `false`.' },
      { q: 'כמה פעמים תרוץ הלולאה `for (let i = 0; i < 3; i++)`?', options: ['2 פעמים', '3 פעמים', '4 פעמים', 'אינסוף פעמים'], answer: 1, why: 'הלולאה רצה כש-`i` שווה 0, אחר כך 1, ואחר כך 2. ב-3 התנאי כבר לא נכון, ולכן היא רצה 3 פעמים.' },
      { q: 'מה עושה `return` בתוך פונקציה?', options: ['מדפיסה את הערך למסך', 'מחזירה את הערך החוצה ומסיימת את הפונקציה', 'מוחקת את הפונקציה', 'יוצרת משתנה חדש'], answer: 1, why: '`return` מחזירה ערך למי שקרא לפונקציה, ומיד מסיימת אותה. הדפסה למסך נעשית עם `console.log`.' }
    ] },
  { title: 'חזרה: מה יודפס?',
    explain: [
      'אחת המיומנויות החשובות ביותר של מתכנתים היא לקרוא קוד ולנחש מה הוא יעשה, בלי להריץ אותו.',
      'בכל שאלה כאן תראו קטע קוד. קראו אותו שורה אחרי שורה, כאילו אתם המחשב, ובחרו מה יודפס.'
    ],
    quiz: [
      { code: 'let x = 2;\nx = x * 3;\nconsole.log(x);', q: 'מה יודפס?', options: ['`2`', '`5`', '`6`', '`x`'], answer: 2, why: 'קודם `x` שווה 2. אחר כך הוא מקבל את הערך `x * 3`, כלומר 6, וזה מה שמודפס.' },
      { code: 'let a = "5";\nlet b = 3;\nconsole.log(a + b);', q: 'מה יודפס?', options: ['`8`', '`53`', '`"8"`', 'שגיאה'], answer: 1, why: 'כש-`+` מחבר מחרוזת עם מספר, המספר הופך לטקסט והתוצאה היא חיבור של טקסטים: `53`.' },
      { code: 'let nums = [1, 2, 3];\nnums.push(4);\nconsole.log(nums.length);', q: 'מה יודפס?', options: ['`3`', '`4`', '`5`', '`[1, 2, 3, 4]`'], answer: 1, why: '`push` הוסיפה איבר, ולכן במערך יש עכשיו ארבעה איברים. `length` נותן את מספר האיברים: `4`.' },
      { code: 'let total = 0;\nfor (let i = 1; i <= 4; i++) {\n  total = total + i;\n}\nconsole.log(total);', q: 'מה יודפס?', options: ['`4`', '`10`', '`24`', '`1234`'], answer: 1, why: 'הלולאה מחברת את 1, 2, 3 ו-4, והסכום הוא `10`.' }
    ] },
  { title: 'משימות עם בדיקות אוטומטיות',
    explain: [
      'מכאן ואילך רוב המשימות נבדקות בבדיקות אוטומטיות. אתם כותבים פונקציה, והאפליקציה מריצה אותה על כמה קלטים שונים.',
      'אין צורך להדפיס כלום. לכל בדיקה תופיע שורה: `\u2713` אם הפונקציה החזירה את התשובה הנכונה, ו-`\u2717` אם לא, יחד עם מה שהיא החזירה בפועל.',
      'כך עובדים מתכנתים אמיתיים: כותבים פונקציה, בודקים אותה על כמה מקרים, ומתקנים. כדאי לחשוב גם על מקרים קיצוניים, כמו מערך ריק או המספר `0`.'
    ],
    example: 'function double(n) {\n  return n * 2;\n}\nconsole.log(double(4));',
    tasks: [
      { desc: 'כתבו פונקציה `isEven` שמקבלת מספר ומחזירה `true` אם הוא זוגי, ואחרת `false`. רמז: האופרטור `%` נותן את שארית החילוק', start: 'function isEven(n) {\n  \n}', fn: 'isEven', tests: [[[4], true], [[7], false], [[0], true], [[-3], false]], hint: 'function isEven(n) {\n  return n % 2 === 0;\n}' },
      { desc: 'כתבו פונקציה `sumArray` שמקבלת מערך מספרים ומחזירה את הסכום שלהם', start: 'function sumArray(list) {\n  \n}', fn: 'sumArray', tests: [[[[1, 2, 3]], 6], [[[]], 0], [[[10, -4]], 6]], hint: 'function sumArray(list) {\n  let sum = 0;\n  for (let n of list) {\n    sum = sum + n;\n  }\n  return sum;\n}' },
      { desc: 'כתבו פונקציה `findMax` שמקבלת מערך מספרים ומחזירה את הגדול ביותר', start: 'function findMax(list) {\n  \n}', fn: 'findMax', tests: [[[[3, 9, 2]], 9], [[[-5, -2, -8]], -2], [[[7]], 7]], hint: 'function findMax(list) {\n  let max = list[0];\n  for (let n of list) {\n    if (n > max) {\n      max = n;\n    }\n  }\n  return max;\n}' },
      { desc: 'כתבו פונקציה `reverseString` שמקבלת מחרוזת ומחזירה אותה הפוכה, למשל `"abc"` הופכת ל-`"cba"`', start: 'function reverseString(s) {\n  \n}', fn: 'reverseString', tests: [[["abc"], "cba"], [[""], ""], [["hello"], "olleh"]], hint: 'function reverseString(s) {\n  let result = "";\n  for (let ch of s) {\n    result = ch + result;\n  }\n  return result;\n}' },
      { desc: 'כתבו פונקציה `fizz` שמקבלת מספר ומחזירה `"Fizz"` אם הוא מתחלק ב-3, `"Buzz"` אם הוא מתחלק ב-5, `"FizzBuzz"` אם הוא מתחלק בשניהם, ואחרת את המספר עצמו', start: 'function fizz(n) {\n  \n}', fn: 'fizz', tests: [[[3], "Fizz"], [[5], "Buzz"], [[15], "FizzBuzz"], [[7], 7], [[30], "FizzBuzz"]], hint: 'function fizz(n) {\n  if (n % 15 === 0) {\n    return "FizzBuzz";\n  }\n  if (n % 3 === 0) {\n    return "Fizz";\n  }\n  if (n % 5 === 0) {\n    return "Buzz";\n  }\n  return n;\n}' }
    ] },
  { title: 'דיבוג: מצאו את הבאג',
    explain: [
      'דיבוג הוא חיפוש ותיקון של באגים, והוא חלק גדול מהעבודה של כל מתכנת. קוד שנכתב בפעם הראשונה כמעט אף פעם לא עובד בלי תיקון.',
      'שיטה שעובדת: קראו את הקוד שורה אחרי שורה, נחשו מה צריך לקרות, והשוו למה שקורה בפועל. בדיקה שנכשלה היא רמז: היא מראה בדיוק באיזה קלט הפונקציה טועה.',
      'בכל משימה כאן יש פונקציה עם באג אחד. הפונקציה כבר כתובה, ותפקידכם למצוא את הטעות ולתקן אותה.'
    ],
    tasks: [
      { desc: 'הפונקציה `average` אמורה להחזיר ממוצע של מערך, אבל היא מחזירה תוצאות שגויות. מצאו את הבאג ותקנו', start: 'function average(list) {\n  let sum = 0;\n  for (let n of list) {\n    sum = n;\n  }\n  return sum / list.length;\n}', fn: 'average', tests: [[[[2, 4, 6]], 4], [[[10]], 10], [[[1, 2]], 1.5]], hint: 'function average(list) {\n  let sum = 0;\n  for (let n of list) {\n    sum = sum + n;\n  }\n  return sum / list.length;\n}' },
      { desc: 'הפונקציה `isAdult` אמורה להחזיר `true` מגיל 18 ומעלה, אבל היא טועה במקרה אחד. מצאו את הבאג ותקנו', start: 'function isAdult(age) {\n  return age > 18;\n}', fn: 'isAdult', tests: [[[18], true], [[17], false], [[30], true], [[0], false]], hint: 'function isAdult(age) {\n  return age >= 18;\n}' },
      { desc: 'הפונקציה `countTo` אמורה להחזיר מערך של המספרים מ-1 עד `n`, כולל `n`. מצאו את הבאג ותקנו', start: 'function countTo(n) {\n  let result = [];\n  for (let i = 1; i < n; i++) {\n    result.push(i);\n  }\n  return result;\n}', fn: 'countTo', tests: [[[3], [1, 2, 3]], [[1], [1]], [[5], [1, 2, 3, 4, 5]]], hint: 'function countTo(n) {\n  let result = [];\n  for (let i = 1; i <= n; i++) {\n    result.push(i);\n  }\n  return result;\n}' }
    ] }
);
