// lessons14b.js - the SQL course, part 2 (units 4 to 7): totals, GROUP BY, two tables, changing data.
const SQL_LIBRARY_SETUP = "CREATE TABLE authors (id INTEGER, name TEXT, country TEXT); INSERT INTO authors VALUES (1, 'Orwell', 'UK'), (2, 'Tolstoy', 'Russia'), (3, 'Austen', 'UK'), (4, 'Capek', 'Czechia'); CREATE TABLE books (id INTEGER, title TEXT, author_id INTEGER, year INTEGER, pages INTEGER); INSERT INTO books VALUES (1, '1984', 1, 1949, 328), (2, 'Animal Farm', 1, 1945, 112), (3, 'War and Peace', 2, 1869, 1225), (4, 'Emma', 3, 1815, 474), (5, 'Pride and Prejudice', 3, 1813, 432), (6, 'Anna Karenina', 2, 1877, 864);";
course.push(
  {
    title: "שאילתות 4: סיכומים",
    lang: "sql",
    setup: SQL_PETS_SETUP,
    v2: true,
    pages: [
      {
        title: "לספור שורות",
        text: [
          "לפעמים לא רוצים לראות את השורות עצמן, אלא לקבל מספר אחד שמסכם אותן. הפונקציה `COUNT(*)` סופרת כמה שורות יש בתוצאה.",
          "היא סופרת רק את השורות שעוברות את `WHERE`, ולכן אפשר לספור חלק מהטבלה.",
        ],
        example: "SELECT COUNT(*) FROM pets;",
        trace: [
          ["SELECT COUNT(*)", "במקום להציג שורות, סופרים אותן."],
          ["FROM pets;", "בטבלה `pets`. התוצאה היא שורה אחת עם המספר `8`."],
        ],
      },
      {
        title: "סכום, ממוצע, הכי קטן והכי גדול",
        text: [
          "יש עוד פונקציות סיכום: `SUM` מחברת, `AVG` נותנת ממוצע, `MIN` נותנת את הערך הקטן ביותר, ו-`MAX` את הגדול ביותר. כותבים בתוך הסוגריים את שם העמודה.",
        ],
        example: "SELECT SUM(weight), MIN(age), MAX(age) FROM pets;",
        trace: [
          ["SUM(weight)", "הסכום של כל המשקלים בטבלה."],
          ["MIN(age)", "הגיל הנמוך ביותר."],
          ["MAX(age)", "הגיל הגבוה ביותר."],
        ],
        tip: "כל פונקציה כזו מחזירה ערך אחד לכל העמודה, ולכן התוצאה היא שורה אחת.",
      },
      {
        title: "סיכום של חלק מהטבלה",
        text: [
          "אפשר לשלב פונקציות סיכום עם `WHERE`. קודם מסננים את השורות, ואחר כך מסכמים את מה שנשאר.",
        ],
        example: "SELECT COUNT(*), SUM(weight) FROM pets\nWHERE type = 'dog';",
        trace: [
          ["WHERE type = 'dog'", "נשארים רק הכלבים."],
          ["COUNT(*), SUM(weight)", "סופרים אותם ומחברים את המשקלים שלהם."],
        ],
      },
      {
        title: "עיגול וכינוי",
        text: [
          "ממוצע לרוב לא יוצא מספר עגול. הפונקציה `ROUND` מעגלת: כותבים בתוכה את הערך ואת מספר הספרות אחרי הנקודה העשרונית. כדאי לתת לתוצאה כינוי עם `AS`.",
        ],
        example: "SELECT ROUND(AVG(weight), 1) AS avg_weight\nFROM pets;",
        trace: [
          ["AVG(weight)", "הממוצע של המשקלים: `7.75`."],
          ["ROUND(..., 1)", "מעגלת לספרה אחת אחרי הנקודה: `7.8`."],
          ["AS avg_weight", "הכותרת של העמודה בתוצאה."],
        ],
      },
    ],
    tasks: [
      {
        desc: "הציגו כמה חיות יש בטבלה.",
        start: "-- write your query here\n",
        expected: [[8]],
        hint: "SELECT COUNT(*) FROM pets;",
        nudge: "איזו פונקציה סופרת שורות?",
      },
      {
        desc: "הציגו כמה כלבים יש בטבלה.",
        start: "-- write your query here\n",
        expected: [[3]],
        hint: "SELECT COUNT(*) FROM pets WHERE type = 'dog';",
        nudge: "קודם מסננים עם `WHERE`, ואז סופרים.",
      },
      {
        desc: "הציגו את הסכום של כל המשקלים בטבלה.",
        start: "-- write your query here\n",
        expected: [[62]],
        hint: "SELECT SUM(weight) FROM pets;",
        nudge: "הפונקציה שמחברת ערכים של עמודה.",
      },
      {
        desc: "הציגו את הגיל של החיה המבוגרת ביותר.",
        start: "-- write your query here\n",
        expected: [[9]],
        hint: "SELECT MAX(age) FROM pets;",
        nudge: "איזו פונקציה נותנת את הערך הגדול ביותר?",
      },
      {
        desc: "הציגו את המשקל הממוצע של החתולים, מעוגל לספרה אחת אחרי הנקודה.",
        start: "-- write your query here\n",
        expected: [[3.7]],
        hint: "SELECT ROUND(AVG(weight), 1) FROM pets WHERE type = 'cat';",
        nudge: "מסננים חתולים, מחשבים ממוצע, ועוטפים ב-`ROUND`.",
      },
    ],
    quiz: [
      {
        q: "מה מחזירה השאילתה `SELECT COUNT(*) FROM pets WHERE age > 5;`?",
        options: ["את מספר החיות שהגיל שלהן גדול מ-`5`", "את כל החיות שהגיל שלהן גדול מ-`5`", "את הגיל הגדול ביותר", "את סכום הגילאים"],
        answer: 0,
        why: "קודם `WHERE` מסננת, ואחר כך `COUNT(*)` סופרת את השורות שנשארו.",
      },
      {
        q: "איזו פונקציה נותנת את הערך הקטן ביותר בעמודה?",
        options: ["`MIN`", "`MAX`", "`SUM`", "`COUNT`"],
        answer: 0,
        why: "`MIN` נותנת את הערך הקטן ביותר, ו-`MAX` את הגדול ביותר.",
      },
      {
        q: "כמה שורות יש בתוצאה של `SELECT SUM(weight) FROM pets;`?",
        options: ["אחת", "שמונה", "אפס", "כמספר העמודות"],
        answer: 0,
        why: "פונקציית סיכום מכווצת הרבה שורות לערך אחד, ולכן מתקבלת שורה אחת.",
      },
      {
        q: "מה עושה `ROUND(3.666, 1)`?",
        options: ["מחזירה `3.7`", "מחזירה `3.6`", "מחזירה `4`", "מחזירה `3.666`"],
        answer: 0,
        why: "הפונקציה מעגלת לספרה אחת אחרי הנקודה, ולכן `3.666` הופך ל-`3.7`.",
      },
    ],
  },
  {
    title: "שאילתות 5: קיבוץ",
    lang: "sql",
    setup: SQL_PETS_SETUP,
    v2: true,
    pages: [
      {
        title: "סיכום לכל קבוצה",
        text: [
          "אפשר לסכם לא רק את כל הטבלה, אלא כל קבוצה בנפרד, למשל כמה חיות יש מכל סוג. לשם כך משתמשים ב-`GROUP BY` ושם של עמודה. השורות עם אותו ערך בעמודה הזו מתקבצות, וכל קבוצה נותנת שורה אחת בתוצאה.",
        ],
        example: "SELECT type, COUNT(*) FROM pets\nGROUP BY type;",
        trace: [
          ["GROUP BY type", "מקבצים את החיות לפי הסוג: חתולים, כלבים וציפורים."],
          ["SELECT type, COUNT(*)", "לכל קבוצה מציגים את הסוג ואת מספר החיות בה."],
        ],
        tip: "העמודה שמקבצים לפיה בדרך כלל מופיעה גם אחרי `SELECT`, כדי לדעת איזו שורה שייכת לאיזו קבוצה.",
      },
      {
        title: "קבוצות עם פונקציות שונות",
        text: [
          "כל פונקציית סיכום עובדת על כל קבוצה בנפרד. אפשר לבקש כמה סיכומים יחד, ולתת להם כינויים.",
        ],
        example: "SELECT type, MAX(age) AS oldest, SUM(weight) AS total\nFROM pets\nGROUP BY type;",
        trace: [
          ["MAX(age) AS oldest", "בכל קבוצה, הגיל הגבוה ביותר."],
          ["SUM(weight) AS total", "בכל קבוצה, סכום המשקלים."],
        ],
      },
      {
        title: "לסנן קבוצות עם `HAVING`",
        text: [
          "`WHERE` מסננת שורות לפני הקיבוץ. כדי לסנן קבוצות אחרי שהן נוצרו, למשל להשאיר רק קבוצות גדולות, משתמשים ב-`HAVING`. היא באה אחרי `GROUP BY`.",
        ],
        example: "SELECT type, COUNT(*) FROM pets\nGROUP BY type\nHAVING COUNT(*) > 2;",
        trace: [
          ["GROUP BY type", "קודם נוצרות הקבוצות."],
          ["HAVING COUNT(*) > 2", "נשארות רק קבוצות שיש בהן יותר משתי חיות."],
        ],
        warn: "לא כותבים פונקציית סיכום בתוך `WHERE`. תנאי על סיכום שייך ל-`HAVING`.",
      },
      {
        title: "מיון הקבוצות",
        text: [
          "`ORDER BY` באה בסוף, ואפשר למיין לפי הכינוי של הסיכום. כך מוצאים, למשל, את הקבוצה הגדולה ביותר.",
        ],
        example: "SELECT type, SUM(weight) AS total FROM pets\nGROUP BY type\nORDER BY total DESC;",
        trace: [
          ["GROUP BY type", "קבוצה לכל סוג."],
          ["ORDER BY total DESC", "מסדרים את הקבוצות לפי הסכום, מהגדול לקטן."],
        ],
      },
    ],
    tasks: [
      {
        desc: "הציגו את הסוג של החיות ואת מספר החיות מכל סוג.",
        start: "-- write your query here\n",
        expected: [["cat", 3], ["dog", 3], ["bird", 2]],
        hint: "SELECT type, COUNT(*) FROM pets GROUP BY type;",
        nudge: "בוחרים את `type` ואת `COUNT(*)`, ומקבצים לפי `type`.",
      },
      {
        desc: "הציגו את הסוג ואת הגיל הגבוה ביותר בכל סוג.",
        start: "-- write your query here\n",
        expected: [["cat", 7], ["dog", 9], ["bird", 4]],
        hint: "SELECT type, MAX(age) FROM pets GROUP BY type;",
        nudge: "הפונקציה `MAX` עובדת על כל קבוצה בנפרד.",
      },
      {
        desc: "הציגו את הסוג ואת סכום המשקלים של כל סוג.",
        start: "-- write your query here\n",
        expected: [["cat", 11], ["dog", 49], ["bird", 2]],
        hint: "SELECT type, SUM(weight) FROM pets GROUP BY type;",
        nudge: "אותה מבנה כמו קודם, עם `SUM(weight)`.",
      },
      {
        desc: "הציגו רק את הסוגים שיש מהם יותר משתי חיות.",
        start: "-- write your query here\n",
        expected: [["cat"], ["dog"]],
        hint: "SELECT type FROM pets GROUP BY type HAVING COUNT(*) > 2;",
        nudge: "תנאי על קבוצה כותבים ב-`HAVING`, אחרי `GROUP BY`.",
      },
      {
        desc: "הציגו את הסוג ואת סכום המשקלים (בכינוי `total`), מסודרים מהסכום הגדול לקטן.",
        start: "-- write your query here\n",
        expected: [["dog", 49], ["cat", 11], ["bird", 2]],
        ordered: true,
        cols: ["type", "total"],
        hint: "SELECT type, SUM(weight) AS total FROM pets GROUP BY type ORDER BY total DESC;",
        nudge: "תנו כינוי לסכום, ומיינו לפי הכינוי.",
      },
    ],
    quiz: [
      {
        q: "מה עושה `GROUP BY type`?",
        options: ["מקבצת שורות עם אותו סוג, וכל קבוצה נותנת שורה אחת", "מסדרת את הטבלה לפי סוג", "מוחקת שורות כפולות", "מסננת רק סוג אחד"],
        answer: 0,
        why: "כל הערכים השווים בעמודה `type` מתקבצים לקבוצה אחת, ולכל קבוצה יש שורה בתוצאה.",
      },
      {
        q: "איפה כותבים תנאי על מספר השורות בכל קבוצה?",
        options: ["ב-`HAVING`", "ב-`WHERE`", "ב-`LIMIT`", "ב-`FROM`"],
        answer: 0,
        why: "`WHERE` פועלת לפני הקיבוץ, על שורות. תנאי על סיכום של קבוצה כותבים ב-`HAVING`.",
      },
      {
        q: "מה מחזירה השאילתה `SELECT type, COUNT(*) FROM pets GROUP BY type;` בטבלה שלנו?",
        options: ["שלוש שורות, אחת לכל סוג", "שורה אחת", "שמונה שורות", "אין תוצאה"],
        answer: 0,
        why: "יש שלושה סוגים שונים: חתולים, כלבים וציפורים, ולכל סוג מתקבלת שורה אחת.",
      },
      {
        q: "מה הסדר הנכון של המילים?",
        options: ["`SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`", "`SELECT`, `GROUP BY`, `FROM`, `WHERE`", "`FROM`, `SELECT`, `GROUP BY`", "`SELECT`, `FROM`, `HAVING`, `GROUP BY`"],
        answer: 0,
        why: "זה הסדר הקבוע. כל חלק בא רק אם צריך אותו, אבל הסדר לא משתנה.",
      },
    ],
  },
  {
    title: "שאילתות 6: שתי טבלאות",
    lang: "sql",
    setup: SQL_LIBRARY_SETUP,
    v2: true,
    pages: [
      {
        title: "למה כמה טבלאות",
        text: [
          "במסד נתונים אמיתי לא שומרים הכול בטבלה אחת. במקום לכתוב את שם הסופר ליד כל ספר, שומרים סופרים בטבלה אחת וספרים בטבלה אחרת, וקושרים ביניהן.",
          "בחלק הזה נעבוד עם שתי טבלאות: `authors` (סופרים) עם העמודות `id`, `name` ו-`country`, ו-`books` (ספרים) עם `id`, `title`, `author_id`, `year` ו-`pages`.",
          "העמודה `author_id` בטבלת הספרים היא הקשר: היא מחזיקה את ה-`id` של הסופר.",
        ],
        example: "SELECT * FROM authors;",
        trace: [
          ["SELECT * FROM authors;", "מציגים את טבלת הסופרים. לכל סופר יש `id`, והוא ישמש לקשר לספרים."],
        ],
        tip: "כדי לראות גם את הספרים, שנו את הדוגמה ל-`books` והריצו שוב.",
      },
      {
        title: "`JOIN`: לחבר טבלאות",
        text: [
          "הפקודה `JOIN` מחברת שורות משתי טבלאות. אחרי `ON` כותבים לפי איזה תנאי מחברים: כאן, ה-`author_id` של הספר שווה ל-`id` של הסופר.",
          "כך מקבלים שורה אחת שמכילה גם פרטים על הספר וגם על הסופר שלו.",
        ],
        example: "SELECT books.title, authors.name\nFROM books\nJOIN authors ON books.author_id = authors.id;",
        trace: [
          ["FROM books", "מתחילים מטבלת הספרים."],
          ["JOIN authors ON books.author_id = authors.id", "לכל ספר מוצאים את הסופר ששלו ה-`id` שווה ל-`author_id` של הספר."],
          ["SELECT books.title, authors.name", "מציגים את שם הספר ואת שם הסופר."],
        ],
        tip: "כותבים את שם הטבלה לפני שם העמודה, עם נקודה, כדי שיהיה ברור מאיזו טבלה העמודה.",
      },
      {
        title: "קיצור שמות טבלאות",
        text: [
          "כותבים הרבה שמות טבלאות, ולכן נהוג לתת לכל טבלה כינוי קצר אחרי השם שלה. אחר כך משתמשים בכינוי במקום בשם המלא.",
        ],
        example: "SELECT b.title, a.name\nFROM books b\nJOIN authors a ON b.author_id = a.id;",
        trace: [
          ["FROM books b", "הכינוי של `books` הוא `b`."],
          ["JOIN authors a", "הכינוי של `authors` הוא `a`."],
          ["b.title, a.name", "קוראים לעמודות לפי הכינויים הקצרים."],
        ],
      },
      {
        title: "`JOIN` עם סינון וקיבוץ",
        text: [
          "אחרי `JOIN` אפשר להמשיך כרגיל עם `WHERE`, `GROUP BY` ו-`ORDER BY`. אפשר לסנן לפי עמודה של הטבלה השנייה, ולסכם לפי סופר.",
        ],
        example: "SELECT a.name, SUM(b.pages) AS total_pages\nFROM books b\nJOIN authors a ON b.author_id = a.id\nGROUP BY a.name;",
        trace: [
          ["JOIN authors a ON ...", "לכל ספר מצרפים את הסופר שלו."],
          ["GROUP BY a.name", "מקבצים לפי שם הסופר."],
          ["SUM(b.pages)", "לכל סופר מחברים את מספר העמודים של כל הספרים שלו."],
        ],
      },
    ],
    tasks: [
      {
        desc: "הציגו את שם הספר (`title`) ואת שם הסופר (`name`) של כל הספרים.",
        start: "-- write your query here\n",
        expected: [["1984", "Orwell"], ["Animal Farm", "Orwell"], ["War and Peace", "Tolstoy"], ["Emma", "Austen"], ["Pride and Prejudice", "Austen"], ["Anna Karenina", "Tolstoy"]],
        hint: "SELECT b.title, a.name FROM books b JOIN authors a ON b.author_id = a.id;",
        nudge: "חברו את `books` ל-`authors` כש-`author_id` שווה ל-`id`.",
      },
      {
        desc: "הציגו את שמות הספרים שנכתבו על ידי סופרים מהמדינה `UK`.",
        start: "-- write your query here\n",
        expected: [["1984"], ["Animal Farm"], ["Emma"], ["Pride and Prejudice"]],
        hint: "SELECT b.title FROM books b JOIN authors a ON b.author_id = a.id WHERE a.country = 'UK';",
        nudge: "אחרי ה-`JOIN` מוסיפים `WHERE` על העמודה `country`.",
      },
      {
        desc: "הציגו את שם הסופר של הספר `War and Peace`.",
        start: "-- write your query here\n",
        expected: [["Tolstoy"]],
        hint: "SELECT a.name FROM books b JOIN authors a ON b.author_id = a.id WHERE b.title = 'War and Peace';",
        nudge: "סננו לפי `title`, והציגו את `name` של הסופר.",
      },
      {
        desc: "הציגו את שם כל סופר ואת סכום העמודים של הספרים שלו.",
        start: "-- write your query here\n",
        expected: [["Orwell", 440], ["Tolstoy", 2089], ["Austen", 906]],
        hint: "SELECT a.name, SUM(b.pages) FROM books b JOIN authors a ON b.author_id = a.id GROUP BY a.name;",
        nudge: "מחברים, מקבצים לפי שם הסופר, ומסכמים את `pages`.",
      },
      {
        desc: "הציגו את שם הספר ואת שם הסופר של ספרים עם יותר מ-`400` עמודים, מהארוך לקצר.",
        start: "-- write your query here\n",
        expected: [["War and Peace", "Tolstoy"], ["Anna Karenina", "Tolstoy"], ["Emma", "Austen"], ["Pride and Prejudice", "Austen"]],
        ordered: true,
        hint: "SELECT b.title, a.name FROM books b JOIN authors a ON b.author_id = a.id WHERE b.pages > 400 ORDER BY b.pages DESC;",
        nudge: "מוסיפים `WHERE` על `pages`, ואחריו `ORDER BY` בסדר יורד.",
      },
    ],
    quiz: [
      {
        q: "מה העמודה `author_id` בטבלת הספרים?",
        options: ["הקשר לטבלת הסופרים: ה-`id` של הסופר", "שם הסופר", "מספר העמודים", "שנת ההוצאה"],
        answer: 0,
        why: "העמודה `author_id` מחזיקה את ה-`id` של הסופר, ובעזרתה `JOIN` מוצאת את הסופר של כל ספר.",
      },
      {
        q: "מה כותבים אחרי המילה `ON`?",
        options: ["את התנאי שלפיו מחברים את השורות", "את שם העמודה להצגה", "את מספר השורות", "את שם הטבלה החדשה"],
        answer: 0,
        why: "אחרי `ON` באה השוואה בין עמודות משתי הטבלאות, למשל `b.author_id = a.id`.",
      },
      {
        q: "מה אומר `FROM books b`?",
        options: ["לטבלה `books` יש כינוי קצר, `b`", "יש טבלה חדשה בשם `b`", "הטבלה `books` נמחקה", "העמודה `b` נבחרה"],
        answer: 0,
        why: "מילה שבאה אחרי שם טבלה היא כינוי קצר לטבלה, שאפשר להשתמש בו בהמשך השאילתה.",
      },
      {
        q: "למה כותבים `a.name` ולא רק `name`?",
        options: ["כדי שיהיה ברור מאיזו טבלה העמודה", "כי חייבים לכתוב נקודה", "כי `name` היא מילה אסורה", "כדי למיין את התוצאה"],
        answer: 0,
        why: "כששתי טבלאות יכולות להכיל עמודה באותו שם, מציינים את הטבלה לפני שם העמודה.",
      },
    ],
  },
  {
    title: "שאילתות 7: לשנות נתונים",
    lang: "sql",
    setup: SQL_PETS_SETUP,
    v2: true,
    pages: [
      {
        title: "להוסיף שורה: `INSERT`",
        text: [
          "עד עכשיו רק קראנו נתונים. כדי להוסיף שורה חדשה משתמשים ב-`INSERT INTO`, שם הטבלה, ואחרי `VALUES` את הערכים בסוגריים, לפי סדר העמודות.",
          "זה משנה את הטבלה עצמה. בדוגמאות כאן אפשר להריץ שוב ושוב, כי המסד מתאפס בכל הרצה.",
        ],
        example: "INSERT INTO pets VALUES (9, 'Pip', 'bird', 1, 1);\nSELECT * FROM pets WHERE id = 9;",
        trace: [
          ["INSERT INTO pets VALUES (...)", "מוסיפים שורה חדשה, והערכים מתאימים לעמודות לפי הסדר."],
          ["SELECT * FROM pets WHERE id = 9;", "בודקים שהשורה נוספה, עם שאילתה רגילה."],
        ],
        tip: "אחרי שינוי כדאי לבדוק אותו עם `SELECT`.",
      },
      {
        title: "לשנות ערכים: `UPDATE`",
        text: [
          "הפקודה `UPDATE` משנה ערכים בשורות קיימות. אחרי `SET` כותבים איזו עמודה לשנות ולאיזה ערך, ואחרי `WHERE` איזה שורות.",
        ],
        example: "UPDATE pets SET age = 4 WHERE name = 'Bo';\nSELECT name, age FROM pets WHERE name = 'Bo';",
        trace: [
          ["UPDATE pets SET age = 4", "משנים את העמודה `age` ל-`4`."],
          ["WHERE name = 'Bo'", "רק בשורה ששם החיה בה הוא `Bo`."],
        ],
        warn: "`UPDATE` בלי `WHERE` משנה את כל השורות בטבלה! תמיד בדקו שכתבתם `WHERE`.",
      },
      {
        title: "למחוק שורות: `DELETE`",
        text: [
          "הפקודה `DELETE FROM` מוחקת שורות. גם כאן `WHERE` קובעת אילו שורות. בלי `WHERE` נמחקות כל השורות בטבלה.",
        ],
        example: "DELETE FROM pets WHERE type = 'bird';\nSELECT COUNT(*) FROM pets;",
        trace: [
          ["DELETE FROM pets WHERE type = 'bird'", "מוחקים את כל הציפורים."],
          ["SELECT COUNT(*) FROM pets;", "בודקים כמה חיות נשארו: `6`."],
        ],
        warn: "אין כפתור ביטול. בעבודה אמיתית כדאי להריץ קודם `SELECT` עם אותו `WHERE`, ולראות אילו שורות יושפעו.",
      },
      {
        title: "ערכים חסרים: `NULL`",
        text: [
          "אפשר להוסיף שורה ולציין רק חלק מהעמודות, אם כותבים את שמותיהן אחרי שם הטבלה. עמודה שלא קיבלה ערך מקבלת `NULL`, כלומר ערך חסר.",
        ],
        example: "INSERT INTO pets (id, name, type)\nVALUES (10, 'Zed', 'cat');\nSELECT * FROM pets WHERE id = 10;",
        trace: [
          ["INSERT INTO pets (id, name, type)", "רק שלוש עמודות מקבלות ערך."],
          ["VALUES (10, 'Zed', 'cat')", "הערכים לפי הסדר של העמודות שנבחרו."],
          ["SELECT ...", "בעמודות `age` ו-`weight` מופיע `NULL`."],
        ],
      },
    ],
    tasks: [
      {
        desc: "הוסיפו לטבלה חיה חדשה: `id` הוא `9`, השם `Pip`, הסוג `bird`, הגיל `1` והמשקל `1`.",
        start: "-- write your statement here\n",
        verify: "SELECT * FROM pets WHERE id = 9;",
        expected: [[9, "Pip", "bird", 1, 1]],
        hint: "INSERT INTO pets VALUES (9, 'Pip', 'bird', 1, 1);",
        nudge: "הערכים נכתבים לפי סדר העמודות: `id`, `name`, `type`, `age`, `weight`.",
      },
      {
        desc: "שנו את הגיל של `Bo` ל-`2`.",
        start: "-- write your statement here\n",
        verify: "SELECT name, age FROM pets WHERE name = 'Bo';",
        expected: [["Bo", 2]],
        hint: "UPDATE pets SET age = 2 WHERE name = 'Bo';",
        nudge: "אל תשכחו `WHERE`, כדי לשנות רק את `Bo`.",
      },
      {
        desc: "מחקו את כל הציפורים מהטבלה.",
        start: "-- write your statement here\n",
        verify: "SELECT COUNT(*) FROM pets;",
        expected: [[6]],
        hint: "DELETE FROM pets WHERE type = 'bird';",
        nudge: "`DELETE FROM`, שם הטבלה, ו-`WHERE` שבוחרת את הציפורים.",
      },
      {
        desc: "הגדילו ב-`1` את המשקל של כל הכלבים.",
        start: "-- write your statement here\n",
        verify: "SELECT name, weight FROM pets WHERE type = 'dog';",
        expected: [["Rex", 19], ["Bo", 7], ["Max", 26]],
        hint: "UPDATE pets SET weight = weight + 1 WHERE type = 'dog';",
        nudge: "הערך החדש מחושב מהערך הישן: `weight = weight + 1`.",
      },
      {
        desc: "הוסיפו חיה עם `id` `10`, בשם `Zed` ובסוג `cat`, בלי לציין גיל ומשקל.",
        start: "-- write your statement here\n",
        verify: "SELECT name, age FROM pets WHERE id = 10;",
        expected: [["Zed", null]],
        hint: "INSERT INTO pets (id, name, type) VALUES (10, 'Zed', 'cat');",
        nudge: "כתבו את שמות שלוש העמודות אחרי שם הטבלה, ואחר כך את שלושת הערכים.",
      },
    ],
    quiz: [
      {
        q: "מה קורה אם כותבים `UPDATE pets SET age = 1;` בלי `WHERE`?",
        options: ["הגיל של כל החיות הופך ל-`1`", "לא קורה כלום", "יש שגיאה", "רק השורה הראשונה משתנה"],
        answer: 0,
        why: "בלי `WHERE` השינוי חל על כל השורות בטבלה. לכן תמיד בודקים שכתבתם אותה.",
      },
      {
        q: "איזו פקודה מוסיפה שורה חדשה לטבלה?",
        options: ["`INSERT INTO`", "`UPDATE`", "`DELETE FROM`", "`SELECT`"],
        answer: 0,
        why: "`INSERT INTO` מוסיפה שורה, `UPDATE` משנה שורות קיימות, ו-`DELETE FROM` מוחקת שורות.",
      },
      {
        q: "מה ערך העמודה `age` בשורה שנוספה עם `INSERT INTO pets (id, name, type) VALUES (11, 'Kit', 'cat');`?",
        options: ["`NULL`, ערך חסר", "`0`", "טקסט ריק", "שגיאה"],
        answer: 0,
        why: "עמודה שלא קיבלה ערך מקבלת `NULL`, כלומר ערך חסר.",
      },
      {
        q: "מה כדאי לעשות לפני `DELETE FROM pets WHERE age > 5;`?",
        options: ["להריץ קודם `SELECT` עם אותו `WHERE`, ולראות מה יימחק", "להריץ אותה פעמיים", "למחוק את ה-`WHERE`", "כלום, אפשר לבטל אחר כך"],
        answer: 0,
        why: "אין כפתור ביטול. `SELECT` עם אותו תנאי מראה בדיוק אילו שורות יושפעו.",
      },
    ],
  }
);
