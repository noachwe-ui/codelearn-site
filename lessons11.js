// lessons11.js - web pages, part 3: forms (אתר 7) and pages that fit every screen (אתר 8).
// A rule { re: "..." } checks the raw code with a regular expression (used for @media).
course.push(
  {
    title: 'אתר 7: טפסים',
    html: true,
    v2: true,
    pages: [
      {
        title: 'מהו טופס?',
        text: [
          'טופס הוא החלק בדף שבו הגולש כותב או בוחר משהו: שם, אימייל, בחירה מרשימה. כל טופס נכתב בתוך התגית `<form>`.',
          'בתוך הטופס שמים שדות. הדף הזה רק מציג את הטופס. אין כאן שליחה אמיתית לשום מקום, ולכן אפשר לתרגל בלי סכנה.',
        ],
        example: '<form>\n  <input type="text">\n</form>',
        trace: [
          ['<form>', 'מתחיל הטופס. כל השדות יהיו בתוכו.'],
          ['  <input type="text">', 'שדה שבו אפשר להקליד טקסט. לתגית `input` אין תגית סוגרת.'],
          ['</form>', 'כאן נגמר הטופס.'],
        ],
        tip: 'נסו להקליד משהו בשדה בתצוגה המקדימה. הוא עובד, אבל לא נשלח לשום מקום.',
      },
      {
        title: 'שדה עם תווית',
        text: [
          'שדה בלי הסבר לא עוזר: הגולש לא יודע מה לכתוב בו. לכן מוסיפים תווית עם התגית `<label>`.',
          'כדי לחבר את התווית לשדה, נותנים לשדה `id`, ולתווית את התכונה `for` עם אותו ערך. אז לחיצה על התווית מכניסה את הסמן לשדה.',
        ],
        example: '<form>\n  <label for="name">שם</label>\n  <input type="text" id="name">\n</form>',
        trace: [
          ['<label for="name">שם</label>', 'התווית. הערך של `for` הוא `name`.'],
          ['<input type="text" id="name">', 'השדה. ה-`id` הוא `name`, זהה לערך של `for`, ולכן הם מחוברים.'],
        ],
        tip: 'לחצו בתצוגה המקדימה על המילה "שם". הסמן עובר לשדה.',
      },
      {
        title: 'סוגי שדות',
        text: [
          'התכונה `type` קובעת איזה שדה מופיע. `text` לטקסט רגיל, `email` לכתובת אימייל, `number` למספר ו-`password` לסיסמה, שבה האותיות מוסתרות.',
          'התכונה `placeholder` מציגה דוגמה אפורה בתוך השדה, שנעלמת כשמתחילים להקליד.',
        ],
        example: '<form>\n  <input type="email" placeholder="name@mail.com">\n  <input type="number">\n  <input type="password">\n</form>',
        trace: [
          ['<input type="email" placeholder="name@mail.com">', 'שדה לאימייל, עם דוגמה אפורה בפנים.'],
          ['<input type="number">', 'שדה שמקבל רק מספרים.'],
          ['<input type="password">', 'שדה שמסתיר את מה שמקלידים.'],
        ],
        warn: 'לעולם אל תכתבו סיסמה אמיתית בדוגמאות ובתרגילים, וגם לא בבקשה לכלי `AI`.',
      },
      {
        title: 'כפתור ותיבת סימון',
        text: [
          'כפתור נכתב עם התגית `<button>`, והטקסט שבתוכה הוא מה שמופיע עליו.',
          'תיבת סימון היא שדה מסוג `checkbox`. היא מתאימה לשאלות של כן או לא, כמו \"אני מאשר את התנאים\".',
        ],
        example: '<form>\n  <input type="checkbox" id="ok">\n  <label for="ok">אני מאשר</label>\n  <button>שליחה</button>\n</form>',
        trace: [
          ['<input type="checkbox" id="ok">', 'תיבה שאפשר לסמן.'],
          ['<label for="ok">אני מאשר</label>', 'התווית של התיבה, מחוברת עם `for` ו-`id`.'],
          ['<button>שליחה</button>', 'כפתור עם הטקסט "שליחה".'],
        ],
      },
      {
        title: 'רשימה נפתחת ותיבה גדולה',
        text: [
          'רשימה נפתחת נכתבת עם `<select>`, ובתוכה כל אפשרות נכתבת עם `<option>`. הגולש בוחר אחת מהן.',
          'לטקסט ארוך, כמו הודעה, יש את `<textarea>`: תיבה גדולה של כמה שורות. בניגוד ל-`input`, יש לה תגית סוגרת.',
        ],
        example: '<form>\n  <select>\n    <option>קטן</option>\n    <option>גדול</option>\n  </select>\n  <textarea></textarea>\n</form>',
        trace: [
          ['<select> ... </select>', 'הרשימה הנפתחת, שעוטפת את כל האפשרויות.'],
          ['  <option>קטן</option>', 'אפשרות אחת, והטקסט שבתוכה הוא מה שהגולש רואה.'],
          ['<textarea></textarea>', 'תיבה גדולה להקלדה. יש לה תגית פותחת וסוגרת.'],
        ],
      },
      {
        title: 'טעויות נפוצות',
        text: [
          'טעות ראשונה: ה-`for` של התווית לא זהה ל-`id` של השדה, אפילו באות אחת. אז הם לא מחוברים, ולחיצה על התווית לא עושה כלום.',
          'טעות שנייה: לשכוח לסגור `<button>`, `<select>` או `<textarea>`. ל-`input` לא צריך תגית סוגרת, אבל לכל השאר כן.',
          'טעות שלישית: לכתוב `type=\"mail\"` במקום `type=\"email\"`. הדפדפן לא מציג שגיאה, אלא פשוט מציג שדה טקסט רגיל.',
        ],
        example: '<form>\n  <label for="mail">אימייל</label>\n  <input type="email" id="email">\n</form>',
        trace: [
          ['<label for="mail">', 'הערך `mail` לא זהה ל-`email`.'],
          ['<input type="email" id="email">', 'ה-`id` הוא `email`, ולכן התווית לא מחוברת אליו.'],
        ],
        tip: 'כשתווית לא עובדת, השוו את `for` ואת `id` אות אחרי אות.',
      },
    ],
    tasks: [
      {
        desc: 'כתבו טופס (`<form>`) עם שדה טקסט אחד, מסוג `text`.',
        start: '',
        rules: [
          { sel: 'form', count: 1, what: 'יש טופס אחד', say: 'עטפו הכול בתגית `<form>` ובתגית סוגרת.' },
          { sel: 'form input', attr: ['type', 'text'], what: 'בתוך הטופס יש שדה מסוג text', say: 'כתבו בתוך הטופס `<input type=\"text\">`.' },
        ],
        hint: '<form>\n  <input type="text">\n</form>',
        nudge: 'קודם הטופס, ובתוכו השדה. איזו תכונה קובעת את סוג השדה?',
      },
      {
        desc: 'כתבו תווית (`<label>`) עם הטקסט \"שם\", שמחוברת בעזרת `for` לשדה טקסט עם `id` בשם `name`.',
        start: '<form>\n  \n</form>\n',
        rules: [
          { sel: 'label', text: 'שם', what: 'יש תווית עם הטקסט \"שם\"', say: 'כתבו `<label>שם</label>`.' },
          { sel: 'label', attr: ['for', 'name'], what: 'ה-for של התווית הוא name', say: 'הוסיפו לתווית `for=\"name\"`.' },
          { sel: 'input', attr: ['id', 'name'], what: 'ה-id של השדה הוא name', say: 'הוסיפו לשדה `id=\"name\"`.' },
        ],
        hint: '<form>\n  <label for="name">שם</label>\n  <input type="text" id="name">\n</form>\n',
        nudge: 'שני הערכים צריכים להיות זהים. איפה כותבים `for`, ואיפה `id`?',
      },
      {
        desc: 'כתבו שדה מסוג `email`, עם `placeholder` בערך `name@mail.com`.',
        start: '<form>\n  \n</form>\n',
        rules: [
          { sel: 'input', attr: ['type', 'email'], what: 'השדה הוא מסוג email', say: 'כתבו `type=\"email\"`.' },
          { sel: 'input', attr: ['placeholder', 'name@mail.com'], what: 'יש placeholder עם הדוגמה', say: 'הוסיפו `placeholder=\"name@mail.com\"`.' },
        ],
        hint: '<form>\n  <input type="email" placeholder="name@mail.com">\n</form>\n',
        nudge: 'שתי תכונות על אותו שדה: אחת קובעת את הסוג, והשנייה מציגה דוגמה אפורה.',
      },
      {
        desc: 'כתבו תיבת סימון (`checkbox`) וכפתור (`<button>`) עם הטקסט \"שליחה\".',
        start: '<form>\n  \n</form>\n',
        rules: [
          { sel: 'input', attr: ['type', 'checkbox'], what: 'יש תיבת סימון', say: 'כתבו `<input type=\"checkbox\">`.' },
          { sel: 'button', text: 'שליחה', what: 'יש כפתור עם הטקסט \"שליחה\"', say: 'כתבו `<button>שליחה</button>`.' },
        ],
        hint: '<form>\n  <input type="checkbox">\n  <button>שליחה</button>\n</form>\n',
        nudge: 'תיבת הסימון היא `input`, והכפתור הוא תגית נפרדת עם תגית סוגרת.',
      },
      {
        desc: 'כתבו רשימה נפתחת (`<select>`) עם שלוש אפשרויות (`<option>`): \"קטן\", \"בינוני\" ו\"גדול\".',
        start: '<form>\n  \n</form>\n',
        rules: [
          { sel: 'select', count: 1, what: 'יש רשימה נפתחת אחת', say: 'כתבו `<select>` ותגית סוגרת.' },
          { sel: 'select > option', count: 3, what: 'יש בה שלוש אפשרויות', say: 'כתבו שלוש תגיות `<option>` בתוך ה-`select`.' },
          { sel: 'option', text: 'בינוני', what: 'אחת האפשרויות היא \"בינוני\"', say: 'כתבו `<option>בינוני</option>`.' },
        ],
        hint: '<form>\n  <select>\n    <option>קטן</option>\n    <option>בינוני</option>\n    <option>גדול</option>\n  </select>\n</form>\n',
        nudge: 'האפשרויות נכתבות בתוך ה-`select`, כל אחת בתגית `option` משלה.',
      },
      {
        desc: 'כתבו תיבה גדולה להודעה (`<textarea>`) ומתחתיה כפתור עם הטקסט \"שליחה\".',
        start: '<form>\n  \n</form>\n',
        rules: [
          { sel: 'textarea', count: 1, what: 'יש תיבה גדולה אחת', say: 'כתבו `<textarea></textarea>`, עם תגית סוגרת.' },
          { sel: 'button', text: 'שליחה', what: 'יש כפתור \"שליחה\"', say: 'כתבו `<button>שליחה</button>`.' },
        ],
        hint: '<form>\n  <textarea></textarea>\n  <button>שליחה</button>\n</form>\n',
        nudge: 'לתיבה הגדולה יש תגית פותחת וסוגרת, בניגוד לשדה `input`.',
      },
      {
        desc: 'בטופס יש שתי טעויות. מצאו ותקנו אותן, כך שהתווית תהיה מחוברת לשדה `email` והכפתור יהיה סגור.',
        start: '<form>\n  <label for="mail">אימייל</label>\n  <input type="email" id="email">\n  <button>שליחה\n</form>\n',
        rules: [
          { sel: 'label', attr: ['for', 'email'], what: 'ה-for של התווית הוא email', say: 'ה-`for` של התווית צריך להיות זהה ל-`id` של השדה.' },
          { sel: 'input', attr: ['id', 'email'], what: 'ה-id של השדה הוא email', say: 'השאירו את ה-`id` של השדה כמו שהוא.' },
          { sel: 'button', text: 'שליחה', count: 1, what: 'הכפתור סגור ויש עליו \"שליחה\"', say: 'הכפתור צריך תגית סוגרת.' },
        ],
        hint: '<form>\n  <label for="email">אימייל</label>\n  <input type="email" id="email">\n  <button>שליחה</button>\n</form>\n',
        nudge: 'טעות אחת בחיבור בין התווית לשדה, וטעות אחת בתגית שלא נסגרה.',
      },
    ],
    quiz: [
      {
        q: 'איך מחברים תווית לשדה?',
        options: ['נותנים לשדה `id`, ולתווית `for` עם אותו ערך', 'כותבים את התווית בתוך `<br>`', 'נותנים לשניהם `class` שונה', 'התווית מתחברת לבד'],
        answer: 0,
        why: 'הערך של `for` בתווית חייב להיות זהה ל-`id` של השדה. כך הדפדפן יודע שהם שייכים זה לזה.',
      },
      {
        q: 'איזה `type` מסתיר את מה שהגולש מקליד?',
        options: ['`text`', '`email`', '`password`', '`number`'],
        answer: 2,
        why: 'בשדה מסוג `password` האותיות מוסתרות. אבל גם אז אסור לכתוב בו סיסמה אמיתית במקום לא בטוח.',
      },
      {
        q: 'איזו תגית יוצרת רשימה נפתחת?',
        options: ['`<option>`', '`<select>`', '`<textarea>`', '`<label>`'],
        answer: 1,
        why: 'התגית `<select>` יוצרת את הרשימה הנפתחת, והאפשרויות בתוכה נכתבות עם `<option>`.',
      },
    ],
  },
  {
    title: 'אתר 8: דף שמתאים לכל מסך',
    html: true,
    v2: true,
    pages: [
      {
        title: 'מסכים בכל הגדלים',
        text: [
          'אנשים גולשים מטלפון, מטאבלט ומהמחשב. מסך של טלפון צר בהרבה ממסך של מחשב, ודף שנראה מצוין במחשב יכול להיות חתוך או מכווץ בטלפון.',
          'דף שמתאים את עצמו לגודל המסך נקרא דף רספונסיבי. בחלק הזה נלמד שלוש דרכים לעשות את זה: רוחב גמיש, קופסאות שיורדות שורה, וכללים שמופעלים רק במסך צר.',
        ],
        tip: 'לפני שמתחילים, חשבו: מה קורה לדף שלכם בטלפון? אפשר לבדוק את זה בטלפון שלכם בעזרת האפליקציה הזאת.',
      },
      {
        title: 'רוחב באחוזים ו-`max-width`',
        text: [
          'רוחב בפיקסלים, כמו `800px`, לא משתנה גם אם המסך צר יותר, ולכן הקופסה יוצאת מהמסך. רוחב באחוזים, כמו `100%`, תמיד לוקח את כל הרוחב שיש.',
          'כדי שהקופסה לא תהיה רחבה מדי במסך גדול, מוסיפים `max-width`: הגבלה של רוחב מרבי. הקופסה תהיה רחבה כמו המסך, אבל לא יותר מהמספר שקבעתם.',
        ],
        example: '<style>\n  .box { width: 100%; max-width: 400px; background-color: lightblue; padding: 10px; }\n</style>\n<div class="box">קופסה גמישה</div>',
        trace: [
          ['width: 100%;', 'הקופסה לוקחת את כל הרוחב הפנוי.'],
          ['max-width: 400px;', 'אבל בכל מקרה לא יותר מארבע מאות פיקסלים.'],
          ['<div class="box">', 'הקופסה עצמה. בטלפון היא תהיה צרה, ובמחשב היא תעצור ב-`400px`.'],
        ],
      },
      {
        title: 'קופסאות שיורדות שורה: `flex-wrap`',
        text: [
          'ב-`display: flex` כל הקופסאות עומדות בשורה אחת, גם כשאין להן מקום, והן נדחסות. התכונה `flex-wrap: wrap` מאפשרת להן לרדת לשורה הבאה כשנגמר המקום.',
          'כדי שקופסה לא תתכווץ יותר מדי, נותנים לה `min-width`: רוחב מינימלי.',
        ],
        example: '<style>\n  .row { display: flex; flex-wrap: wrap; gap: 10px; }\n  .box { min-width: 150px; background-color: orange; padding: 10px; }\n</style>\n<div class="row">\n  <div class="box">א</div>\n  <div class="box">ב</div>\n  <div class="box">ג</div>\n</div>',
        trace: [
          ['.row { display: flex; flex-wrap: wrap; ... }', 'הקופסאות בשורה, אבל מותר להן לרדת שורה כשאין מקום.'],
          ['.box { min-width: 150px; ... }', 'קופסה לא תהיה צרה מ-`150px`, ולכן במסך צר היא תרד שורה במקום להתכווץ.'],
          ['<div class="box">א</div> ...', 'שלוש קופסאות. בטלפון הן יעמדו אחת מתחת לשנייה.'],
        ],
        tip: 'ה-`flex-wrap` נכתבת על העוטף, כמו `display: flex`.',
      },
      {
        title: 'כלל רק למסך צר: `@media`',
        text: [
          'לפעמים רוצים עיצוב שונה לטלפון. לשם כך יש שאילתת מדיה, שנכתבת עם `@media`. הכללים שבתוכה פועלים רק כשהתנאי נכון.',
          'התנאי `max-width: 600px` אומר: \"כשהמסך ברוחב שש מאות פיקסלים או פחות\". הכללים נכתבים בתוך סוגריים מסולסלים נוספים, מסביב לתנאי.',
        ],
        example: '<style>\n  body { background-color: white; }\n  @media (max-width: 600px) {\n    body { background-color: lightyellow; }\n  }\n</style>\n<p>הרקע משתנה במסך צר</p>',
        trace: [
          ['body { background-color: white; }', 'כלל רגיל: ברירת המחדל לכל המסכים.'],
          ['@media (max-width: 600px) {', 'מתחיל קטע שפועל רק כשהמסך צר, שש מאות פיקסלים או פחות.'],
          ['  body { background-color: lightyellow; }', 'כלל שמחליף את הרקע, אבל רק במסך צר.'],
          ['}', 'כאן נגמר הקטע של המסך הצר.'],
        ],
        warn: 'שימו לב לסוגריים המסולסלים: יש שני זוגות, אחד של ה-`@media` ואחד של הכלל שבתוכו.',
      },
      {
        title: 'ה-`viewport`: להגיד לטלפון להשתמש ברוחב האמיתי',
        text: [
          'טלפונים מתחילים בכך שהם מציגים את הדף כאילו המסך שלהם רחב מאוד, ואז מכווצים אותו. כדי שהם ישתמשו ברוחב האמיתי, כותבים תגית `<meta>` מיוחדת בראש הדף.',
          'התגית נראית ארוכה, אבל תמיד כותבים אותה אותו דבר, ואין צורך להבין כל מילה בה.',
        ],
        example: '<meta name="viewport" content="width=device-width, initial-scale=1">\n<p>דף שמתאים לטלפון</p>',
        trace: [
          ['<meta name="viewport" ...>', 'התגית שמדברת עם הטלפון. לשם שלה, `viewport`, יש משמעות קבועה.'],
          ['content="width=device-width, initial-scale=1"', 'מבקש רוחב שווה לרוחב המסך האמיתי, בלי הגדלה.'],
        ],
        tip: 'האפליקציה כבר מוסיפה את התגית לתצוגה המקדימה. באתר אמיתי, צריך לכתוב אותה בעצמכם.',
      },
      {
        title: 'טעויות נפוצות',
        text: [
          'טעות ראשונה: רוחב קבוע בפיקסלים, כמו `width: 800px`, על קופסה ראשית. בטלפון הדף יוצא מהמסך וצריך לגלול הצידה.',
          'טעות שנייה: לשכוח את הסוגריים המסולסלים הסוגרים של ה-`@media`. אז כל מה שאחריה נתפס כחלק ממנה.',
          'טעות שלישית: לבדוק את הדף רק במחשב. תמיד נסו גם מסך צר.',
        ],
        example: '<style>\n  .box { width: 800px; background-color: pink; }\n</style>\n<div class="box">קופסה קשיחה</div>',
        trace: [
          ['.box { width: 800px; ... }', 'רוחב קבוע. בטלפון הוא רחב מדי.'],
          ['<div class="box">', 'הקופסה תצא מהמסך. התיקון: `width: 100%` ועוד `max-width: 800px`.'],
        ],
      },
    ],
    tasks: [
      {
        desc: 'עצבו את `.box`: רוחב `100%` ורוחב מרבי (`max-width`) של `400px`.',
        start: '<style>\n  \n</style>\n<div class="box">קופסה</div>\n',
        rules: [
          { css: ['.box', 'width', '100%'], what: 'הרוחב הוא 100%', say: 'כתבו `width: 100%;` בכלל של `.box`.' },
          { css: ['.box', 'max-width', '400px'], what: 'הרוחב המרבי הוא 400px', say: 'כתבו `max-width: 400px;` בכלל של `.box`.' },
        ],
        hint: '<style>\n  .box {\n    width: 100%;\n    max-width: 400px;\n  }\n</style>\n<div class="box">קופסה</div>\n',
        nudge: 'שתי הוראות על `.box`: אחת לרוחב גמיש, והשנייה להגבלה במסך גדול.',
      },
      {
        desc: 'סדרו את `.row` כך שהקופסאות יהיו בשורה ויוכלו לרדת שורה כשאין מקום: `display: flex` ו-`flex-wrap: wrap`.',
        start: '<style>\n  \n</style>\n<div class="row">\n  <div class="box">א</div>\n  <div class="box">ב</div>\n</div>\n',
        rules: [
          { css: ['.row', 'display', 'flex'], what: 'העוטף מסדר בשורה', say: 'כתבו `display: flex;` בכלל של `.row`.' },
          { css: ['.row', 'flex-wrap', 'wrap'], what: 'מותר לקופסאות לרדת שורה', say: 'כתבו `flex-wrap: wrap;` בכלל של `.row`.' },
        ],
        hint: '<style>\n  .row {\n    display: flex;\n    flex-wrap: wrap;\n  }\n</style>\n<div class="row">\n  <div class="box">א</div>\n  <div class="box">ב</div>\n</div>\n',
        nudge: 'שתי התכונות נכתבות על העוטף. הראשונה מסדרת בשורה, והשנייה מתירה ירידת שורה.',
      },
      {
        desc: 'תנו ל-`.box` רוחב מינימלי (`min-width`) של `150px` ורקע `orange`.',
        start: '<style>\n  \n</style>\n<div class="box">קופסה</div>\n',
        rules: [
          { css: ['.box', 'min-width', '150px'], what: 'הרוחב המינימלי הוא 150px', say: 'כתבו `min-width: 150px;` בכלל של `.box`.' },
          { css: ['.box', 'background-color', 'orange'], what: 'הרקע כתום', say: 'כתבו `background-color: orange;` בכלל של `.box`.' },
        ],
        hint: '<style>\n  .box {\n    min-width: 150px;\n    background-color: orange;\n  }\n</style>\n<div class="box">קופסה</div>\n',
        nudge: 'איזו תכונה קובעת רוחב שהקופסה לא תהיה קטנה ממנו?',
      },
      {
        desc: 'הוסיפו שאילתת מדיה: במסך ברוחב `600px` ומטה (`max-width: 600px`), הרקע של `body` יהיה `lightyellow`.',
        start: '<style>\n  \n</style>\n<p>הדף שלי</p>\n',
        rules: [
          { re: '@media\\s*\\(\\s*max-width\\s*:\\s*600px\\s*\\)', what: 'יש שאילתת מדיה למסך של 600px ומטה', say: 'התחילו עם `@media (max-width: 600px) {` וסגרו בסוף ב-`}`.' },
          { css: ['body', 'background-color', 'lightyellow'], what: 'הרקע של body הוא lightyellow', say: 'כתבו בתוך השאילתה כלל: `body { background-color: lightyellow; }`.' },
        ],
        hint: '<style>\n  @media (max-width: 600px) {\n    body { background-color: lightyellow; }\n  }\n</style>\n<p>הדף שלי</p>\n',
        nudge: 'הכלל של `body` נכתב בתוך הסוגריים המסולסלים של ה-`@media`. איך נראה התנאי?',
      },
      {
        desc: 'כתבו בראש הדף את התגית `<meta>` של ה-`viewport`, כדי שהטלפון ישתמש ברוחב האמיתי שלו.',
        start: '<p>דף שמתאים לטלפון</p>\n',
        rules: [
          { sel: 'meta', attr: ['name', 'viewport'], what: 'יש meta בשם viewport', say: 'כתבו `<meta name=\"viewport\" ...>`.' },
          { sel: 'meta', attr: ['content', 'width=device-width, initial-scale=1'], what: 'התוכן הוא width=device-width, initial-scale=1', say: 'הוסיפו `content=\"width=device-width, initial-scale=1\"`.' },
        ],
        hint: '<meta name="viewport" content="width=device-width, initial-scale=1">\n<p>דף שמתאים לטלפון</p>\n',
        nudge: 'התגית נכתבת אותו דבר תמיד. חפשו אותה בדף על ה-`viewport`.',
      },
      {
        desc: 'הקופסה רחבה מדי לטלפון. תקנו אותה, כך שהרוחב יהיה `100%` והרוחב המרבי יהיה `800px`.',
        start: '<style>\n  .box { width: 800px; background-color: pink; }\n</style>\n<div class="box">קופסה</div>\n',
        rules: [
          { css: ['.box', 'width', '100%'], what: 'הרוחב הוא 100%', say: 'החליפו את `800px` ב-`100%`.' },
          { css: ['.box', 'max-width', '800px'], what: 'הרוחב המרבי הוא 800px', say: 'הוסיפו `max-width: 800px;`.' },
          { css: ['.box', 'background-color', 'pink'], what: 'הרקע נשאר ורוד', say: 'השאירו את הרקע `pink`.' },
        ],
        hint: '<style>\n  .box { width: 100%; max-width: 800px; background-color: pink; }\n</style>\n<div class="box">קופסה</div>\n',
        nudge: 'הרוחב הקבוע הוא הבעיה. מה שמים במקומו, ואיך מגבילים אותו במסך גדול?',
      },
    ],
    quiz: [
      {
        q: 'למה `width: 800px` על קופסה היא בעיה בטלפון?',
        options: ['כי היא תמיד נראית רע', 'כי הרוחב קבוע, והקופסה יוצאת מהמסך הצר', 'כי אי אפשר לכתוב פיקסלים', 'כי הטלפון מתעלם מרוחב'],
        answer: 1,
        why: 'רוחב קבוע לא משתנה כשהמסך צר יותר. רוחב באחוזים עם `max-width` מתאים את עצמו.',
      },
      {
        q: 'מה עושה `flex-wrap: wrap`?',
        options: ['מרכזת את הקופסאות', 'מאפשרת לקופסאות לרדת לשורה הבאה כשנגמר המקום', 'מסתירה קופסאות', 'משנה את הצבע'],
        answer: 1,
        why: 'בלי `flex-wrap`, כל הקופסאות נשארות בשורה אחת ונדחסות. איתו הן יורדות שורה.',
      },
      {
        q: 'מתי פועלים הכללים שנכתבו בתוך `@media (max-width: 600px)`?',
        options: ['תמיד', 'רק כשהמסך ברוחב שש מאות פיקסלים או פחות', 'רק במחשב', 'רק כשהדף נטען פעם שנייה'],
        answer: 1,
        why: 'התנאי `max-width: 600px` אומר: כשהמסך צר או שווה לשש מאות פיקסלים.',
      },
    ],
  }
);

// every task of a web page lesson is checked by reading the page
course.forEach(function (c) { if (c.html) (c.tasks || []).forEach(function (t) { t.html = true; }); });
