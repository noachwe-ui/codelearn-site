// lessons14.js - the SQL course, pilot (3 units). "lang: 'sql'" marks a lesson whose code runs as SQL (see runners.js).
// "setup" builds the table every example and task of the lesson works on.
const SQL_PETS_SETUP = "CREATE TABLE pets (id INTEGER, name TEXT, type TEXT, age INTEGER, weight INTEGER); INSERT INTO pets VALUES (1, 'Mia', 'cat', 3, 4), (2, 'Rex', 'dog', 5, 18), (3, 'Bo', 'dog', 1, 6), (4, 'Luna', 'cat', 7, 4), (5, 'Coco', 'bird', 2, 1), (6, 'Max', 'dog', 9, 25), (7, 'Nala', 'cat', 1, 3), (8, 'Kiwi', 'bird', 4, 1);";
course.push(
  {
    title: "שאילתות 1: השאילתה הראשונה",
    lang: "sql",
    setup: SQL_PETS_SETUP,
    v2: true,
    pages: [
      {
        title: "מהו מסד נתונים?",
        text: [
          "מסד נתונים הוא מקום שבו שומרים הרבה מידע מסודר. כמעט כל אפליקציה משתמשת באחד: חנויות, בנקים, רשתות חברתיות ועוד.",
          "המידע נשמר בטבלאות, כמו בגיליון אלקטרוני. לכל טבלה יש עמודות (סוגי מידע, כמו שם או גיל) ושורות (פריט אחד, כמו חיית מחמד אחת).",
          "כדי לשאול את מסד הנתונים שאלות משתמשים בשפה שנקראת `SQL`. כותבים שאילתה, כלומר שאלה, ומקבלים טבלה עם התשובה.",
        ],
        tip: "גם כאן אפשר לכתוב ולהריץ שאילתות ממש על המסך, בלי להתקין כלום.",
      },
      {
        title: "הטבלה שלנו",
        text: [
          "בקורס הזה נעבוד עם טבלה בשם `pets`, שבה פרטים על חיות מחמד. בכל שורה יש חיה אחת, ובכל עמודה פרט אחד עליה.",
          "העמודות: `id` (מספר מזהה), `name` (שם), `type` (סוג: `cat`, `dog` או `bird`), `age` (גיל) ו-`weight` (משקל בקילוגרמים).",
          "לחצו על הרץ דוגמה כדי לראות את כל הטבלה.",
        ],
        example: "SELECT * FROM pets;",
        trace: [
          ["SELECT", "הפקודה שאומרת: הציגו לי נתונים."],
          ["*", "הכוכבית מייצגת את כל העמודות."],
          ["FROM pets", "מתוך הטבלה `pets`."],
        ],
        tip: "בטבלה שמונה שורות, כלומר שמונה חיות.",
      },
      {
        title: "לבחור עמודות",
        text: [
          "אחרי `SELECT` כותבים אילו עמודות להציג, ואחרי `FROM` כותבים מאיזו טבלה. כדי להציג כמה עמודות, מפרידים ביניהן בפסיק.",
        ],
        example: "SELECT name, age FROM pets;",
        trace: [
          ["SELECT name, age", "מציגים רק את העמודות `name` ו-`age`."],
          ["FROM pets", "מתוך הטבלה `pets`."],
        ],
        tip: "סדר העמודות בתוצאה הוא הסדר שבו כתבתם אותן.",
      },
      {
        title: "כללי כתיבה",
        text: [
          "מילות המפתח של `SQL`, כמו `SELECT` ו-`FROM`, נהוג לכתוב באותיות גדולות. זה לא חובה, אבל זה עוזר לקרוא.",
          "בסוף שאילתה שמים נקודה-פסיק (`;`). כשהשאילתה ארוכה, אפשר לשבור אותה לכמה שורות.",
        ],
        example: "SELECT name\nFROM pets;",
        trace: [
          ["SELECT name", "השורה הראשונה אומרת מה להציג."],
          ["FROM pets;", "השורה השנייה אומרת מאיפה. הנקודה-פסיק מסיימת את השאילתה."],
        ],
        warn: "שגיאת איות בשם של עמודה, למשל `nme` במקום `name`, יוצרת שגיאה.",
      },
    ],
    tasks: [
      {
        desc: "הציגו את השמות של כל חיות המחמד (העמודה `name`).",
        start: "-- write your query here\n",
        expected: [["Mia"], ["Rex"], ["Bo"], ["Luna"], ["Coco"], ["Max"], ["Nala"], ["Kiwi"]],
        hint: "SELECT name FROM pets;",
        nudge: "מה מציגים (`SELECT`) ומאיזו טבלה (`FROM`)?",
      },
      {
        desc: "הציגו את העמודות `name` ו-`type` של כל החיות.",
        start: "-- write your query here\n",
        expected: [["Mia", "cat"], ["Rex", "dog"], ["Bo", "dog"], ["Luna", "cat"], ["Coco", "bird"], ["Max", "dog"], ["Nala", "cat"], ["Kiwi", "bird"]],
        hint: "SELECT name, type FROM pets;",
        nudge: "שתי עמודות, ופסיק ביניהן.",
      },
      {
        desc: "הציגו את כל העמודות של כל החיות, בלי לכתוב את שמות העמודות.",
        start: "-- write your query here\n",
        expected: [[1, "Mia", "cat", 3, 4], [2, "Rex", "dog", 5, 18], [3, "Bo", "dog", 1, 6], [4, "Luna", "cat", 7, 4], [5, "Coco", "bird", 2, 1], [6, "Max", "dog", 9, 25], [7, "Nala", "cat", 1, 3], [8, "Kiwi", "bird", 4, 1]],
        hint: "SELECT * FROM pets;",
        nudge: "איזה סימן מייצג את כל העמודות?",
      },
      {
        desc: "הציגו רק את הגילאים (העמודה `age`) של כל החיות.",
        start: "-- write your query here\n",
        expected: [[3], [5], [1], [7], [2], [9], [1], [4]],
        hint: "SELECT age FROM pets;",
        nudge: "עמודה אחת בלבד.",
      },
    ],
    quiz: [
      {
        q: "מה אומרת השורה `SELECT name FROM pets;`?",
        options: ["להציג את העמודה `name` מהטבלה `pets`", "למחוק את הטבלה `pets`", "להוסיף עמודה בשם `name`", "לשנות את הערך `name`"],
        answer: 0,
        why: "`SELECT` מציגה נתונים. אחריה העמודה, ואחרי `FROM` שם הטבלה.",
      },
      {
        q: "מה מייצג הסימן `*` אחרי `SELECT`?",
        options: ["את כל העמודות", "כפל", "הערה", "את השורה הראשונה"],
        answer: 0,
        why: "הכוכבית מבקשת להציג את כל העמודות של הטבלה, בלי לכתוב אותן אחת אחת.",
      },
      {
        q: "מהי שורה בטבלה?",
        options: ["פריט אחד, כמו חיה אחת עם כל הפרטים עליה", "סוג של מידע, כמו שם או גיל", "השם של הטבלה", "שאילתה שכבר נכתבה"],
        answer: 0,
        why: "בכל שורה יש פריט אחד. סוגי המידע הם העמודות.",
      },
      {
        q: "מה חסר בשאילתה `SELECT name age FROM pets;`?",
        options: ["פסיק בין `name` ל-`age`", "נקודתיים", "סוגריים", "המילה `AND`"],
        answer: 0,
        why: "כשמציגים כמה עמודות, מפרידים ביניהן בפסיק.",
      },
    ],
  },
  {
    title: "שאילתות 2: סינון שורות",
    lang: "sql",
    setup: SQL_PETS_SETUP,
    v2: true,
    pages: [
      {
        title: "סינון עם תנאי",
        text: [
          "לרוב לא רוצים את כל השורות אלא רק חלק מהן. כדי לסנן משתמשים ב-`WHERE` ואחריה כותבים תנאי. רק שורות שמקיימות את התנאי יופיעו בתוצאה.",
          "`WHERE` באה אחרי `FROM`.",
        ],
        example: "SELECT name, age FROM pets WHERE age > 3;",
        trace: [
          ["SELECT name, age", "מציגים את השם והגיל."],
          ["FROM pets", "מהטבלה `pets`."],
          ["WHERE age > 3", "אבל רק של חיות שהגיל שלהן גדול מ-`3`."],
        ],
      },
      {
        title: "השוואות",
        text: [
          "ההשוואות: `=` שווה, `<>` שונה, `>` גדול, `<` קטן, `>=` גדול או שווה, ו-`<=` קטן או שווה.",
          "טקסט כותבים בגרשיים בודדים, כמו `'dog'`. מספר כותבים בלי גרשיים.",
        ],
        example: "SELECT name FROM pets WHERE type = 'dog';",
        trace: [
          ["WHERE type = 'dog'", "התנאי: הערך בעמודה `type` הוא `dog`."],
        ],
        warn: "בניגוד ל-`Python` ול-`JavaScript`, בהשוואה כותבים `=` אחד ולא שניים.",
      },
      {
        title: "כמה תנאים",
        text: [
          "`AND` דורשת ששני התנאים יתקיימו. `OR` דורשת שלפחות אחד מהם יתקיים.",
        ],
        example: "SELECT name FROM pets\nWHERE type = 'cat' AND age > 2;",
        trace: [
          ["WHERE type = 'cat'", "התנאי הראשון: החיה היא חתול."],
          ["AND age > 2;", "וגם התנאי השני: הגיל גדול מ-`2`. רק חתולים מבוגרים יופיעו."],
        ],
        tip: "אפשר לחבר כמה תנאים, ולהשתמש בסוגריים כדי להבהיר מה קודם למה.",
      },
      {
        title: "כשאין תוצאה",
        text: [
          "אם אף שורה לא מקיימת את התנאי, השאילתה לא נכשלת. היא פשוט מחזירה תוצאה ריקה, בלי שורות.",
        ],
        example: "SELECT name FROM pets WHERE age > 20;",
        trace: [
          ["WHERE age > 20", "אין חיה בגיל כזה, ולכן התוצאה ריקה."],
        ],
        tip: "תוצאה ריקה אינה שגיאה. היא אומרת שלא נמצא כלום.",
      },
    ],
    tasks: [
      {
        desc: "הציגו את השמות של כל הכלבים (העמודה `type` שווה ל-`dog`).",
        start: "-- write your query here\n",
        expected: [["Rex"], ["Bo"], ["Max"]],
        hint: "SELECT name FROM pets WHERE type = 'dog';",
        nudge: "אחרי `FROM pets` מוסיפים `WHERE` ותנאי. טקסט כותבים בגרשיים.",
      },
      {
        desc: "הציגו את השמות של החיות שהגיל שלהן גדול מ-`3`.",
        start: "-- write your query here\n",
        expected: [["Rex"], ["Luna"], ["Max"], ["Kiwi"]],
        hint: "SELECT name FROM pets WHERE age > 3;",
        nudge: "מספרים כותבים בלי גרשיים.",
      },
      {
        desc: "הציגו את השם והגיל של החתולים שהגיל שלהם `2` ומעלה.",
        start: "-- write your query here\n",
        expected: [["Mia", 3], ["Luna", 7]],
        hint: "SELECT name, age FROM pets WHERE type = 'cat' AND age >= 2;",
        nudge: "צריכים להתקיים שני תנאים יחד. איזו מילה מחברת אותם?",
      },
      {
        desc: "הציגו את השמות של החתולים וגם של הציפורים (בעזרת `OR`).",
        start: "-- write your query here\n",
        expected: [["Mia"], ["Luna"], ["Coco"], ["Nala"], ["Kiwi"]],
        hint: "SELECT name FROM pets WHERE type = 'cat' OR type = 'bird';",
        nudge: "מספיק שאחד מהתנאים יתקיים. כתבו את `type` בכל תנאי מחדש.",
      },
      {
        desc: "הציגו את כל העמודות של החיות ששוקלות פחות מ-`5` קילוגרמים.",
        start: "-- write your query here\n",
        expected: [[1, "Mia", "cat", 3, 4], [4, "Luna", "cat", 7, 4], [5, "Coco", "bird", 2, 1], [7, "Nala", "cat", 1, 3], [8, "Kiwi", "bird", 4, 1]],
        hint: "SELECT * FROM pets WHERE weight < 5;",
        nudge: "הכוכבית מציגה את כל העמודות, ו-`WHERE` מסננת לפי `weight`.",
      },
    ],
    quiz: [
      {
        q: "איזו שאילתה מציגה רק את הכלבים?",
        options: ["`SELECT * FROM pets WHERE type = 'dog';`", "`SELECT * FROM pets WHERE type == 'dog';`", "`SELECT * FROM pets WHERE dog;`", "`SELECT dog FROM pets;`"],
        answer: 0,
        why: "בתנאי של `SQL` כותבים `=` אחד, והטקסט נכתב בגרשיים.",
      },
      {
        q: "מה ההבדל בין `AND` ל-`OR`?",
        options: ["ב-`AND` שני התנאים חייבים להתקיים, וב-`OR` מספיק שאחד יתקיים", "אין הבדל ביניהן", "ב-`OR` שני התנאים חייבים להתקיים", "`AND` משמשת רק למספרים"],
        answer: 0,
        why: "`AND` מצמצמת את התוצאה, כי כל התנאים נדרשים. `OR` מרחיבה אותה, כי מספיק תנאי אחד.",
      },
      {
        q: "מה מחזירה שאילתה אם אף שורה לא מקיימת את התנאי?",
        options: ["תוצאה ריקה, בלי שורות", "שגיאה", "את כל השורות", "שורה אחת עם הערך `0`"],
        answer: 0,
        why: "כשלא נמצא כלום, מקבלים תוצאה ריקה. זו תשובה תקינה ולא שגיאה.",
      },
      {
        q: "איך כותבים נכון את הטקסט `dog` בתנאי?",
        options: ["`'dog'`", "`dog`", "`(dog)`", "`#dog#`"],
        answer: 0,
        why: "טקסט בתנאי כותבים בגרשיים בודדים. בלי גרשיים `SQL` חושבת ש-`dog` הוא שם של עמודה.",
      },
    ],
  },
  {
    title: "שאילתות 3: מיון והגבלה",
    lang: "sql",
    setup: SQL_PETS_SETUP,
    v2: true,
    pages: [
      {
        title: "לסדר את התוצאה",
        text: [
          "כברירת מחדל השורות מופיעות בסדר שבו נשמרו. כדי לסדר אותן משתמשים ב-`ORDER BY` ושם של עמודה. הסדר הרגיל עולה, מהקטן לגדול.",
          "כדי לקבל סדר יורד, מהגדול לקטן, מוסיפים אחרי שם העמודה את `DESC`.",
        ],
        example: "SELECT name, age FROM pets\nORDER BY age DESC;",
        trace: [
          ["SELECT name, age FROM pets", "מציגים את השם והגיל של כל החיות."],
          ["ORDER BY age DESC;", "מסדרים לפי גיל, מהגדול לקטן."],
        ],
      },
      {
        title: "להגביל את מספר השורות",
        text: [
          "עם `LIMIT` ומספר מקבלים רק את השורות הראשונות של התוצאה. בשילוב עם `ORDER BY` אפשר למצוא, למשל, את החיה המבוגרת ביותר.",
        ],
        example: "SELECT name, age FROM pets\nORDER BY age DESC\nLIMIT 3;",
        trace: [
          ["ORDER BY age DESC", "קודם מסדרים מהמבוגרת לצעירה."],
          ["LIMIT 3;", "ואז לוקחים רק את שלוש הראשונות: שלוש החיות המבוגרות ביותר."],
        ],
        tip: "קודם מסדרים ואחר כך מגבילים. בלי סדר, `LIMIT` לוקחת שורות לא צפויות.",
      },
      {
        title: "כינוי לעמודה",
        text: [
          "עם `AS` אפשר לתת לעמודה שם אחר בתוצאה. זה לא משנה את הטבלה, רק את הכותרת בתוצאה.",
        ],
        example: "SELECT name AS pet_name FROM pets;",
        trace: [
          ["name AS pet_name", "העמודה `name` תוצג בכותרת `pet_name`."],
        ],
      },
      {
        title: "בלי כפילויות",
        text: [
          "כשמוסיפים `DISTINCT` אחרי `SELECT`, כל ערך מופיע פעם אחת בלבד. כך אפשר לראות אילו סוגים יש בטבלה, בלי לחזור על אותו סוג.",
        ],
        example: "SELECT DISTINCT type FROM pets;",
        trace: [
          ["SELECT DISTINCT type", "מציגים את הערכים בעמודה `type`, כל ערך פעם אחת."],
          ["FROM pets;", "מהטבלה `pets`. בטבלה יש שלושה סוגים שונים."],
        ],
      },
      {
        title: "סדר המילים",
        text: [
          "המילים בשאילתה מופיעות תמיד בסדר קבוע: `SELECT`, `FROM`, `WHERE`, `ORDER BY`, ובסוף `LIMIT`. אם הסדר שונה, מקבלים שגיאה.",
        ],
        example: "SELECT name, weight FROM pets\nWHERE type = 'dog'\nORDER BY weight DESC\nLIMIT 1;",
        trace: [
          ["SELECT name, weight FROM pets", "מציגים שם ומשקל, מהטבלה `pets`."],
          ["WHERE type = 'dog'", "רק של כלבים."],
          ["ORDER BY weight DESC", "מסדרים מהכבד לקל."],
          ["LIMIT 1;", "ולוקחים רק את הראשון: הכלב הכבד ביותר."],
        ],
      },
    ],
    tasks: [
      {
        desc: "הציגו את השמות של כל החיות, מסודרים לפי `name` בסדר אלפביתי.",
        start: "-- write your query here\n",
        expected: [["Bo"], ["Coco"], ["Kiwi"], ["Luna"], ["Max"], ["Mia"], ["Nala"], ["Rex"]],
        ordered: true,
        hint: "SELECT name FROM pets ORDER BY name;",
        nudge: "מוסיפים `ORDER BY` ואת שם העמודה.",
      },
      {
        desc: "הציגו את השם והגיל של שלוש החיות המבוגרות ביותר, מהמבוגרת לצעירה.",
        start: "-- write your query here\n",
        expected: [["Max", 9], ["Luna", 7], ["Rex", 5]],
        ordered: true,
        hint: "SELECT name, age FROM pets ORDER BY age DESC LIMIT 3;",
        nudge: "קודם סדר יורד לפי הגיל, ואז הגבלה לשלוש שורות.",
        whyFail: [{ when: "order", say: "בדקו שהסדר יורד, עם `DESC`." }],
      },
      {
        desc: "הציגו את השם של החיה הכבדה ביותר בלבד.",
        start: "-- write your query here\n",
        expected: [["Max"]],
        hint: "SELECT name FROM pets ORDER BY weight DESC LIMIT 1;",
        nudge: "סדרו לפי המשקל מהגדול לקטן, ולקחו שורה אחת.",
      },
      {
        desc: "הציגו את העמודה `name` בכינוי `pet_name`.",
        start: "-- write your query here\n",
        expected: [["Mia"], ["Rex"], ["Bo"], ["Luna"], ["Coco"], ["Max"], ["Nala"], ["Kiwi"]],
        cols: ["pet_name"],
        hint: "SELECT name AS pet_name FROM pets;",
        nudge: "אחרי שם העמודה כותבים `AS` ואת הכינוי.",
      },
      {
        desc: "הציגו את סוגי החיות שיש בטבלה, כל סוג פעם אחת בלבד.",
        start: "-- write your query here\n",
        expected: [["cat"], ["dog"], ["bird"]],
        hint: "SELECT DISTINCT type FROM pets;",
        nudge: "איזו מילה מסירה כפילויות?",
      },
      {
        desc: "הציגו את השם של החתול הצעיר ביותר.",
        start: "-- write your query here\n",
        expected: [["Nala"]],
        hint: "SELECT name FROM pets WHERE type = 'cat' ORDER BY age LIMIT 1;",
        nudge: "סננו חתולים, סדרו לפי גיל, ולקחו שורה אחת. הסדר הרגיל עולה.",
      },
    ],
    quiz: [
      {
        q: "איזו שאילתה מציגה את הגילאים מהגדול לקטן?",
        options: ["`SELECT age FROM pets ORDER BY age DESC;`", "`SELECT age FROM pets ORDER BY age;`", "`SELECT age FROM pets SORT age;`", "`SELECT age FROM pets LIMIT age;`"],
        answer: 0,
        why: "`ORDER BY` מסדרת, ו-`DESC` הופכת את הסדר ליורד.",
      },
      {
        q: "מה עושה `LIMIT 2` בסוף שאילתה?",
        options: ["מציגה רק את שתי השורות הראשונות של התוצאה", "מוחקת שתי שורות", "מציגה רק שתי עמודות", "בוחרת את הערך `2`"],
        answer: 0,
        why: "`LIMIT` חותכת את התוצאה אחרי המספר שכתבתם.",
      },
      {
        q: "מה עושה `DISTINCT`?",
        options: ["מסירה כפילויות, כך שכל ערך מופיע פעם אחת", "מסדרת את התוצאה", "מחזירה את הערך הגדול ביותר", "מוחקת את הטבלה"],
        answer: 0,
        why: "`DISTINCT` מציגה כל ערך פעם אחת בלבד.",
      },
      {
        q: "מהו הסדר הנכון של המילים בשאילתה?",
        options: ["`SELECT`, `FROM`, `WHERE`, `ORDER BY`", "`FROM`, `SELECT`, `ORDER BY`, `WHERE`", "`WHERE`, `SELECT`, `FROM`, `ORDER BY`", "`ORDER BY`, `SELECT`, `FROM`, `WHERE`"],
        answer: 0,
        why: "הסדר הקבוע הוא `SELECT`, אחריה `FROM`, אחריה `WHERE`, אחריה `ORDER BY`, ובסוף `LIMIT`.",
      },
    ],
  }
);
