course.push(
  { title: 'שיעור 9: שיטות של מחרוזות',
    explain: [
      'למחרוזות יש כלים מובנים שנקראים שיטות (methods). קוראים להן עם נקודה אחרי המחרוזת, ואחריה סוגריים.',
      'length אומר כמה תווים יש (בלי סוגריים). toUpperCase ו-toLowerCase משנות לאותיות גדולות וקטנות. includes בודקת אם טקסט מסוים נמצא בתוך המחרוזת, והתשובה true או false.',
      'slice(התחלה, סוף) חותכת חלק מהמחרוזת: מהמקום הראשון ועד לפני המקום השני. גם כאן הספירה מתחילה מ-0.'
    ],
    example: 'let word = "JavaScript";\nconsole.log(word.length);\nconsole.log(word.toUpperCase());\nconsole.log(word.slice(0, 4));',
    tasks: [
      { desc: 'הדפיסו את word באותיות גדולות', start: 'let word = "hello";\n', expected: 'HELLO', hint: 'console.log(word.toUpperCase());' },
      { desc: 'הדפיסו את מספר התווים ב-word', start: 'let word = "banana";\n', expected: '6', hint: 'console.log(word.length);' },
      { desc: 'הדפיסו את שלוש האותיות הראשונות של word בעזרת slice', start: 'let word = "JavaScript";\n', expected: 'Jav', hint: 'console.log(word.slice(0, 3));' },
      { desc: 'הדפיסו האם sentence כולל את המילה love (בעזרת includes)', start: 'let sentence = "I love code";\n', expected: 'true', hint: 'console.log(sentence.includes("love"));' }
    ] },
  { title: 'שיעור 10: תנאים לוגיים',
    explain: [
      'לפעמים צריך לבדוק כמה תנאים יחד. && אומר וגם: שני התנאים חייבים להיות נכונים. || אומר או: מספיק שאחד מהם נכון. ! הופך נכון ללא נכון ולהפך.',
      'עוד השוואות: >= (גדול או שווה), <= (קטן או שווה), !== (לא שווה).',
      'תוצאה של השוואה היא ערך מיוחד: true (אמת) או false (שקר). אפשר להדפיס אותו או לשמור אותו במשתנה.'
    ],
    example: 'let age = 20;\nlet hasId = true;\nconsole.log(age >= 18 && hasId);\nconsole.log(age < 10 || age > 60);\nconsole.log(!hasId);',
    tasks: [
      { desc: 'הדפיסו true אם age גדול מ-18 וגם קטן מ-30 (עם &&)', start: 'let age = 25;\n', expected: 'true', hint: 'console.log(age > 18 && age < 30);' },
      { desc: 'אם day שווה ל-Saturday או ל-Sunday הדפיסו weekend, אחרת הדפיסו weekday', start: 'let day = "Saturday";\n', expected: 'weekend', hint: 'if (day === "Saturday" || day === "Sunday") {\n  console.log("weekend");\n} else {\n  console.log("weekday");\n}' },
      { desc: 'הדפיסו את ההפך מ-isRaining בעזרת !', start: 'let isRaining = false;\n', expected: 'true', hint: 'console.log(!isRaining);' }
    ] },
  { title: 'שיעור 11: לולאת while',
    explain: [
      'לולאת while חוזרת כל עוד התנאי נכון. בודקים את התנאי לפני כל סבב.',
      'בשונה מ-for, כאן אתם אחראים לשנות את המשתנה בתוך הלולאה. אם שוכחים, התנאי נשאר נכון לנצח.',
      'אזהרה: לולאה אינסופית תתקע את האפליקציה. אם זה קרה, סגרו אותה לגמרי ופתחו מחדש.'
    ],
    example: 'let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n = n - 1;\n}',
    tasks: [
      { desc: 'הדפיסו את n בתוך הלולאה והגדילו אותו ב-1 בכל סבב, כך שיודפס 1 2 3', start: 'let n = 1;\nwhile (n <= 3) {\n  \n}', expected: '1\n2\n3', hint: 'while (n <= 3) {\n  console.log(n);\n  n = n + 1;\n}' },
      { desc: 'בעזרת while חשבו את הסכום 1+2+3+4+5 במשתנה total והדפיסו אותו', start: 'let total = 0;\nlet i = 1;\n', expected: '15', hint: 'while (i <= 5) {\n  total = total + i;\n  i = i + 1;\n}\nconsole.log(total);' },
      { desc: 'ספרו לאחור מ-5 עד 1 (כל מספר בשורה), ואחר כך הדפיסו Go', start: 'let count = 5;\n', expected: '5\n4\n3\n2\n1\nGo', hint: 'while (count > 0) {\n  console.log(count);\n  count = count - 1;\n}\nconsole.log("Go");' }
    ] },
  { title: 'שיעור 12: עוד כלים למערכים',
    explain: [
      'pop מסירה את האיבר האחרון. indexOf מחזירה את המקום של איבר (או -1 אם הוא לא קיים). includes בודקת אם איבר קיים (true או false).',
      'join הופכת מערך לטקסט אחד, עם מה שתכתבו ביניהם. למשל join(" - ").'
    ],
    example: 'let colors = ["red", "green", "blue"];\nconsole.log(colors.indexOf("green"));\nconsole.log(colors.includes("pink"));\nconsole.log(colors.join(" - "));\ncolors.pop();\nconsole.log(colors.length);',
    tasks: [
      { desc: 'הדפיסו את המקום של blue בעזרת indexOf', start: 'let colors = ["red", "green", "blue"];\n', expected: '2', hint: 'console.log(colors.indexOf("blue"));' },
      { desc: 'הסירו את האיבר האחרון עם pop, והדפיסו את המערך כטקסט בעזרת join(", ")', start: 'let colors = ["red", "green", "blue"];\n', expected: 'red, green', hint: 'colors.pop();\nconsole.log(colors.join(", "));' },
      { desc: 'מצאו והדפיסו את המספר הגדול ביותר ב-nums בעזרת לולאה והשוואה', start: 'let nums = [5, 2, 9];\nlet max = nums[0];\n', expected: '9', hint: 'for (let n of nums) {\n  if (n > max) {\n    max = n;\n  }\n}\nconsole.log(max);' }
    ] },
  { title: 'שיעור 13: פונקציות לעומק',
    explain: [
      'משתנה שנוצר בתוך פונקציה קיים רק בתוכה. זה נקרא תחום (scope), והוא מונע בלבול בין חלקי הקוד.',
      'פונקציית חץ היא דרך קצרה לכתוב פונקציה: const square = (n) => n * n; היא מחזירה את התוצאה אוטומטית.',
      'פונקציה יכולה לקרוא לפונקציה אחרת. כך בונים דברים גדולים מחלקים קטנים.'
    ],
    example: 'const square = (n) => n * n;\nfunction sumOfSquares(a, b) {\n  return square(a) + square(b);\n}\nconsole.log(sumOfSquares(3, 4));',
    tasks: [
      { desc: 'כתבו פונקציית חץ בשם half שמחזירה מספר חלקי 2. הדפיסו half(10)', start: '', expected: '5', hint: 'const half = (n) => n / 2;\nconsole.log(half(10));' },
      { desc: 'כתבו פונקציה max2 שמקבלת a ו-b ומחזירה את הגדול מביניהם. הדפיסו max2(3, 8)', start: '', expected: '8', hint: 'function max2(a, b) {\n  if (a > b) {\n    return a;\n  }\n  return b;\n}\nconsole.log(max2(3, 8));' },
      { desc: 'כתבו פונקציה greet שמקבלת name ומחזירה Hello ואחריו רווח ואת ה-name. הדפיסו greet("Dan") ואז greet("Noa")', start: '', expected: 'Hello Dan\nHello Noa', hint: 'function greet(name) {\n  return "Hello " + name;\n}\nconsole.log(greet("Dan"));\nconsole.log(greet("Noa"));' }
    ] },
  { title: 'שיעור 14: forEach, map ו-filter',
    explain: [
      'מערכים יודעים לעבוד עם פונקציות. forEach מריצה פונקציה על כל איבר. map בונה מערך חדש שבו כל איבר עבר שינוי. filter בונה מערך חדש רק עם האיברים שעומדים בתנאי.',
      'את הפונקציה כותבים בדרך כלל כפונקציית חץ: n => n * 2 אומר: קבל n והחזר n כפול 2.',
      'map ו-filter לא משנות את המערך המקורי. הן נותנות מערך חדש.'
    ],
    example: 'let nums = [1, 2, 3, 4];\nlet doubled = nums.map(n => n * 2);\nconsole.log(doubled.join(","));\nlet big = nums.filter(n => n > 2);\nconsole.log(big.join(","));',
    tasks: [
      { desc: 'בעזרת map צרו מערך עם כל מספר כפול 3, והדפיסו אותו עם join(",")', start: 'let nums = [1, 2, 3];\n', expected: '3,6,9', hint: 'let result = nums.map(n => n * 3);\nconsole.log(result.join(","));' },
      { desc: 'בעזרת filter צרו מערך של המספרים הגדולים מ-8, והדפיסו אותו עם join(",")', start: 'let nums = [4, 9, 12, 7, 20];\n', expected: '9,12,20', hint: 'let big = nums.filter(n => n > 8);\nconsole.log(big.join(","));' },
      { desc: 'בעזרת forEach הדפיסו כל שם בשורה נפרדת עם Hi לפניו, למשל: Hi Dan', start: 'let names = ["Dan", "Noa", "Yael"];\n', expected: 'Hi Dan\nHi Noa\nHi Yael', hint: 'names.forEach(n => {\n  console.log("Hi " + n);\n});' }
    ] },
  { title: 'שיעור 15: רשימות של אובייקטים',
    explain: [
      'אפשר לשים אובייקטים בתוך מערך. כך מייצגים רשימה של דברים דומים, כמו תלמידים, מוצרים או משימות.',
      'עוברים עליהם עם לולאה, ובכל סבב ניגשים לשדות עם נקודה: s.name, s.grade.'
    ],
    example: 'let students = [\n  { name: "Dan", grade: 90 },\n  { name: "Noa", grade: 75 }\n];\nconsole.log(students[1].name);\nfor (let s of students) {\n  console.log(s.name + ": " + s.grade);\n}',
    tasks: [
      { desc: 'הדפיסו את ה-grade של התלמיד השני', start: 'let students = [\n  { name: "Dan", grade: 90 },\n  { name: "Noa", grade: 70 },\n  { name: "Yael", grade: 80 }\n];\n', expected: '70', hint: 'console.log(students[1].grade);' },
      { desc: 'הדפיסו את השמות של כל התלמידים, כל שם בשורה נפרדת', start: 'let students = [\n  { name: "Dan", grade: 90 },\n  { name: "Noa", grade: 70 },\n  { name: "Yael", grade: 80 }\n];\n', expected: 'Dan\nNoa\nYael', hint: 'for (let s of students) {\n  console.log(s.name);\n}' },
      { desc: 'חשבו את ממוצע ה-grade (סכום חלקי כמות התלמידים) והדפיסו אותו', start: 'let students = [\n  { name: "Dan", grade: 90 },\n  { name: "Noa", grade: 70 },\n  { name: "Yael", grade: 80 }\n];\nlet sum = 0;\n', expected: '80', hint: 'for (let s of students) {\n  sum = sum + s.grade;\n}\nconsole.log(sum / students.length);' }
    ] },
  { title: 'פרויקט 2: מערכת ציונים',
    explain: [
      'בפרויקט הזה תבנו מערכת ציונים קטנה: ממוצע, רשימת עוברים ודוח מסכם.',
      'תשתמשו בפונקציות, בלולאות, בתנאים ובמערכים של אובייקטים. בכל שלב הקוד מהשלב הקודם כבר מוכן בשבילכם.'
    ],
    tasks: [
      { desc: 'כתבו פונקציה average שמקבלת רשימת תלמידים ומחזירה את ממוצע ה-grade שלהם. הדפיסו average(students)', start: 'let students = [\n  { name: "Dan", grade: 90 },\n  { name: "Noa", grade: 70 },\n  { name: "Yael", grade: 80 },\n  { name: "Omer", grade: 60 }\n];\n', expected: '75', hint: 'function average(list) {\n  let sum = 0;\n  for (let s of list) {\n    sum = sum + s.grade;\n  }\n  return sum / list.length;\n}\nconsole.log(average(students));' },
      { desc: 'כתבו פונקציה passed שמחזירה מערך של שמות התלמידים עם grade של 70 ומעלה (בעזרת לולאה ו-push). הדפיסו passed(students) עם join(", ")', start: 'let students = [\n  { name: "Dan", grade: 90 },\n  { name: "Noa", grade: 70 },\n  { name: "Yael", grade: 80 },\n  { name: "Omer", grade: 60 }\n];\nfunction average(list) {\n  let sum = 0;\n  for (let s of list) {\n    sum = sum + s.grade;\n  }\n  return sum / list.length;\n}\n', expected: 'Dan, Noa, Yael', hint: 'function passed(list) {\n  let names = [];\n  for (let s of list) {\n    if (s.grade >= 70) {\n      names.push(s.name);\n    }\n  }\n  return names;\n}\nconsole.log(passed(students).join(", "));' },
      { desc: 'הדפיסו דוח: לכל תלמיד שורה בצורה Dan: Pass או Omer: Fail (Pass אם ה-grade לפחות 70). בסוף הדפיסו שורה בצורה Average: 75 (עם הממוצע האמיתי)', start: 'let students = [\n  { name: "Dan", grade: 90 },\n  { name: "Noa", grade: 70 },\n  { name: "Yael", grade: 80 },\n  { name: "Omer", grade: 60 }\n];\nfunction average(list) {\n  let sum = 0;\n  for (let s of list) {\n    sum = sum + s.grade;\n  }\n  return sum / list.length;\n}\n', expected: 'Dan: Pass\nNoa: Pass\nYael: Pass\nOmer: Fail\nAverage: 75', hint: 'for (let s of students) {\n  if (s.grade >= 70) {\n    console.log(s.name + ": Pass");\n  } else {\n    console.log(s.name + ": Fail");\n  }\n}\nconsole.log("Average: " + average(students));' }
    ] }
);
