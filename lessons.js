const course = [
  { title: 'ברוכים הבאים',
    explain: [
      'קוד הוא רשימת הוראות שמחשב מבצע, בדיוק לפי הסדר שכתבתם. כשאתם פותחים אפליקציה, מחפשים בגוגל או משחקים במשחק, מאחורי הקלעים רצים מיליוני שורות קוד.',
      'יש הרבה שפות תכנות, כמו שיש הרבה שפות אנושיות. אנחנו נלמד JavaScript: זו השפה של אתרי אינטרנט, והיא רצה בכל טלפון ומחשב בלי להתקין כלום.',
      'המחשב לא מנחש מה התכוונתם. הוא עושה בדיוק מה שכתוב, ואם יש טעות קטנה (באג) הוא לא יבין. זה נורמלי: גם מתכנתים מקצועיים מתקנים באגים כל יום.',
      'כך עובדים כאן: כל שיעור מתחיל בהסבר ובדוגמה. לוחצים על הרץ דוגמה כדי לראות מה הקוד עושה. אחר כך יש כמה משימות קטנות שבהן אתם כותבים קוד בעצמכם, ואם נתקעתם יופיע רמז. בסוף יש פרויקט.',
      'נסו עכשיו: לחצו על הרץ דוגמה ותראו מה המחשב מדפיס.'
    ],
    example: 'console.log("Hello, world!");\nconsole.log(2 + 3);' },
  { title: 'שיעור 1: הדפסה והערות',
    explain: [
      'הפקודה הראשונה שלומדים היא console.log. היא מדפיסה למסך את מה שכתוב בתוך הסוגריים. בסוף כל פקודה כותבים נקודה-פסיק (;).',
      'טקסט נקרא מחרוזת (string) וחייב להיות בין מרכאות. מספרים נכתבים בלי מרכאות.',
      'שורה שמתחילה ב-// היא הערה. הערה נועדה לבני אדם, והמחשב מתעלם ממנה.'
    ],
    example: '// הדפסת טקסט ומספר\nconsole.log("Shalom");\nconsole.log(100);',
    tasks: [
      { desc: 'הדפיסו את המילה Hello', start: '', expected: 'Hello', hint: 'console.log("Hello");' },
      { desc: 'הדפיסו את המשפט: I am learning', start: '', expected: 'I am learning', hint: 'console.log("I am learning");' },
      { desc: 'הוסיפו הערה בשורה נפרדת, והדפיסו את המספר 2026', start: '// כתבו כאן הערה\n', expected: '2026', hint: 'console.log(2026);' }
    ] },
  { title: 'שיעור 2: משתנים',
    explain: [
      'משתנה הוא קופסה עם שם ששומרת ערך. יוצרים אותו עם let, ואחריו שם, סימן = וערך.',
      'אפשר לשנות את הערך אחר כך. כשכותבים את שם המשתנה (בלי מרכאות!) מקבלים את הערך שבפנים.',
      'const דומה ל-let, אבל הערך שלו לא ישתנה אחר כך. משתמשים בו לדברים קבועים.'
    ],
    example: 'let city = "Haifa";\nconsole.log(city);\ncity = "Eilat";\nconsole.log(city);',
    tasks: [
      { desc: 'צרו משתנה בשם name עם הערך Dan, והדפיסו אותו', start: '', expected: 'Dan', hint: 'let name = "Dan";\nconsole.log(name);' },
      { desc: 'שנו את score ל-10 והדפיסו אותו', start: 'let score = 1;\n', expected: '10', hint: 'score = 10;\nconsole.log(score);' },
      { desc: 'צרו const בשם pi עם הערך 3.14 והדפיסו אותו', start: '', expected: '3.14', hint: 'const pi = 3.14;\nconsole.log(pi);' }
    ] },
  { title: 'שיעור 3: חשבון וחיבור טקסטים',
    explain: [
      'אפשר לחשב עם + (חיבור), - (חיסור), * (כפל) ו-/ (חילוק). המחשב מחשב כמו מחשבון.',
      'את הסימן + אפשר להשתמש גם כדי לחבר טקסטים: "Hi " + "Dan" נותן Hi Dan.',
      'דרך נוחה יותר לשלב משתנה בטקסט: בין גרשיים הפוכים (backticks) כותבים ${name}, והמחשב מחליף אותו בערך.'
    ],
    example: 'let name = "Dan";\nconsole.log(6 * 7);\nconsole.log("Hi " + name);\nconsole.log(`Hello ${name}`);',
    tasks: [
      { desc: 'הדפיסו את התוצאה של 6 * 7', start: '', expected: '42', hint: 'console.log(6 * 7);' },
      { desc: 'חברו את greeting ו-name כדי להדפיס: Hello Dan', start: 'let greeting = "Hello ";\nlet name = "Dan";\n', expected: 'Hello Dan', hint: 'console.log(greeting + name);' },
      { desc: 'בעזרת גרשיים הפוכים, הדפיסו: Hi Dan', start: 'let name = "Dan";\n', expected: 'Hi Dan', hint: 'console.log(`Hi ${name}`);' }
    ] },
  { title: 'שיעור 4: מערכים',
    explain: [
      'מערך הוא רשימה של ערכים בתוך סוגריים מרובעים, מופרדים בפסיקים.',
      'לכל איבר במערך יש מספר מקום, והספירה מתחילה מ-0: האיבר הראשון הוא [0], השני הוא [1], וכן הלאה.',
      'המאפיין length אומר כמה איברים יש במערך, והפקודה push מוסיפה איבר חדש בסוף.'
    ],
    example: 'let fruits = ["apple", "banana"];\nconsole.log(fruits[0]);\nfruits.push("cherry");\nconsole.log(fruits.length);',
    tasks: [
      { desc: 'הדפיסו את האיבר הראשון של fruits', start: 'let fruits = ["apple", "banana", "cherry"];\n', expected: 'apple', hint: 'console.log(fruits[0]);' },
      { desc: 'הדפיסו את cherry (הוא במקום מספר 2)', start: 'let fruits = ["apple", "banana", "cherry"];\n', expected: 'cherry', hint: 'console.log(fruits[2]);' },
      { desc: 'הוסיפו את grape לסוף המערך עם push, ואז הדפיסו את האורך של fruits', start: 'let fruits = ["apple", "banana", "cherry"];\n', expected: '4', hint: 'fruits.push("grape");\nconsole.log(fruits.length);' }
    ] },
  { title: 'שיעור 5: תנאים',
    explain: [
      'עם if אפשר להחליט מה לעשות. אם התנאי בסוגריים נכון, הקוד שבתוך הסוגריים המסולסלים { } רץ. אחרת מדלגים עליו.',
      'else אומר מה לעשות כשהתנאי לא נכון.',
      'משווים עם: > (גדול מ), < (קטן מ), === (שווה ל). שימו לב: שלושה סימני שווה כשבודקים, וסימן אחד כשנותנים ערך למשתנה.'
    ],
    example: 'let age = 15;\nif (age > 17) {\n  console.log("adult");\n} else {\n  console.log("minor");\n}',
    tasks: [
      { desc: 'אם age גדול מ-17, הדפיסו: adult', start: 'let age = 20;\n', expected: 'adult', hint: 'if (age > 17) {\n  console.log("adult");\n}' },
      { desc: 'אם temp גדול מ-20 הדפיסו hot, אחרת הדפיסו cold', start: 'let temp = 10;\n', expected: 'cold', hint: 'if (temp > 20) {\n  console.log("hot");\n} else {\n  console.log("cold");\n}' },
      { desc: 'אם color שווה ל-red (עם ===), הדפיסו: stop', start: 'let color = "red";\n', expected: 'stop', hint: 'if (color === "red") {\n  console.log("stop");\n}' }
    ] },
  { title: 'שיעור 6: לולאות',
    explain: [
      'לולאה חוזרת על קוד שוב ושוב, כדי שלא נצטרך לכתוב אותו עשר פעמים.',
      'לולאת for מורכבת משלושה חלקים: נקודת התחלה (let i = 1), תנאי להמשך (i <= 3), וצעד אחרי כל סבב (i++ מוסיף 1).',
      'אפשר גם לעבור על כל האיברים של מערך עם for (let x of רשימה).'
    ],
    example: 'for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}',
    tasks: [
      { desc: 'הדפיסו את המספרים 1 עד 3, כל מספר בשורה נפרדת', start: 'for (let i = 1; i <= 3; i++) {\n  \n}', expected: '1\n2\n3', hint: 'הוסיפו console.log(i); בתוך הסוגריים המסולסלים' },
      { desc: 'הדפיסו את המספרים 1 עד 5', start: '', expected: '1\n2\n3\n4\n5', hint: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}' },
      { desc: 'חשבו את סכום המספרים ב-nums בעזרת לולאה, והדפיסו אותו', start: 'let nums = [2, 4, 6];\nlet sum = 0;\n', expected: '12', hint: 'for (let n of nums) {\n  sum = sum + n;\n}\nconsole.log(sum);' }
    ] },
  { title: 'שיעור 7: פונקציות',
    explain: [
      'פונקציה היא מתכון עם שם שאפשר להפעיל שוב ושוב. מגדירים אותה פעם אחת עם המילה function.',
      'מה שבתוך הסוגריים הם הנתונים שהפונקציה מקבלת (פרמטרים), והמילה return מחזירה תוצאה החוצה.',
      'מפעילים פונקציה בכתיבת השם שלה עם סוגריים, למשל twice(5).'
    ],
    example: 'function twice(n) {\n  return n * 2;\n}\nconsole.log(twice(5));\nconsole.log(twice(8));',
    tasks: [
      { desc: 'כתבו פונקציה בשם twice שמחזירה את המספר כפול 2, והדפיסו twice(5)', start: '', expected: '10', hint: 'function twice(n) {\n  return n * 2;\n}\nconsole.log(twice(5));' },
      { desc: 'כתבו פונקציה בשם add שמקבלת שני מספרים a ו-b ומחזירה את הסכום. הדפיסו add(3, 4)', start: '', expected: '7', hint: 'function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));' },
      { desc: 'כתבו פונקציה בשם isAdult שמקבלת age ומחזירה true אם age גדול מ-17. הדפיסו isAdult(20)', start: '', expected: 'true', hint: 'function isAdult(age) {\n  return age > 17;\n}\nconsole.log(isAdult(20));' }
    ] },
  { title: 'שיעור 8: אובייקטים',
    explain: [
      'אובייקט שומר מידע על דבר אחד, בזוגות של שם וערך בתוך סוגריים מסולסלים.',
      'ניגשים לערך עם נקודה: user.name נותן את ה-name של user. אפשר גם לשנות ערך: user.age = 21.'
    ],
    example: 'let user = { name: "Dan", age: 20 };\nconsole.log(user.name);\nuser.age = 21;\nconsole.log(user.age);',
    tasks: [
      { desc: 'הדפיסו את ה-name של user', start: 'let user = { name: "Dan", age: 20 };\n', expected: 'Dan', hint: 'console.log(user.name);' },
      { desc: 'שנו את age ל-30 והדפיסו אותו', start: 'let user = { name: "Dan", age: 20 };\n', expected: '30', hint: 'user.age = 30;\nconsole.log(user.age);' }
    ] },
  { title: 'פרויקט: קופה של חנות',
    explain: [
      'הגעתם לפרויקט! תבנו תוכנה קטנה שמחשבת חשבונית לקנייה, ותשתמשו בכמעט כל מה שלמדתם: מערכים, לולאות, תנאים ופונקציות.',
      'נבנה אותה בשלושה שלבים. בכל שלב הקוד מהשלב הקודם כבר מוכן בשבילכם, ואתם מוסיפים עוד חלק.'
    ],
    tasks: [
      { desc: 'המערך prices מכיל מחירים של מוצרים. חשבו את הסכום שלהם בעזרת לולאה (במשתנה total) והדפיסו אותו', start: 'let prices = [12, 8, 20];\nlet total = 0;\n', expected: '40', hint: 'for (let p of prices) {\n  total = total + p;\n}\nconsole.log(total);' },
      { desc: 'הוסיפו הנחה: אם total גדול מ-30, הפחיתו ממנו 5. הדפיסו את total בסוף', start: 'let prices = [12, 8, 20];\nlet total = 0;\nfor (let p of prices) {\n  total = total + p;\n}\n', expected: '35', hint: 'if (total > 30) {\n  total = total - 5;\n}\nconsole.log(total);' },
      { desc: 'כתבו פונקציה receipt שמקבלת name ו-total ומחזירה את הטקסט: Thank you Dan, total: 35 (עם השם והסכום שקיבלה). הדפיסו receipt("Dan", total)', start: 'let prices = [12, 8, 20];\nlet total = 0;\nfor (let p of prices) {\n  total = total + p;\n}\nif (total > 30) {\n  total = total - 5;\n}\n', expected: 'Thank you Dan, total: 35', hint: 'function receipt(name, total) {\n  return "Thank you " + name + ", total: " + total;\n}\nconsole.log(receipt("Dan", total));' }
    ] },
  { title: 'כל הכבוד!',
    explain: [
      'סיימתם את הקורס! כתבתם בעצמכם קוד שמשתמש במשתנים, מערכים, תנאים, לולאות ופונקציות. זה היסוד של כמעט כל תוכנה.',
      'מה עכשיו? נסו לשנות את הפרויקט: הוסיפו מוצרים, שנו את ההנחה, או כתבו פונקציה חדשה. ניסויים כאלה הם הדרך הטובה ביותר ללמוד.'
    ] }
];
