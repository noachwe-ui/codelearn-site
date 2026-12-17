// lessons13b.js - the Python course, part 2 (units 4 to 8): lists, for, while, text, dictionaries.
course.push(
  {
    title: 'פייתון 4: רשימות',
    lang: 'python',
    v2: true,
    pages: [
      {
        title: 'רשימה: כמה ערכים יחד',
        text: [
          'רשימה היא משתנה אחד שמחזיק הרבה ערכים לפי סדר. כותבים אותה בין סוגריים מרובעים, ומפרידים בין הערכים בפסיקים.',
          'אם למדתם `JavaScript`, זה מוכר: רשימה בפייתון היא כמו מערך. כשמדפיסים רשימה, פייתון מציגה אותה עם הסוגריים והמרכאות.',
        ],
        example: 'fruits = ["apple", "banana", "cherry"]\nprint(fruits)',
        trace: [
          ['fruits = [...]', 'נוצרת רשימה עם שלושה ערכים, והיא נשמרת בשם `fruits`.'],
          ['print(fruits)', 'מדפיס את כל הרשימה, כולל הסוגריים המרובעים והפסיקים.'],
        ],
        tip: 'רשימה ריקה כותבים כך: `[]`.',
      },
      {
        title: 'מקום ברשימה',
        text: [
          'לכל ערך ברשימה יש מספר מקום. הספירה מתחילה מ-`0`, ולא מ-`1`. כדי להגיע לערך כותבים את שם הרשימה ואת המקום בסוגריים מרובעים.',
          'אפשר גם לספור מהסוף: `-1` הוא הערך האחרון, ו-`-2` הוא הלפני אחרון.',
        ],
        example: 'fruits = ["apple", "banana", "cherry"]\nprint(fruits[0])\nprint(fruits[2])\nprint(fruits[-1])',
        trace: [
          ['print(fruits[0])', 'המקום הראשון הוא `0`, ולכן מודפס `apple`.'],
          ['print(fruits[2])', 'המקום השלישי הוא `2`, ולכן מודפס `cherry`.'],
          ['print(fruits[-1])', 'מקום `-1` הוא הערך האחרון, ולכן שוב `cherry`.'],
        ],
        warn: 'בקשה למקום שאין ברשימה, כמו `fruits[5]` ברשימה של שלושה ערכים, יוצרת שגיאה.',
      },
      {
        title: 'להוסיף, להסיר ולשנות',
        text: [
          'הפעולה `append` מוסיפה ערך בסוף הרשימה. הפעולה `remove` מסירה ערך לפי השם שלו. אפשר גם לשנות ערך קיים אם נותנים לו מקום חדש.',
          'הפעולות האלה משנות את הרשימה עצמה, ולכן אין צורך לשמור את התוצאה במשתנה חדש.',
        ],
        example: 'nums = [10, 20, 30]\nnums.append(40)\nnums.remove(20)\nnums[0] = 5\nprint(nums)',
        trace: [
          ['nums.append(40)', 'מוסיף את `40` בסוף: `[10, 20, 30, 40]`.'],
          ['nums.remove(20)', 'מסיר את הערך `20`: `[10, 30, 40]`.'],
          ['nums[0] = 5', 'מחליף את הערך במקום `0`: `[5, 30, 40]`.'],
          ['print(nums)', 'מדפיס את הרשימה הסופית.'],
        ],
      },
      {
        title: 'כמה ערכים, ואם יש',
        text: [
          'הפונקציה `len` מחזירה כמה ערכים יש ברשימה. המילה `in` בודקת אם ערך נמצא ברשימה, ונותנת `True` או `False`.',
        ],
        example: 'pets = ["cat", "dog", "bird"]\nprint(len(pets))\nprint("dog" in pets)\nprint("fish" in pets)',
        trace: [
          ['print(len(pets))', 'ברשימה שלושה ערכים, ולכן מודפס `3`.'],
          ['print("dog" in pets)', '`dog` נמצא ברשימה, ולכן `True`.'],
          ['print("fish" in pets)', '`fish` לא נמצא ברשימה, ולכן `False`.'],
        ],
        tip: 'אותה `len` עובדת גם על טקסט. נראה את זה בהמשך.',
      },
    ],
    tasks: [
      {
        desc: 'הרשימה `nums` כבר קיימת. הדפיסו את הערך השני ברשימה.',
        start: 'nums = [10, 20, 30, 40]\n',
        expected: '20',
        hint: 'nums = [10, 20, 30, 40]\nprint(nums[1])',
        nudge: 'הספירה מתחילה מ-`0`. איזה מקום הוא הערך השני?',
      },
      {
        desc: 'הוסיפו את `"blue"` לסוף הרשימה `colors`, והדפיסו את הרשימה.',
        start: 'colors = ["red", "green"]\n',
        expected: "['red', 'green', 'blue']",
        hint: 'colors = ["red", "green"]\ncolors.append("blue")\nprint(colors)',
        nudge: 'הפעולה שמוסיפה ערך בסוף רשימה נכתבת אחרי נקודה, אחרי שם הרשימה.',
      },
      {
        desc: 'הדפיסו כמה ערכים יש ברשימה `pets`.',
        start: 'pets = ["cat", "dog", "bird", "fish"]\n',
        expected: '4',
        hint: 'pets = ["cat", "dog", "bird", "fish"]\nprint(len(pets))',
        nudge: 'איזו פונקציה סופרת ערכים?',
      },
      {
        desc: 'כתבו פונקציה `last_item` שמקבלת רשימה ומחזירה את הערך האחרון בה.',
        start: 'def last_item(items):\n    \n',
        fn: 'last_item',
        tests: [[[[1, 2, 3]], 3], [[['a', 'b']], 'b'], [[[7]], 7]],
        hint: 'def last_item(items):\n    return items[-1]',
        nudge: 'איזה מקום מייצג את הערך האחרון, בלי לדעת את אורך הרשימה?',
      },
      {
        desc: 'כתבו פונקציה `has_item` שמקבלת רשימה וערך, ומחזירה `True` אם הערך נמצא ברשימה, ואחרת `False`.',
        start: 'def has_item(items, item):\n    \n',
        fn: 'has_item',
        tests: [[[[1, 2, 3], 2], true], [[[1, 2, 3], 5], false], [[['a'], 'a'], true], [[[], 1], false]],
        hint: 'def has_item(items, item):\n    return item in items',
        nudge: 'המילה `in` כבר נותנת `True` או `False`.',
      },
    ],
    quiz: [
      {
        q: 'מה יודפס?',
        code: 'nums = [4, 5, 6]\nprint(nums[0])',
        options: ['`4`', '`5`', '`6`', 'שגיאה'],
        answer: 0,
        why: 'הספירה מתחילה מ-`0`, ולכן מקום `0` הוא הערך הראשון, `4`.',
      },
      {
        q: 'מה יודפס?',
        code: 'nums = [1, 2]\nnums.append(3)\nprint(len(nums))',
        options: ['`2`', '`3`', '`[1, 2, 3]`', '`1`'],
        answer: 1,
        why: 'אחרי `append` יש ברשימה שלושה ערכים, והפונקציה `len` סופרת אותם.',
      },
      {
        q: 'מה יודפס?',
        code: 'letters = ["a", "b", "c"]\nprint(letters[-1])',
        options: ['`a`', '`b`', '`c`', 'שגיאה'],
        answer: 2,
        why: 'מקום `-1` הוא הערך האחרון ברשימה, `c`.',
      },
      {
        q: 'מה יודפס?',
        code: 'pets = ["cat", "dog"]\nprint("bird" in pets)',
        options: ['`True`', '`False`', '`bird`', 'שגיאה'],
        answer: 1,
        why: '`bird` לא נמצא ברשימה, ולכן התוצאה היא `False`.',
      },
    ],
  },
  {
    title: 'פייתון 5: לולאת `for`',
    lang: 'python',
    v2: true,
    pages: [
      {
        title: 'לחזור על פעולה',
        text: [
          'לולאה היא דרך לחזור על קוד כמה פעמים בלי לכתוב אותו מחדש. הלולאה `for` עוברת על ערכים אחד אחרי השני, ובכל סבב מריצה את השורות המוזחות שמתחתיה.',
          'כמו ב-`if`, אחרי השורה של `for` באות נקודתיים, והשורות שחוזרות מוזחות פנימה.',
        ],
        example: 'for i in range(3):\n    print("Hello")',
        trace: [
          ['for i in range(3):', 'הלולאה תרוץ שלוש פעמים. בכל סבב `i` מקבל ערך אחר: `0`, אחר כך `1`, אחר כך `2`.'],
          ['    print("Hello")', 'השורה המוזחת רצה בכל סבב, ולכן `Hello` מודפס שלוש פעמים.'],
        ],
      },
      {
        title: '`range`: מספרים לפי סדר',
        text: [
          'הפונקציה `range` יוצרת רצף מספרים. `range(5)` נותנת את `0` עד `4`, כלומר חמישה מספרים, והמספר האחרון לא נכלל.',
          'עם שני מספרים, `range(1, 6)`, הרצף מתחיל מהראשון ונגמר לפני השני: `1` עד `5`.',
        ],
        example: 'for n in range(1, 4):\n    print(n)',
        trace: [
          ['for n in range(1, 4):', 'הרצף הוא `1`, `2`, `3`. המספר `4` לא נכלל.'],
          ['    print(n)', 'בכל סבב מודפס הערך הנוכחי של `n`.'],
        ],
        tip: 'כדי לקבל את המספרים מ-`1` עד `10`, כותבים `range(1, 11)`.',
      },
      {
        title: 'לעבור על רשימה',
        text: [
          'אפשר לעבור על כל ערך ברשימה ישירות, בלי מספרי מקום. בכל סבב המשתנה שבלולאה מחזיק ערך אחד מהרשימה.',
        ],
        example: 'pets = ["cat", "dog", "bird"]\nfor pet in pets:\n    print(pet)',
        trace: [
          ['for pet in pets:', 'בסבב הראשון `pet` הוא `cat`, בשני `dog`, ובשלישי `bird`.'],
          ['    print(pet)', 'מדפיס את הערך הנוכחי, ולכן כל ערך מודפס בשורה משלו.'],
        ],
      },
      {
        title: 'לצבור תוצאה',
        text: [
          'כדי לחשב סכום עושים משתנה שמתחיל ב-`0`, ובכל סבב מוסיפים אליו ערך. הסימן `+=` הוא קיצור: `total += n` זהה ל-`total = total + n`.',
        ],
        example: 'total = 0\nfor n in [3, 5, 2]:\n    total += n\nprint(total)',
        trace: [
          ['total = 0', 'הסכום מתחיל ב-`0`.'],
          ['for n in [3, 5, 2]:', 'עוברים על הערכים אחד אחרי השני.'],
          ['    total += n', 'בכל סבב מוסיפים את `n` לסכום: `3`, אחר כך `8`, אחר כך `10`.'],
          ['print(total)', 'אחרי הלולאה מדפיסים את התוצאה, `10`.'],
        ],
        warn: 'הדפסה בתוך הלולאה מדפיסה בכל סבב. כדי להדפיס רק את התוצאה הסופית, כותבים את `print` מחוץ ללולאה, בלי הזחה.',
      },
      {
        title: 'לולאה עם תנאי',
        text: [
          'אפשר לשים `if` בתוך לולאה, כדי לעשות משהו רק עם חלק מהערכים. כך סופרים למשל כמה מספרים זוגיים יש. מספר הוא זוגי אם השארית שלו בחילוק ב-`2` היא `0`.',
        ],
        example: 'count = 0\nfor n in [1, 2, 3, 4]:\n    if n % 2 == 0:\n        count += 1\nprint(count)',
        trace: [
          ['if n % 2 == 0:', 'בודקים אם `n` זוגי. זה נכון עבור `2` ועבור `4`.'],
          ['        count += 1', 'השורה הזו מוזחת פעמיים, כי היא בתוך ה-`if` שבתוך הלולאה. היא רצה רק כשהתנאי נכון.'],
          ['print(count)', 'מודפס `2`, מספר הערכים הזוגיים.'],
        ],
      },
    ],
    tasks: [
      {
        desc: 'הדפיסו את המספרים מ-`1` עד `5`, כל מספר בשורה משלו, בעזרת לולאה.',
        start: '# write your code here\n',
        expected: '1\n2\n3\n4\n5',
        hint: 'for n in range(1, 6):\n    print(n)',
        nudge: 'הרצף `range(1, 6)` נגמר לפני `6`.',
      },
      {
        desc: 'עברו בלולאה על הרשימה `words` והדפיסו כל ערך בשורה משלו.',
        start: 'words = ["red", "green", "blue"]\n',
        expected: 'red\ngreen\nblue',
        hint: 'words = ["red", "green", "blue"]\nfor word in words:\n    print(word)',
        nudge: 'בכל סבב המשתנה שבלולאה מחזיק ערך אחד מהרשימה. הדפיסו אותו.',
      },
      {
        desc: 'חשבו את סכום המספרים מ-`1` עד `10` בעזרת לולאה, והדפיסו אותו רק פעם אחת בסוף.',
        start: 'total = 0\n',
        expected: '55',
        hint: 'total = 0\nfor n in range(1, 11):\n    total += n\nprint(total)',
        nudge: 'הוסיפו את `n` לסכום בתוך הלולאה, והדפיסו מחוץ ללולאה.',
      },
      {
        desc: 'כתבו פונקציה `total` שמקבלת רשימת מספרים ומחזירה את הסכום שלהם. אין להשתמש ב-`sum`.',
        start: 'def total(nums):\n    \n',
        fn: 'total',
        tests: [[[[1, 2, 3]], 6], [[[10]], 10], [[[]], 0], [[[5, -2]], 3]],
        hint: 'def total(nums):\n    result = 0\n    for n in nums:\n        result += n\n    return result',
        nudge: 'התחילו מ-`0`, הוסיפו כל ערך בלולאה, ובסוף החזירו את התוצאה.',
      },
      {
        desc: 'כתבו פונקציה `count_even` שמקבלת רשימת מספרים ומחזירה כמה מהם זוגיים.',
        start: 'def count_even(nums):\n    \n',
        fn: 'count_even',
        tests: [[[[2, 4, 5]], 2], [[[1, 3]], 0], [[[]], 0], [[[6]], 1]],
        hint: 'def count_even(nums):\n    count = 0\n    for n in nums:\n        if n % 2 == 0:\n            count += 1\n    return count',
        nudge: 'בכל סבב בדקו עם `if` אם השארית בחילוק ב-`2` היא `0`.',
      },
    ],
    quiz: [
      {
        q: 'כמה פעמים תודפס המילה `Hi`?',
        code: 'for i in range(4):\n    print("Hi")',
        options: ['פעם אחת', 'ארבע פעמים', 'חמש פעמים', 'אף פעם'],
        answer: 1,
        why: 'הרצף `range(4)` נותן ארבעה מספרים: `0`, `1`, `2`, `3`. לכן הלולאה רצה ארבע פעמים.',
      },
      {
        q: 'מה יודפס?',
        code: 'for n in range(2, 5):\n    print(n)',
        options: ['`2`, `3`, `4`, `5`', '`2`, `3`, `4`', '`3`, `4`, `5`', '`2`, `5`'],
        answer: 1,
        why: 'הרצף מתחיל ב-`2` ונגמר לפני `5`, ולכן מודפסים `2`, `3` ו-`4`.',
      },
      {
        q: 'מה יודפס?',
        code: 'total = 0\nfor n in [1, 2, 3]:\n    total += n\nprint(total)',
        options: ['`3`', '`6`', '`1`', '`123`'],
        answer: 1,
        why: 'הסכום גדל בכל סבב: `1`, אחר כך `3`, אחר כך `6`. ההדפסה מחוץ ללולאה, ולכן מודפס רק `6`.',
      },
      {
        q: 'מה יודפס?',
        code: 'for n in [1, 2, 3, 4]:\n    if n > 2:\n        print(n)',
        options: ['`1`, `2`', '`3`, `4`', '`2`, `3`', '`4`'],
        answer: 1,
        why: 'ההדפסה קורית רק כשהתנאי `n > 2` נכון, כלומר עבור `3` ועבור `4`.',
      },
    ],
  },
  {
    title: 'פייתון 6: לולאת `while`',
    lang: 'python',
    v2: true,
    pages: [
      {
        title: 'לחזור כל עוד התנאי נכון',
        text: [
          'הלולאה `while` חוזרת על השורות המוזחות שוב ושוב, כל עוד התנאי נכון. היא מתאימה כשלא יודעים מראש כמה סבבים יהיו.',
          'בכל סבב בודקים את התנאי מחדש. כשהוא נהיה לא נכון, הלולאה נגמרת והקוד ממשיך אחריה.',
        ],
        example: 'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1\nprint("Go")',
        trace: [
          ['while count > 0:', 'כל עוד `count` גדול מ-`0`, הלולאה ממשיכה.'],
          ['    print(count)', 'מדפיס את הערך הנוכחי: `3`, אחר כך `2`, אחר כך `1`.'],
          ['    count -= 1', 'מקטין את `count` ב-`1`. בלי השורה הזו התנאי לא היה נהיה לא נכון לעולם.'],
          ['print("Go")', 'כש-`count` מגיע ל-`0`, הלולאה נגמרת ומודפס `Go`.'],
        ],
      },
      {
        title: 'לא להיתקע',
        text: [
          'לולאה שהתנאי שלה נשאר נכון תמיד לא נגמרת, והתוכנית נתקעת. כדי למנוע את זה, בדקו שבכל סבב משהו משתנה, ושהתנאי יהפוך בסוף ללא נכון.',
          'כאן, אם הלולאה לא נגמרת, האפליקציה עוצרת אותה ומסבירה מה קרה.',
        ],
        example: 'n = 1\nwhile n < 50:\n    n = n * 2\nprint(n)',
        trace: [
          ['n = 1', 'מתחילים מ-`1`.'],
          ['while n < 50:', 'כל עוד `n` קטן מ-`50`.'],
          ['    n = n * 2', 'כל סבב מכפיל: `2`, `4`, `8`, `16`, `32`, `64`.'],
          ['print(n)', 'כש-`n` מגיע ל-`64` התנאי לא נכון, והלולאה נגמרת. מודפס `64`.'],
        ],
        warn: 'שכחתם לשנות את המשתנה שבתנאי? הלולאה לא תיגמר.',
      },
      {
        title: '`break`: לעצור באמצע',
        text: [
          'הפקודה `break` עוצרת את הלולאה מיד, גם אם התנאי עדיין נכון. היא שימושית כשמוצאים מה שחיפשו ואין טעם להמשיך.',
        ],
        example: 'for n in [3, 8, 5, 10]:\n    if n > 6:\n        print(n)\n        break',
        trace: [
          ['if n > 6:', 'בודקים אם המספר גדול מ-`6`. עבור `3` לא, ועבור `8` כן.'],
          ['        print(n)', 'מדפיס `8`.'],
          ['        break', 'עוצר את הלולאה. הערכים `5` ו-`10` כבר לא נבדקים.'],
        ],
        tip: 'ה-`break` עובד גם בלולאת `for` וגם בלולאת `while`.',
      },
      {
        title: 'מתי `for` ומתי `while`',
        text: [
          'כשיודעים על מה עוברים, על רשימה או על מספר קבוע של פעמים, משתמשים ב-`for`. כשחוזרים עד שמשהו קורה, ולא יודעים כמה סבבים זה ייקח, משתמשים ב-`while`.',
        ],
        tip: 'כל לולאת `for` אפשר לכתוב גם כ-`while`, אבל לרוב `for` קצרה וברורה יותר.',
      },
    ],
    tasks: [
      {
        desc: 'הדפיסו ספירה לאחור מ-`3` עד `1`, כל מספר בשורה משלו, בעזרת `while`.',
        start: 'count = 3\n',
        expected: '3\n2\n1',
        hint: 'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1',
        nudge: 'אל תשכחו להקטין את `count` בתוך הלולאה.',
      },
      {
        desc: 'המשתנה `n` מתחיל ב-`1`. כפלו אותו ב-`2` שוב ושוב כל עוד הוא קטן מ-`100`, והדפיסו את התוצאה הסופית.',
        start: 'n = 1\n',
        expected: '128',
        hint: 'n = 1\nwhile n < 100:\n    n = n * 2\nprint(n)',
        nudge: 'התנאי הוא `n < 100`. ההדפסה מחוץ ללולאה.',
      },
      {
        desc: 'כתבו פונקציה `count_digits` שמקבלת מספר שלם וחיובי ומחזירה כמה ספרות יש בו. רמז: חלוקה ב-`10` בלי שארית מורידה ספרה אחת.',
        start: 'def count_digits(n):\n    \n',
        fn: 'count_digits',
        tests: [[[7], 1], [[123], 3], [[1000], 4], [[99], 2]],
        hint: 'def count_digits(n):\n    count = 0\n    while n > 0:\n        n = n // 10\n        count += 1\n    return count',
        nudge: 'כל עוד `n` גדול מ-`0`: הוסיפו `1` לספירה, וחלקו את `n` ב-`10` בלי שארית.',
      },
      {
        desc: 'כתבו פונקציה `first_square_over` שמקבלת מספר `limit` ומחזירה את הריבוע הראשון (`1`, `4`, `9`, `16`...) שגדול מ-`limit`.',
        start: 'def first_square_over(limit):\n    \n',
        fn: 'first_square_over',
        tests: [[[10], 16], [[50], 64], [[0], 1], [[16], 25]],
        hint: 'def first_square_over(limit):\n    i = 1\n    while i * i <= limit:\n        i += 1\n    return i * i',
        nudge: 'הגדילו את `i` כל עוד `i * i` עדיין לא גדול מ-`limit`.',
      },
      {
        desc: 'כתבו פונקציה `sum_until_negative` שמקבלת רשימת מספרים ומחזירה את סכום המספרים עד המספר השלילי הראשון, בלי לכלול אותו. אם אין מספר שלילי, הסכום הוא של כולם.',
        start: 'def sum_until_negative(nums):\n    \n',
        fn: 'sum_until_negative',
        tests: [[[[1, 2, -1, 5]], 3], [[[4, 4]], 8], [[[-1, 3]], 0], [[[]], 0]],
        hint: 'def sum_until_negative(nums):\n    total = 0\n    for n in nums:\n        if n < 0:\n            break\n        total += n\n    return total',
        nudge: 'עברו על הרשימה, ועצרו עם `break` כשמגיעים למספר שלילי.',
      },
    ],
    quiz: [
      {
        q: 'מה יודפס?',
        code: 'n = 0\nwhile n < 3:\n    n += 1\nprint(n)',
        options: ['`0`', '`2`', '`3`', '`4`'],
        answer: 2,
        why: 'הלולאה רצה כל עוד `n` קטן מ-`3`, ונגמרת כש-`n` מגיע ל-`3`. אז מודפס `3`.',
      },
      {
        q: 'מה יקרה בקוד הזה?',
        code: 'x = 1\nwhile x > 0:\n    print(x)',
        options: ['יודפס `1` פעם אחת', 'הלולאה לא תיגמר', 'תהיה שגיאת איות', 'לא יודפס כלום'],
        answer: 1,
        why: 'הערך של `x` לא משתנה בתוך הלולאה, ולכן התנאי נשאר נכון תמיד, והלולאה לא נגמרת.',
      },
      {
        q: 'מה יודפס?',
        code: 'for n in [1, 5, 2]:\n    if n == 5:\n        break\n    print(n)',
        options: ['`1`', '`1`, `5`', '`1`, `2`', '`1`, `5`, `2`'],
        answer: 0,
        why: 'בערך `5` מופעל `break` לפני ההדפסה, והלולאה נעצרת. מודפס רק `1`.',
      },
      {
        q: 'באיזו לולאה מתאים להשתמש כשעוברים על כל הערכים ברשימה?',
        options: ['`for`', '`while`, כי אין ברירה', 'שתיהן שגויות', '`break`'],
        answer: 0,
        why: 'כשיודעים על מה עוברים, לולאת `for` קצרה ובטוחה יותר.',
      },
    ],
  },
  {
    title: 'פייתון 7: טקסט',
    lang: 'python',
    v2: true,
    pages: [
      {
        title: 'אורך ומקום בטקסט',
        text: [
          'טקסט הוא רצף של אותיות, ואפשר להתייחס אליו כמו לרשימה. הפונקציה `len` נותנת את מספר התווים, והסוגריים המרובעים נותנים תו לפי מקום. גם כאן הספירה מתחילה מ-`0`.',
          'רווחים וסימנים נספרים כתווים.',
        ],
        example: 'word = "Python"\nprint(len(word))\nprint(word[0])\nprint(word[-1])',
        trace: [
          ['print(len(word))', 'בטקסט שש אותיות, ולכן `6`.'],
          ['print(word[0])', 'התו הראשון: `P`.'],
          ['print(word[-1])', 'התו האחרון: `n`.'],
        ],
      },
      {
        title: 'פעולות על טקסט',
        text: [
          'לטקסט יש פעולות מוכנות, שכותבים אחרי נקודה. `upper` הופכת לאותיות גדולות, `lower` לאותיות קטנות, ו-`replace` מחליפה חלק בטקסט.',
          'הפעולות האלה לא משנות את הטקסט המקורי. הן מחזירות טקסט חדש, ולכן מדפיסים אותו או שומרים אותו במשתנה.',
        ],
        example: 'text = "Hello World"\nprint(text.upper())\nprint(text.lower())\nprint(text.replace("World", "Python"))',
        trace: [
          ['text.upper()', 'כל האותיות גדולות: `HELLO WORLD`.'],
          ['text.lower()', 'כל האותיות קטנות: `hello world`.'],
          ['text.replace("World", "Python")', 'מחליפה את `World` ב-`Python`: `Hello Python`.'],
        ],
        warn: 'בשורה `text.upper()` לבד, בלי `print` ובלי משתנה, התוצאה הולכת לאיבוד.',
      },
      {
        title: 'פיצול לרשימה',
        text: [
          'הפעולה `split` מפצלת טקסט לרשימה של חלקים. בלי ערך בסוגריים היא מפצלת לפי רווחים, ולכן היא מתאימה לספירת מילים.',
        ],
        example: 'sentence = "I love Python"\nwords = sentence.split()\nprint(words)\nprint(len(words))',
        trace: [
          ['sentence.split()', 'מפצלת לפי רווחים: `["I", "love", "Python"]`.'],
          ['print(words)', 'מדפיס את הרשימה של שלוש המילים.'],
          ['print(len(words))', 'מספר המילים: `3`.'],
        ],
      },
      {
        title: 'לעבור על אותיות',
        text: [
          'אפשר לעבור בלולאה על כל התווים בטקסט, כמו על רשימה. בכל סבב המשתנה מחזיק תו אחד.',
        ],
        example: 'count = 0\nfor ch in "banana":\n    if ch == "a":\n        count += 1\nprint(count)',
        trace: [
          ['for ch in "banana":', 'בכל סבב `ch` הוא אות אחת: `b`, `a`, `n`, `a`, `n`, `a`.'],
          ['    if ch == "a":', 'בודקים אם האות היא `a`. זה נכון בשלושה סבבים.'],
          ['print(count)', 'מודפס `3`, מספר ה-`a` בטקסט.'],
        ],
      },
    ],
    tasks: [
      {
        desc: 'הדפיסו את מספר התווים בטקסט שבמשתנה `phrase`.',
        start: 'phrase = "Python programming"\n',
        expected: '18',
        hint: 'phrase = "Python programming"\nprint(len(phrase))',
        nudge: 'הפונקציה `len` עובדת גם על טקסט.',
      },
      {
        desc: 'הדפיסו את הטקסט שבמשתנה `greeting` באותיות גדולות.',
        start: 'greeting = "hello world"\n',
        expected: 'HELLO WORLD',
        hint: 'greeting = "hello world"\nprint(greeting.upper())',
        nudge: 'הפעולה כתובה אחרי נקודה, ואחריה סוגריים.',
      },
      {
        desc: 'המשתנה `sentence` מכיל משפט. הדפיסו אותו אחרי שהחלפתם את המילה `cats` במילה `dogs`.',
        start: 'sentence = "I like cats"\n',
        expected: 'I like dogs',
        hint: 'sentence = "I like cats"\nprint(sentence.replace("cats", "dogs"))',
        nudge: 'הפעולה `replace` מקבלת שני ערכים: מה להחליף ובמה.',
      },
      {
        desc: 'כתבו פונקציה `first_and_last` שמקבלת טקסט ומחזירה טקסט שמורכב מהאות הראשונה ומהאות האחרונה שלו.',
        start: 'def first_and_last(text):\n    \n',
        fn: 'first_and_last',
        tests: [[['hello'], 'ho'], [['a'], 'aa'], [['Python'], 'Pn']],
        hint: 'def first_and_last(text):\n    return text[0] + text[-1]',
        nudge: 'חברו את התו שבמקום `0` עם התו שבמקום `-1`.',
      },
      {
        desc: 'כתבו פונקציה `count_letter` שמקבלת טקסט ואות, ומחזירה כמה פעמים האות מופיעה בטקסט.',
        start: 'def count_letter(text, letter):\n    \n',
        fn: 'count_letter',
        tests: [[['banana', 'a'], 3], [['hello', 'z'], 0], [['mississippi', 's'], 4], [['', 'a'], 0]],
        hint: 'def count_letter(text, letter):\n    count = 0\n    for ch in text:\n        if ch == letter:\n            count += 1\n    return count',
        nudge: 'עברו על התווים בלולאה, והוסיפו `1` לספירה כשהתו שווה לאות.',
      },
      {
        desc: 'כתבו פונקציה `count_words` שמקבלת משפט ומחזירה כמה מילים יש בו.',
        start: 'def count_words(sentence):\n    \n',
        fn: 'count_words',
        tests: [[['I love python'], 3], [['one'], 1], [['a b c d'], 4]],
        hint: 'def count_words(sentence):\n    return len(sentence.split())',
        nudge: 'פצלו את המשפט לרשימה של מילים, וספרו אותה.',
      },
    ],
    quiz: [
      {
        q: 'מה יודפס?',
        code: 'print(len("hi there"))',
        options: ['`7`', '`8`', '`2`', '`9`'],
        answer: 1,
        why: 'גם הרווח נספר כתו. יש שתי אותיות, רווח וחמש אותיות, ביחד שמונה תווים.',
      },
      {
        q: 'מה יודפס?',
        code: 'print("python"[1])',
        options: ['`p`', '`y`', '`t`', '`n`'],
        answer: 1,
        why: 'הספירה מתחילה מ-`0`, ולכן מקום `1` הוא האות השנייה, `y`.',
      },
      {
        q: 'מה יודפס?',
        code: 'text = "abc"\ntext.upper()\nprint(text)',
        options: ['`ABC`', '`abc`', '`Abc`', 'שגיאה'],
        answer: 1,
        why: 'הפעולה `upper` מחזירה טקסט חדש ולא משנה את המקורי. כאן התוצאה לא נשמרה, ולכן `text` נשאר `abc`.',
      },
      {
        q: 'מה יודפס?',
        code: 'print("a b c".split())',
        options: ['`a b c`', "`['a', 'b', 'c']`", '`3`', "`['abc']`"],
        answer: 1,
        why: 'הפעולה `split` מפצלת לפי רווחים ומחזירה רשימה: `[\'a\', \'b\', \'c\']`.',
      },
    ],
  },
  {
    title: 'פייתון 8: מילונים',
    lang: 'python',
    v2: true,
    pages: [
      {
        title: 'מילון: מפתח וערך',
        text: [
          'מילון שומר ערכים לפי שם, ולא לפי מקום. כל פריט הוא זוג: מפתח וערך. כותבים אותו בין סוגריים מסולסלים, עם נקודתיים בין המפתח לערך.',
          'אם למדתם `JavaScript`, מילון דומה לאובייקט. כדי להגיע לערך כותבים את המפתח בסוגריים מרובעים.',
        ],
        example: 'person = {"name": "Dana", "age": 12}\nprint(person["name"])\nprint(person["age"])',
        trace: [
          ['person = {...}', 'נוצר מילון עם שני פריטים: `name` ו-`age`.'],
          ['print(person["name"])', 'הערך של המפתח `name`: `Dana`.'],
          ['print(person["age"])', 'הערך של המפתח `age`: `12`.'],
        ],
        warn: 'בקשה למפתח שאין במילון יוצרת שגיאה.',
      },
      {
        title: 'להוסיף ולשנות',
        text: [
          'כדי להוסיף פריט או לשנות ערך קיים כותבים את המפתח בסוגריים מרובעים ונותנים לו ערך עם `=`. אם המפתח קיים, הערך מתחלף. אם לא, נוסף פריט חדש.',
          'הפונקציה `len` סופרת כמה פריטים יש במילון.',
        ],
        example: 'person = {"name": "Dana"}\nperson["city"] = "Haifa"\nperson["name"] = "Dina"\nprint(person)\nprint(len(person))',
        trace: [
          ['person["city"] = "Haifa"', 'המפתח `city` לא היה קיים, ולכן נוסף פריט חדש.'],
          ['person["name"] = "Dina"', 'המפתח `name` כבר היה קיים, ולכן הערך שלו התחלף.'],
          ['print(len(person))', 'במילון שני פריטים, ולכן `2`.'],
        ],
      },
      {
        title: 'לעבור על מילון',
        text: [
          'לולאה על מילון עוברת על המפתחות. הפעולה `values` נותנת את הערכים, והפעולה `items` נותנת זוגות של מפתח וערך.',
          'המילה `in` בודקת אם מפתח קיים במילון.',
        ],
        example: 'prices = {"apple": 3, "pear": 5}\nfor key in prices:\n    print(key)\nfor key, value in prices.items():\n    print(key, value)\nprint("apple" in prices)',
        trace: [
          ['for key in prices:', 'בכל סבב `key` הוא מפתח אחד: `apple`, אחר כך `pear`.'],
          ['for key, value in prices.items():', 'בכל סבב יש גם מפתח וגם ערך, ואפשר להשתמש בשניהם.'],
          ['print("apple" in prices)', '`apple` הוא מפתח במילון, ולכן `True`.'],
        ],
      },
      {
        title: 'מילון לספירה',
        text: [
          'מילון הוא דרך מצוינת לספור. המפתח הוא מה שסופרים, והערך הוא הספירה. הפעולה `get` מחזירה את הערך של מפתח, ואם אין אותו, מחזירה ערך ברירת מחדל שקובעים אנחנו, כאן `0`.',
        ],
        example: 'counts = {}\nfor ch in "aab":\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts)',
        trace: [
          ['counts = {}', 'מילון ריק.'],
          ['counts.get(ch, 0)', 'אם האות כבר במילון מקבלים את הספירה שלה, ואם לא מקבלים `0`.'],
          ['counts[ch] = ... + 1', 'שומרים את הספירה המעודכנת. אחרי הלולאה: `a` הופיעה פעמיים ו-`b` פעם אחת.'],
        ],
      },
    ],
    tasks: [
      {
        desc: 'המילון `person` כבר קיים. הדפיסו את הערך של המפתח `city`.',
        start: 'person = {"name": "Dana", "city": "Haifa"}\n',
        expected: 'Haifa',
        hint: 'person = {"name": "Dana", "city": "Haifa"}\nprint(person["city"])',
        nudge: 'כתבו את שם המילון ואחריו את המפתח בסוגריים מרובעים.',
      },
      {
        desc: 'הוסיפו למילון `stock` את המפתח `"pear"` עם הערך `4`, והדפיסו כמה פריטים יש עכשיו במילון.',
        start: 'stock = {"apple": 7}\n',
        expected: '2',
        hint: 'stock = {"apple": 7}\nstock["pear"] = 4\nprint(len(stock))',
        nudge: 'נותנים ערך למפתח חדש עם `=`, ואז סופרים עם `len`.',
      },
      {
        desc: 'כתבו פונקציה `get_age` שמקבלת מילון של אדם ומחזירה את הערך של המפתח `age`.',
        start: 'def get_age(person):\n    \n',
        fn: 'get_age',
        tests: [[[{ name: 'A', age: 5 }], 5], [[{ age: 40, name: 'B' }], 40]],
        hint: 'def get_age(person):\n    return person["age"]',
        nudge: 'הגיעו לערך לפי המפתח, בסוגריים מרובעים.',
      },
      {
        desc: 'כתבו פונקציה `total_price` שמקבלת מילון של מחירים ומחזירה את הסכום של כל הערכים.',
        start: 'def total_price(prices):\n    \n',
        fn: 'total_price',
        tests: [[[{ a: 2, b: 3 }], 5], [[{ x: 10 }], 10], [[{}], 0]],
        hint: 'def total_price(prices):\n    total = 0\n    for value in prices.values():\n        total += value\n    return total',
        nudge: 'עברו על `prices.values()` וצברו סכום.',
      },
      {
        desc: 'כתבו פונקציה `count_items` שמקבלת רשימה של מילים ומחזירה מילון שמראה כמה פעמים כל מילה מופיעה.',
        start: 'def count_items(items):\n    \n',
        fn: 'count_items',
        tests: [[[['a', 'b', 'a']], { a: 2, b: 1 }], [[[]], {}], [[['x', 'x', 'x']], { x: 3 }]],
        hint: 'def count_items(items):\n    counts = {}\n    for item in items:\n        counts[item] = counts.get(item, 0) + 1\n    return counts',
        nudge: 'התחילו במילון ריק, ובכל סבב הוסיפו `1` לספירה של הערך, עם `get`.',
      },
    ],
    quiz: [
      {
        q: 'מה יודפס?',
        code: 'd = {"x": 1, "y": 2}\nprint(d["y"])',
        options: ['`1`', '`2`', '`y`', 'שגיאה'],
        answer: 1,
        why: 'הערך של המפתח `y` הוא `2`.',
      },
      {
        q: 'מה יודפס?',
        code: 'd = {"a": 1}\nd["b"] = 2\nprint(len(d))',
        options: ['`1`', '`2`', '`3`', 'שגיאה'],
        answer: 1,
        why: 'נוסף פריט חדש, ולכן יש במילון שני פריטים.',
      },
      {
        q: 'מה יודפס?',
        code: 'd = {"a": 1}\nprint("b" in d)',
        options: ['`True`', '`False`', '`b`', 'שגיאה'],
        answer: 1,
        why: 'המילה `in` בודקת מפתחות, ו-`b` אינו מפתח במילון.',
      },
      {
        q: 'מה יודפס?',
        code: 'd = {"a": 5}\nprint(d.get("z", 0))',
        options: ['`5`', '`0`', '`z`', 'שגיאה'],
        answer: 1,
        why: 'המפתח `z` לא קיים, ולכן `get` מחזירה את ערך ברירת המחדל, `0`, ולא שגיאה.',
      },
    ],
  }
);
