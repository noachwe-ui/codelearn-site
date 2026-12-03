// lessons9.js - Batch 4b: the web page course, part 2 (boxes, page structure, a project).
course.push(
  {
    title: 'אתר 4: מרווחים וקופסאות',
    html: true,
    v2: true,
    pages: [
      {
        title: 'כל אלמנט הוא קופסה',
        text: [
          'דמיינו תמונה ממוסגרת על קיר. יש את התמונה עצמה, יש מסביבה שוליים לבנים, יש מסגרת, ומחוץ למסגרת יש קצת קיר ריק עד התמונה הבאה.',
          'כך הדפדפן רואה כל אלמנט בדף: תוכן, רווח פנימי (`padding`), מסגרת (`border`) ורווח חיצוני (`margin`). ארבע שכבות, זו בתוך זו.',
        ],
        example: '<style>\n  div {\n    background-color: lightblue;\n    padding: 20px;\n    border: 3px solid navy;\n    margin: 30px;\n  }\n</style>\n<div>קופסה עם ארבע שכבות</div>',
        trace: [
          ['background-color: lightblue;', 'צבע הרקע ממלא את התוכן ואת הרווח הפנימי.'],
          ['padding: 20px;', 'רווח פנימי, בין הטקסט למסגרת.'],
          ['border: 3px solid navy;', 'המסגרת עצמה.'],
          ['margin: 30px;', 'רווח חיצוני, מחוץ למסגרת. הרקע לא צובע אותו.'],
        ],
        tip: 'שימו לב שהרקע הכחול מגיע עד המסגרת, ושהרווח החיצוני נשאר לבן.',
      },
      {
        title: '`padding`: רווח פנימי',
        text: [
          'התכונה `padding` מוסיפה רווח בין התוכן למסגרת. בלעדיה הטקסט נצמד לקצה. ככל שהערך גדול יותר, התוכן נושם יותר.',
        ],
        example: '<style>\n  .tight { background-color: yellow; }\n  .roomy { background-color: yellow; padding: 25px; }\n</style>\n<p class="tight">בלי רווח פנימי</p>\n<p class="roomy">עם רווח פנימי</p>',
        trace: [
          ['.tight { background-color: yellow; }', 'רק רקע. הטקסט נצמד לקצה הצהוב.'],
          ['.roomy { ... padding: 25px; }', 'אותו רקע, אבל עם רווח פנימי. הצהוב נהיה גדול יותר.'],
        ],
        tip: 'אפשר גם לשלוט בצד אחד בלבד: `padding-top` למעלה, `padding-bottom` למטה.',
      },
      {
        title: '`margin`: רווח חיצוני',
        text: [
          'התכונה `margin` מוסיפה רווח מחוץ לאלמנט, כדי להרחיק אותו מאלמנטים אחרים. היא לא נצבעת ברקע, והיא יוצרת מרחק בין הקופסאות.',
          'גם כאן אפשר לבחור צד אחד: `margin-bottom` מוסיפה רווח מתחת לאלמנט.',
        ],
        example: '<style>\n  p {\n    background-color: lightgreen;\n    margin-bottom: 30px;\n  }\n</style>\n<p>פסקה ראשונה</p>\n<p>פסקה שנייה</p>',
        trace: [
          ['background-color: lightgreen;', 'כל פסקה צבועה בירוק.'],
          ['margin-bottom: 30px;', 'רווח של שלושים פיקסלים מתחת לכל פסקה, מחוץ לצבע.'],
        ],
        warn: 'אל תבלבלו: `padding` בתוך המסגרת, ו-`margin` מחוץ למסגרת.',
      },
      {
        title: 'רוחב וגובה',
        text: [
          'התכונות `width` ו-`height` קובעות את הרוחב והגובה של האלמנט. אם לא כתבתם אותן, הדפדפן מתאים את הגודל לתוכן.',
          'בלי קופסה צבועה קשה לראות את הגודל, ולכן נוסיף צבע רקע.',
        ],
        example: '<style>\n  .box {\n    width: 200px;\n    height: 100px;\n    background-color: orange;\n  }\n</style>\n<div class="box">קופסה</div>',
        trace: [
          ['width: 200px;', 'הרוחב: מאתיים פיקסלים.'],
          ['height: 100px;', 'הגובה: מאה פיקסלים.'],
          ['background-color: orange;', 'הרקע כתום, כדי שנראה את הגודל.'],
        ],
      },
      {
        title: 'פינות מעוגלות',
        text: [
          'התכונה `border-radius` מעגלת את הפינות של האלמנט. ככל שהערך גדול יותר, הפינות עגולות יותר.',
          'היא עובדת גם כשאין מסגרת, ואז היא מעגלת את הפינות של הרקע.',
        ],
        example: '<style>\n  div {\n    background-color: pink;\n    padding: 20px;\n    border-radius: 15px;\n  }\n</style>\n<div>קופסה עגולה</div>',
        trace: [
          ['padding: 20px;', 'רווח פנימי, כדי שהצבע יהיה גדול יותר.'],
          ['border-radius: 15px;', 'הפינות מעוגלות ברדיוס של חמישה עשר פיקסלים.'],
        ],
      },
      {
        title: 'טעויות נפוצות',
        text: [
          'הטעות הכי נפוצה בעיצוב מרווחים היא לשכוח יחידת מידה. הערך `200` לבדו לא עובד בדפדפן, וצריך לכתוב `200px`. חוץ מהערך אפס, שאינו צריך יחידה.',
          'טעות נוספת היא להחליף בין `margin` ל-`padding`. אם רוצים רווח בין הטקסט למסגרת, זה `padding`. אם רוצים להרחיק קופסה מקופסה אחרת, זה `margin`.',
        ],
        example: '<style>\n  .a { width: 200; background-color: orange; }\n  .b { width: 200px; background-color: orange; }\n</style>\n<div class="a">בלי יחידה</div>\n<div class="b">עם יחידה</div>',
        trace: [
          ['.a { width: 200; ... }', 'הערך בלי `px` נדחה, והקופסה מתכווצת לתוכן.'],
          ['.b { width: 200px; ... }', 'הערך עם `px` מתקבל והקופסה רחבה.'],
        ],
        warn: 'אם עיצוב לא עובד, בדקו קודם אם חסרה יחידת מידה או נקודותיים.',
      },
    ],
    tasks: [
      {
        desc: 'עצבו את הקופסה (`div`): רקע בצבע `lightblue` ורווח פנימי של `20px`.',
        start: '<style>\n  \n</style>\n<div>קופסה</div>\n',
        rules: [
          { css: ['div', 'background-color', 'lightblue'], what: 'הרקע כחול בהיר', say: 'הוסיפו `background-color: lightblue;` לכלל של `div`.' },
          { css: ['div', 'padding', '20px'], what: 'הרווח הפנימי הוא 20px', say: 'הוסיפו `padding: 20px;` לכלל של `div`.' },
        ],
        hint: '<style>\n  div {\n    background-color: lightblue;\n    padding: 20px;\n  }\n</style>\n<div>קופסה</div>',
        nudge: 'שתי הוראות בכלל אחד. איזו תכונה משנה את הרקע ואיזו מוסיפה רווח פנימי?',
      },
      {
        desc: 'הוסיפו לכל פסקה (`p`) רווח חיצוני של `30px` מתחתיה.',
        start: '<style>\n  \n</style>\n<p>פסקה ראשונה</p>\n<p>פסקה שנייה</p>\n',
        rules: [{ css: ['p', 'margin-bottom', '30px'], what: 'יש רווח חיצוני של 30px מתחת לכל פסקה', say: 'כתבו `margin-bottom: 30px;` בכלל של `p`.' }],
        hint: '<style>\n  p { margin-bottom: 30px; }\n</style>\n<p>פסקה ראשונה</p>\n<p>פסקה שנייה</p>',
        nudge: 'רווח חיצוני הוא `margin`, ואנחנו רוצים אותו רק מתחת. איך כותבים תכונה לצד אחד?',
      },
      {
        desc: 'עצבו את `.box`: רוחב `200px`, גובה `100px` ורקע `orange`.',
        start: '<style>\n  \n</style>\n<div class="box">קופסה</div>\n',
        rules: [
          { css: ['.box', 'width', '200px'], what: 'הרוחב הוא 200px', say: 'הוסיפו `width: 200px;` לכלל של `.box`.' },
          { css: ['.box', 'height', '100px'], what: 'הגובה הוא 100px', say: 'הוסיפו `height: 100px;` לכלל של `.box`.' },
          { css: ['.box', 'background-color', 'orange'], what: 'הרקע כתום', say: 'הוסיפו `background-color: orange;` לכלל של `.box`.' },
        ],
        hint: '<style>\n  .box {\n    width: 200px;\n    height: 100px;\n    background-color: orange;\n  }\n</style>\n<div class="box">קופסה</div>',
        nudge: 'הסלקטור `.box` כבר מתאים לקופסה. מה צריך לכתוב בתוך הכלל?',
      },
      {
        desc: 'עצבו את הקופסה (`div`): רקע `pink`, ופינות מעוגלות עם `border-radius` של `15px`.',
        start: '<style>\n  \n</style>\n<div>קופסה עגולה</div>\n',
        rules: [
          { css: ['div', 'background-color', 'pink'], what: 'הרקע ורוד', say: 'הוסיפו `background-color: pink;` לכלל של `div`.' },
          { css: ['div', 'border-radius', '15px'], what: 'הפינות מעוגלות ב-15px', say: 'הוסיפו `border-radius: 15px;` לכלל של `div`.' },
        ],
        hint: '<style>\n  div {\n    background-color: pink;\n    border-radius: 15px;\n  }\n</style>\n<div>קופסה עגולה</div>',
        nudge: 'הצבע והפינות הן שתי הוראות נפרדות באותו כלל.',
      },
      {
        desc: 'תנו לשתי הקופסאות את הערך `box` ב-`class`, ועצבו אותן יחד: רווח חיצוני `10px` ורווח פנימי `15px`.',
        start: '<style>\n  \n</style>\n<div>ראשונה</div>\n<div>שנייה</div>\n',
        rules: [
          { sel: 'div.box', count: 2, what: 'לשתי הקופסאות יש class בשם box', say: 'הוסיפו `class="box"` לשתי תגיות `<div>`.' },
          { css: ['.box', 'margin', '10px'], what: 'הרווח החיצוני הוא 10px', say: 'כתבו `margin: 10px;` בכלל של `.box`.' },
          { css: ['.box', 'padding', '15px'], what: 'הרווח הפנימי הוא 15px', say: 'כתבו `padding: 15px;` בכלל של `.box`.' },
        ],
        hint: '<style>\n  .box {\n    margin: 10px;\n    padding: 15px;\n  }\n</style>\n<div class="box">ראשונה</div>\n<div class="box">שנייה</div>',
        nudge: 'קודם הוסיפו תכונה לשתי התגיות, ואז כתבו כלל אחד שמטפל בשתיהן.',
      },
      {
        desc: 'מצאו את הטעויות בקוד ותקנו אותן: רוחב `200px` וגובה `100px`.',
        start: '<style>\n  div { width: 200; height: 100px; }\n</style>\n<div>קופסה</div>\n',
        rules: [
          { css: ['div', 'width', '200px'], what: 'הרוחב הוא 200px', say: 'בערך של `width` חסרה יחידת מידה.' },
          { css: ['div', 'height', '100px'], what: 'הגובה הוא 100px', say: 'בדקו את הערך של `height`.' },
        ],
        hint: '<style>\n  div { width: 200px; height: 100px; }\n</style>\n<div>קופסה</div>',
        nudge: 'מספר לבדו הוא לא ערך מלא בעיצוב. מה חסר אחרי המספר?',
      },
    ],
    quiz: [
      {
        q: 'איזו תכונה יוצרת רווח בין הטקסט למסגרת שלו?',
        options: ['`margin`', '`padding`', '`width`', '`border-radius`'],
        answer: 1,
        why: 'התכונה `padding` יוצרת רווח פנימי בין התוכן למסגרת. התכונה `margin` יוצרת רווח מחוץ למסגרת.',
      },
      {
        q: 'מה חסר בהוראה `width: 200;`?',
        options: ['נקודותיים', 'יחידת מידה כמו `px`', 'סוגריים', 'שם של צבע'],
        answer: 1,
        why: 'ערך של מידה צריך יחידה, כמו `px`. בלעדיה הדפדפן מתעלם מההוראה.',
      },
      {
        q: 'איזו תכונה מרחיקה קופסה מהאלמנטים שמסביבה?',
        options: ['`padding`', '`color`', '`height`', '`margin`'],
        answer: 3,
        why: 'התכונה `margin` מוסיפה רווח חיצוני, ולכן היא מרחיקה את הקופסה מאלמנטים אחרים.',
      },
    ],
  },
  {
    title: 'אתר 5: מבנה של דף',
    html: true,
    v2: true,
    pages: [
      {
        title: 'החלקים של דף',
        text: [
          'עיתון בנוי מחלקים: כותרת ראשית למעלה, כתבות באמצע, ופרטי המערכת למטה. גם דף אינטרנט מתחלק כך, ויש לכל חלק תגית משלו.',
          'התגית `<header>` מסמנת את החלק העליון, `<main>` את התוכן העיקרי, ו-`<footer>` את החלק התחתון. הן לא משנות את המראה, אבל מסבירות לדפדפן ולקוראי מסך מה כל חלק עושה.',
        ],
        example: '<header>\n  <h1>האתר שלי</h1>\n</header>\n<main>\n  <p>התוכן העיקרי</p>\n</main>\n<footer>\n  <p>סוף הדף</p>\n</footer>',
        trace: [
          ['<header> ... </header>', 'החלק העליון: כותרת האתר.'],
          ['<main> ... </main>', 'התוכן העיקרי של הדף.'],
          ['<footer> ... </footer>', 'החלק התחתון: סיום, פרטים ויצירת קשר.'],
        ],
        tip: 'אלה תגיות שמתארות משמעות, לא מראה. את המראה קובעים עם `CSS`.',
      },
      {
        title: 'תפריט ניווט',
        text: [
          'כמעט בכל אתר יש תפריט קישורים לדפים השונים. התגית `<nav>` מסמנת קבוצה כזו, ובתוכה כותבים קישורים רגילים עם `<a>`.',
        ],
        example: '<nav>\n  <a href="home.html">בית</a>\n  <a href="about.html">אודות</a>\n  <a href="contact.html">צור קשר</a>\n</nav>',
        trace: [
          ['<nav>', 'מתחילה קבוצת הקישורים של התפריט.'],
          ['<a href="home.html">בית</a>', 'קישור אחד, עם `href` והטקסט שיוצג.'],
          ['</nav>', 'התפריט נסגר אחרי כל הקישורים.'],
        ],
      },
      {
        title: 'קבוצות עם `div` ו-`id`',
        text: [
          'לפעמים צריך לקבץ כמה אלמנטים ולתת להם עיצוב משותף, ואין תגית מתאימה. אז משתמשים ב-`<div>`, קופסה בלי משמעות מיוחדת.',
          'כדי לעצב קופסה מסוימת נותנים לה `id` ובעיצוב כותבים סולמית: `#top`.',
        ],
        example: '<style>\n  #top { background-color: lightgray; padding: 10px; }\n</style>\n<div id="top">\n  <h2>החלק העליון</h2>\n  <p>טקסט בתוך הקופסה</p>\n</div>',
        trace: [
          ['#top { ... }', 'הסולמית אומרת שמדובר ב-`id`, ולכן הכלל חל על אלמנט אחד בלבד.'],
          ['<div id="top">', 'הקופסה מקבלת את השם `top`.'],
          ['  <h2> ... <p> ...', 'שני אלמנטים בתוך הקופסה, שמקבלים את העיצוב שלה ביחד.'],
        ],
      },
      {
        title: 'קופסאות בשורה: `display: flex`',
        text: [
          'כברירת מחדל, קופסאות מסודרות זו מתחת לזו. כדי לסדר אותן בשורה, כותבים `display: flex` על האלמנט שעוטף אותן.',
          'התכונה `gap` קובעת רווח בין הקופסאות. שימו לב: ההוראה נכתבת על העוטף, לא על הקופסאות עצמן.',
        ],
        example: '<style>\n  .row { display: flex; gap: 10px; }\n  .box { background-color: lightblue; padding: 15px; }\n</style>\n<div class="row">\n  <div class="box">א</div>\n  <div class="box">ב</div>\n  <div class="box">ג</div>\n</div>',
        trace: [
          ['.row { display: flex; gap: 10px; }', 'העוטף מסדר את הילדים בשורה, עם רווח של עשרה פיקסלים.'],
          ['<div class="row">', 'האלמנט העוטף.'],
          ['  <div class="box">א</div> ...', 'שלוש קופסאות, שעומדות עכשיו זו ליד זו.'],
        ],
      },
      {
        title: 'מרכוז',
        text: [
          'אפשר למרכז את הקופסאות בשורה בעזרת `justify-content: center`, שגם היא נכתבת על העוטף. היא מזיזה את כל הילדים למרכז.',
          'אותה תכונה יודעת גם לפזר את הקופסאות לאורך השורה, אבל בינתיים נסתפק במרכוז.',
        ],
        example: '<style>\n  .row { display: flex; justify-content: center; gap: 10px; }\n  .box { background-color: orange; padding: 15px; }\n</style>\n<div class="row">\n  <div class="box">א</div>\n  <div class="box">ב</div>\n</div>',
        trace: [
          ['display: flex;', 'מסדר בשורה.'],
          ['justify-content: center;', 'הקבוצה כולה זזה לאמצע.'],
          ['gap: 10px;', 'רווח קטן בין הקופסאות.'],
        ],
      },
      {
        title: 'טעויות נפוצות',
        text: [
          'הטעות הכי נפוצה היא לכתוב `display: flex` על הקופסאות עצמן ולא על העוטף. אז כלום לא קורה בשורה. תמיד שאלו: מי העוטף?',
          'טעות נוספת היא לתת את אותו `id` לכמה אלמנטים. `id` צריך להיות ייחודי, ובשביל קבוצה משתמשים ב-`class`.',
          'ועוד טעות: לשכוח לסגור `<div>`. אז הכול נכנס בתוך הקופסה הפתוחה והדף נראה מוזר.',
        ],
        example: '<style>\n  .box { display: flex; }\n</style>\n<div class="row">\n  <div class="box">א</div>\n  <div class="box">ב</div>\n</div>',
        trace: [
          ['.box { display: flex; }', 'ההוראה נכתבה על הילדים, ולכן הם עדיין זה מתחת לזה.'],
          ['<div class="row">', 'העוטף הוא `row`, והוא לא קיבל את ההוראה.'],
        ],
        warn: 'כשמשהו לא מסתדר בשורה, בדקו על איזה אלמנט כתבתם את `display: flex`.',
      },
    ],
    tasks: [
      {
        desc: 'בנו שלד של דף: `<header>` עם כותרת ראשית "האתר שלי", `<main>` עם פסקה כלשהי, ו-`<footer>` עם פסקה "סוף".',
        start: '<!-- כתבו כאן את שלושת החלקים -->\n',
        rules: [
          { sel: 'header > h1', text: 'האתר שלי', what: 'ב-header יש כותרת ראשית האתר שלי', say: 'כתבו `<h1>האתר שלי</h1>` בתוך `<header>`.' },
          { sel: 'main > p', min: 1, what: 'ב-main יש פסקה', say: 'כתבו פסקה בתוך `<main>`.' },
          { sel: 'footer > p', text: 'סוף', what: 'ב-footer יש פסקה עם הטקסט סוף', say: 'כתבו `<p>סוף</p>` בתוך `<footer>`.' },
        ],
        hint: '<header>\n  <h1>האתר שלי</h1>\n</header>\n<main>\n  <p>ברוכים הבאים</p>\n</main>\n<footer>\n  <p>סוף</p>\n</footer>',
        nudge: 'שלוש תגיות גדולות, אחת אחרי השנייה, ובתוך כל אחת אלמנט קטן יותר.',
      },
      {
        desc: 'כתבו תפריט (`<nav>`) עם שלושה קישורים: "בית", "אודות" ו-"צור קשר". הכתובות יכולות להיות כל דבר.',
        start: '<nav>\n  \n</nav>\n',
        rules: [
          { sel: 'nav a', count: 3, what: 'יש שלושה קישורים בתפריט', say: 'צריכים להיות שלושה קישורים בתוך `<nav>`.' },
          { sel: 'nav a', attr: ['href'], min: 3, what: 'לכל קישור יש href', say: 'לכל קישור צריכה להיות תכונה `href`.' },
          { sel: 'a', text: 'בית', what: 'יש קישור בית', say: 'הוסיפו קישור עם הטקסט "בית".' },
          { sel: 'a', text: 'אודות', what: 'יש קישור אודות', say: 'הוסיפו קישור עם הטקסט "אודות".' },
          { sel: 'a', text: 'צור קשר', what: 'יש קישור צור קשר', say: 'הוסיפו קישור עם הטקסט "צור קשר".' },
        ],
        hint: '<nav>\n  <a href="home.html">בית</a>\n  <a href="about.html">אודות</a>\n  <a href="contact.html">צור קשר</a>\n</nav>',
        nudge: 'כל קישור הוא `<a>` עם `href`. כתבו אותו שלוש פעמים.',
      },
      {
        desc: 'כתבו קופסה (`<div>`) עם `id` בשם `top`, ועם הטקסט "עליון", וצבעו אותה באפור בהיר (`lightgray`).',
        start: '<style>\n  \n</style>\n',
        rules: [
          { sel: 'div#top', text: 'עליון', what: 'יש קופסה עם id בשם top והטקסט עליון', say: 'כתבו `<div id="top">עליון</div>`.' },
          { css: ['#top', 'background-color', 'lightgray'], what: 'הקופסה top צבועה באפור בהיר', say: 'כתבו כלל עם הסלקטור `#top` וההוראה `background-color: lightgray;`.' },
        ],
        hint: '<style>\n  #top { background-color: lightgray; }\n</style>\n<div id="top">עליון</div>',
        nudge: 'שני חלקים: הקופסה עם ה-`id`, והכלל שמעצב אותה. איך נראה סלקטור של `id`?',
      },
      {
        desc: 'סדרו שלוש קופסאות בשורה. העוטף הוא `div` עם `class` בשם `row`, והוא צריך `display: flex`.',
        start: '<style>\n  \n</style>\n<div class="row">\n  <div>א</div>\n  <div>ב</div>\n  <div>ג</div>\n</div>\n',
        rules: [
          { sel: '.row > div', count: 3, what: 'יש שלוש קופסאות בתוך row', say: 'צריכות להיות שלוש קופסאות בתוך `row`.' },
          { css: ['.row', 'display', 'flex'], what: 'ל-row יש display flex', say: 'כתבו `display: flex;` בכלל של `.row`.' },
        ],
        hint: '<style>\n  .row { display: flex; }\n</style>\n<div class="row">\n  <div>א</div>\n  <div>ב</div>\n  <div>ג</div>\n</div>',
        nudge: 'הכלל צריך לחול על העוטף ולא על הקופסאות. איזה סלקטור מתאים?',
      },
      {
        desc: 'לשורה (`.row`) הוסיפו `display: flex`, רווח `gap` של `10px` ו-`justify-content` בערך `center`.',
        start: '<style>\n  \n</style>\n<div class="row">\n  <div>א</div>\n  <div>ב</div>\n</div>\n',
        rules: [
          { css: ['.row', 'display', 'flex'], what: 'ל-row יש display flex', say: 'הוסיפו `display: flex;`.' },
          { css: ['.row', 'gap', '10px'], what: 'הרווח בין הקופסאות הוא 10px', say: 'הוסיפו `gap: 10px;`.' },
          { css: ['.row', 'justify-content', 'center'], what: 'הקופסאות ממורכזות', say: 'הוסיפו `justify-content: center;`.' },
        ],
        hint: '<style>\n  .row {\n    display: flex;\n    gap: 10px;\n    justify-content: center;\n  }\n</style>\n<div class="row">\n  <div>א</div>\n  <div>ב</div>\n</div>',
        nudge: 'שלוש הוראות בכלל אחד של העוטף. אחת מסדרת בשורה, אחת מרווחת ואחת ממרכזת.',
      },
      {
        desc: 'הקופסאות לא עומדות בשורה. מצאו מדוע ותקנו, כך ש-`.row` יהיה `display: flex`.',
        start: '<style>\n  .box { display: flex; }\n</style>\n<div class="row">\n  <div class="box">א</div>\n  <div class="box">ב</div>\n</div>\n',
        rules: [
          { css: ['.row', 'display', 'flex'], what: 'ל-row יש display flex', say: 'ההוראה `display: flex;` צריכה לחול על `.row`, העוטף.' },
          { sel: '.row > .box', count: 2, what: 'עדיין יש שתי קופסאות בתוך row', say: 'השאירו את שתי הקופסאות בתוך `row`.' },
        ],
        hint: '<style>\n  .row { display: flex; }\n</style>\n<div class="row">\n  <div class="box">א</div>\n  <div class="box">ב</div>\n</div>',
        nudge: 'על איזה אלמנט נכתבה ההוראה, ועל איזה אלמנט היא צריכה להיכתב?',
      },
    ],
    quiz: [
      {
        q: 'איזו תגית מיועדת לקבוצת קישורים של תפריט?',
        options: ['`<nav>`', '`<main>`', '`<footer>`', '`<ul>`'],
        answer: 0,
        why: 'התגית `<nav>` מסמנת תפריט ניווט, ובתוכה כותבים קישורים עם `<a>`.',
      },
      {
        q: 'על איזה אלמנט כותבים `display: flex` כדי לסדר ילדים בשורה?',
        options: ['על כל אחד מהילדים', 'על האלמנט שעוטף אותם', 'על `body` בלבד', 'על `<head>`'],
        answer: 1,
        why: 'ההוראה נכתבת על העוטף, והיא מסדרת את כל הילדים שבתוכו בשורה.',
      },
      {
        q: 'כמה אלמנטים בדף יכולים לקבל אותו `id`?',
        options: ['שניים', 'כמה שרוצים', 'שלושה לכל היותר', 'אחד בלבד'],
        answer: 3,
        why: 'ה-`id` ייחודי ומתאים לאלמנט אחד בלבד. לקבוצה של אלמנטים משתמשים ב-`class`.',
      },
    ],
  },
  {
    title: 'אתר 6: פרויקט, הדף האישי שלי',
    html: true,
    v2: true,
    pages: [
      {
        title: 'מתכננים את הדף',
        text: [
          'לפני שבונים בית מציירים תוכנית, וגם לפני שכותבים דף כדאי לשרטט אותו בקצרה על נייר: איזה חלקים יש, ומה בכל חלק.',
          'הדף שלנו יהיה דף אישי עם ארבעה דברים: כותרת עליונה, קטע "עליי", קטע "התחביבים שלי", ועיצוב. כל אחד מהם הוא צעד אחד בפרויקט.',
        ],
        tip: 'בכל משימה בשיעור הזה אתם מוסיפים לדף שכבר בניתם. הקוד של הצעד הקודם כבר כתוב בשבילכם.',
      },
      {
        title: 'כותרת עליונה',
        text: [
          'נתחיל מהחלק העליון, `<header>`, עם כותרת ראשית ומתחתיה פסקה קצרה שמברכת את המבקרים.',
        ],
        example: '<header>\n  <h1>הדף האישי שלי</h1>\n  <p>ברוכים הבאים</p>\n</header>',
        trace: [
          ['<header>', 'החלק העליון נפתח.'],
          ['<h1>הדף האישי שלי</h1>', 'שם הדף.'],
          ['<p>ברוכים הבאים</p>', 'משפט פתיחה.'],
        ],
      },
      {
        title: 'קטע אודות',
        text: [
          'התוכן העיקרי נכנס לתוך `<main>`. כל חלק בו אפשר לסמן ב-`<section>`: תגית שמקבצת חלק בעל משמעות, עם כותרת קטנה משלו.',
        ],
        example: '<main>\n  <section>\n    <h2>עליי</h2>\n    <p>אני לומדת לבנות אתרים.</p>\n  </section>\n</main>',
        trace: [
          ['<main>', 'התוכן העיקרי נפתח.'],
          ['<section>', 'חלק אחד בתוכן, ובתוכו כותרת ופסקה.'],
          ['<h2>עליי</h2>', 'כותרת משנית לקטע.'],
        ],
      },
      {
        title: 'רשימת תחביבים',
        text: [
          'בקטע השני נכתוב את התחביבים ברשימה. הוא ייכנס לאותו `<main>`, אחרי הקטע הראשון.',
        ],
        example: '<section>\n  <h2>התחביבים שלי</h2>\n  <ul>\n    <li>קריאה</li>\n    <li>ריצה</li>\n    <li>בישול</li>\n  </ul>\n</section>',
        trace: [
          ['<section>', 'קטע חדש.'],
          ['<h2>התחביבים שלי</h2>', 'כותרת הקטע.'],
          ['<ul> ... </ul>', 'רשימה של שלושה פריטים.'],
        ],
      },
      {
        title: 'מעצבים',
        text: [
          'עכשיו מגיע הלבוש. נצבע את הכותרת העליונה ברקע כהה עם טקסט לבן, נוסיף לה רווח פנימי וניישר אותה למרכז. אחר כך נעצב את הקטעים עם מסגרת ורווח.',
          'כל הכללים נכתבים בתוך `<style>`, מעל התוכן.',
        ],
        example: '<style>\n  header {\n    background-color: navy;\n    color: white;\n    padding: 20px;\n    text-align: center;\n  }\n</style>\n<header>\n  <h1>הדף האישי שלי</h1>\n</header>',
        trace: [
          ['background-color: navy;', 'רקע כחול כהה.'],
          ['color: white;', 'טקסט לבן, כדי שיהיה קריא על הרקע הכהה.'],
          ['padding: 20px;', 'רווח פנימי.'],
          ['text-align: center;', 'הכותרת באמצע.'],
        ],
      },
      {
        title: 'בודקים ומסיימים',
        text: [
          'לפני שמסיימים, עוברים על רשימת בדיקה קצרה: האם כל תגית נסגרה, האם כל כלל עיצוב מסתיים בנקודה-פסיק, והאם הדף נראה כמו שתכננתם.',
          'בצעד האחרון תקבלו דף שמכיל שתי טעויות, ותצטרכו למצוא אותן ולתקן.',
        ],
        tip: 'כשאתם מחפשים טעות, קראו את הקוד לאט, שורה אחר שורה, כאילו אתם הדפדפן.',
      },
    ],
    tasks: [
      {
        desc: 'בנו חלק עליון: `<header>` עם כותרת ראשית "הדף האישי שלי" ופסקה "ברוכים הבאים".',
        start: '<!-- כתבו כאן את החלק העליון -->\n',
        rules: [
          { sel: 'header > h1', text: 'הדף האישי שלי', what: 'ב-header יש כותרת הדף האישי שלי', say: 'כתבו `<h1>` עם הטקסט הנכון בתוך `<header>`.' },
          { sel: 'header > p', text: 'ברוכים הבאים', what: 'ב-header יש פסקה ברוכים הבאים', say: 'כתבו `<p>ברוכים הבאים</p>` בתוך `<header>`.' },
        ],
        hint: '<header>\n  <h1>הדף האישי שלי</h1>\n  <p>ברוכים הבאים</p>\n</header>\n',
        nudge: 'תגית עוטפת אחת, ובתוכה שני אלמנטים.',
      },
      {
        desc: 'הוסיפו מתחת ל-`<header>` תוכן עיקרי: `<main>` שבתוכו `<section>` עם כותרת משנית "עליי" ופסקה כלשהי.',
        start: '<header>\n  <h1>הדף האישי שלי</h1>\n  <p>ברוכים הבאים</p>\n</header>\n<!-- הוסיפו כאן את main -->\n',
        rules: [
          { sel: 'main > section', count: 1, what: 'ב-main יש קטע אחד', say: 'כתבו `<section>` אחד בתוך `<main>`.' },
          { sel: 'section > h2', text: 'עליי', what: 'בקטע יש כותרת עליי', say: 'כתבו `<h2>עליי</h2>` בתוך הקטע.' },
          { sel: 'section > p', min: 1, what: 'בקטע יש פסקה', say: 'כתבו פסקה בתוך הקטע.' },
        ],
        hint: '<header>\n  <h1>הדף האישי שלי</h1>\n  <p>ברוכים הבאים</p>\n</header>\n<main>\n  <section>\n    <h2>עליי</h2>\n    <p>אני לומדת לבנות אתרים.</p>\n  </section>\n</main>\n',
        nudge: 'הקטע נכנס בתוך `<main>`. מה יש בתוך הקטע?',
      },
      {
        desc: 'הוסיפו בתוך `<main>` קטע שני: `<section>` עם כותרת משנית "התחביבים שלי" ורשימה עם תבליטים של שלושה פריטים.',
        start: '<header>\n  <h1>הדף האישי שלי</h1>\n  <p>ברוכים הבאים</p>\n</header>\n<main>\n  <section>\n    <h2>עליי</h2>\n    <p>אני לומדת לבנות אתרים.</p>\n  </section>\n  <!-- הוסיפו כאן את הקטע השני -->\n</main>\n',
        rules: [
          { sel: 'main > section', count: 2, what: 'ב-main יש שני קטעים', say: 'צריכים להיות שני קטעים בתוך `<main>`.' },
          { sel: 'section > h2', text: 'התחביבים שלי', what: 'יש קטע עם הכותרת התחביבים שלי', say: 'כתבו `<h2>התחביבים שלי</h2>` בקטע החדש.' },
          { sel: 'section > ul > li', count: 3, what: 'ברשימה יש שלושה פריטים', say: 'כתבו שלושה פריטים עם `<li>` בתוך `<ul>`.' },
        ],
        hint: '<header>\n  <h1>הדף האישי שלי</h1>\n  <p>ברוכים הבאים</p>\n</header>\n<main>\n  <section>\n    <h2>עליי</h2>\n    <p>אני לומדת לבנות אתרים.</p>\n  </section>\n  <section>\n    <h2>התחביבים שלי</h2>\n    <ul>\n      <li>קריאה</li>\n      <li>ריצה</li>\n      <li>בישול</li>\n    </ul>\n  </section>\n</main>\n',
        nudge: 'הקטע החדש דומה לקודם, אבל במקום פסקה יש בו רשימה.',
      },
      {
        desc: 'עצבו את `header`: רקע `navy`, טקסט `white`, רווח פנימי `20px` ויישור `center`.',
        start: '<style>\n  \n</style>\n<header>\n  <h1>הדף האישי שלי</h1>\n  <p>ברוכים הבאים</p>\n</header>\n<main>\n  <section>\n    <h2>עליי</h2>\n    <p>אני לומדת לבנות אתרים.</p>\n  </section>\n</main>\n',
        rules: [
          { css: ['header', 'background-color', 'navy'], what: 'הרקע של header כחול כהה', say: 'הוסיפו `background-color: navy;` לכלל של `header`.' },
          { css: ['header', 'color', 'white'], what: 'הטקסט של header לבן', say: 'הוסיפו `color: white;`.' },
          { css: ['header', 'padding', '20px'], what: 'יש רווח פנימי של 20px', say: 'הוסיפו `padding: 20px;`.' },
          { css: ['header', 'text-align', 'center'], what: 'הטקסט ממורכז', say: 'הוסיפו `text-align: center;`.' },
        ],
        hint: '<style>\n  header {\n    background-color: navy;\n    color: white;\n    padding: 20px;\n    text-align: center;\n  }\n</style>\n<header>\n  <h1>הדף האישי שלי</h1>\n  <p>ברוכים הבאים</p>\n</header>\n<main>\n  <section>\n    <h2>עליי</h2>\n    <p>אני לומדת לבנות אתרים.</p>\n  </section>\n</main>\n',
        nudge: 'ארבע הוראות בכלל אחד של `header`. כל אחת מסתיימת בנקודה-פסיק.',
      },
      {
        desc: 'עצבו את הקטעים: לכל `section` מסגרת `1px solid gray` ורווח חיצוני `20px` מתחת (`margin-bottom`). וצבעו את הכותרות `h2` שבתוך הקטעים ב-`navy`.',
        start: '<style>\n  \n</style>\n<main>\n  <section>\n    <h2>עליי</h2>\n    <p>אני לומדת לבנות אתרים.</p>\n  </section>\n  <section>\n    <h2>התחביבים שלי</h2>\n    <ul>\n      <li>קריאה</li>\n    </ul>\n  </section>\n</main>\n',
        rules: [
          { css: ['section', 'border', '1px solid gray'], what: 'לכל קטע יש מסגרת של 1px solid gray', say: 'כתבו `border: 1px solid gray;` בדיוק כך.' },
          { css: ['section', 'margin-bottom', '20px'], what: 'יש רווח חיצוני של 20px מתחת לקטעים', say: 'הוסיפו `margin-bottom: 20px;` לכלל של `section`.' },
          { css: ['section h2', 'color', 'navy'], what: 'הכותרות בתוך הקטעים כחולות כהות', say: 'כתבו כלל עם הסלקטור `section h2` וההוראה `color: navy;`.' },
        ],
        hint: '<style>\n  section {\n    border: 1px solid gray;\n    margin-bottom: 20px;\n  }\n  section h2 { color: navy; }\n</style>\n<main>\n  <section>\n    <h2>עליי</h2>\n    <p>אני לומדת לבנות אתרים.</p>\n  </section>\n  <section>\n    <h2>התחביבים שלי</h2>\n    <ul>\n      <li>קריאה</li>\n    </ul>\n  </section>\n</main>\n',
        nudge: 'כלל אחד לקטעים ועוד כלל נפרד לכותרות שבתוכם. איך כותבים סלקטור של אלמנט בתוך אלמנט?',
      },
      {
        desc: 'בדף יש שתי טעויות. מצאו ותקנו אותן, כך שיהיו שלושה פריטים ברשימה, והכותרת העליונה תהיה בצבע `white` וברקע `navy`.',
        start: '<style>\n  header { background-color: navy; color white; }\n</style>\n<header>\n  <h1>הדף האישי שלי</h1>\n</header>\n<main>\n  <section>\n    <h2>התחביבים שלי</h2>\n    <ul>\n      <li>קריאה</li>\n      <li>ריצה\n      <li>בישול</li>\n    </ul>\n  </section>\n</main>\n',
        rules: [
          { sel: 'ul > li', count: 3, what: 'ברשימה יש שלושה פריטים', say: 'צריכים להיות שלושה פריטים, וכל אחד סגור.' },
          { css: ['header', 'background-color', 'navy'], what: 'הרקע של header כחול כהה', say: 'השאירו את הרקע `navy`.' },
          { css: ['header', 'color', 'white'], what: 'הטקסט של header לבן', say: 'בדקו את ההוראה של `color`: חסרים בה נקודותיים.' },
        ],
        hint: '<style>\n  header { background-color: navy; color: white; }\n</style>\n<header>\n  <h1>הדף האישי שלי</h1>\n</header>\n<main>\n  <section>\n    <h2>התחביבים שלי</h2>\n    <ul>\n      <li>קריאה</li>\n      <li>ריצה</li>\n      <li>בישול</li>\n    </ul>\n  </section>\n</main>\n',
        nudge: 'טעות אחת בקוד של ה-`HTML` וטעות אחת בקוד של ה-`CSS`. עברו על כל שורה.',
      },
    ],
    quiz: [
      {
        q: 'למה כדאי לשרטט את הדף לפני שכותבים קוד?',
        options: ['כדי שהדף ייטען מהר יותר', 'כדי לדעת איזה חלקים צריך ומה בכל חלק', 'כי אי אפשר לכתוב בלי שרטוט', 'כדי שהצבעים יהיו כהים'],
        answer: 1,
        why: 'שרטוט קצר עוזר לראות מראש את החלקים של הדף, וכך קל יותר לבחור תגיות ולבנות צעד אחר צעד.',
      },
      {
        q: 'איזו תגית מקבצת חלק בעל משמעות בתוך `<main>`, כמו קטע "עליי"?',
        options: ['`<br>`', '`<section>`', '`<img>`', '`<a>`'],
        answer: 1,
        why: 'התגית `<section>` מקבצת חלק בעל משמעות, בדרך כלל עם כותרת משלו.',
      },
      {
        q: 'היכן כותבים את כללי העיצוב של הדף?',
        options: ['בתוך `<p>`', 'בתוך `<ul>`', 'בתוך `<br>`', 'בתוך `<style>`'],
        answer: 3,
        why: 'כללי העיצוב נכתבים בתוך התגית `<style>`, בדרך כלל בראש הדף.',
      },
    ],
  }
);

// every task of a web page lesson is checked by reading the page
course.forEach(function (c) { if (c.html) (c.tasks || []).forEach(function (t) { t.html = true; }); });
