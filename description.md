**מבחן — שבוע 10: יסודות JavaScript**

**סיפור קצר**

בספריית השכונה "דף פתוח" נפתחת משמרת ערב, והקוראת Noa מגיעה עם רשימת מזהי ספרים. עליכם לבנות את לוגיקת הדלפק ב-JavaScript: בדיקות גיל ומלאי, חישובים על המדף, שליפה אסינכרונית מקטלוג מדומה, והפקת דוח סיום משמרת.

**דרישות / משימות**

• חלקו את הפרויקט לקבצים לפי אחריות (למשל: נתונים, לוגיקת ספרים, קטלוג אסינכרוני, ניהול משמרת, ו-index.js כנקודת כניסה בלבד).

• השתמשו ב-const וב-let בהתאם לצורך. אסור להשתמש ב-var.

• בניהול המשמרת השתמשו ב-async/await וב-try/catch.

**נתוני המדף**

• התחילו עם מערך הספרים הבא (בקובץ הנתונים):

export const books \= \[

{ id: "b1", title: "The Hobbit", copies: 3, borrowed: 1, genre: "fantasy", minAge: 0 },

{ id: "b2", title: "Dune", copies: 2, borrowed: 2, genre: "scifi", minAge: 12 },

{ id: "b3", title: "Clean Code", copies: 1, borrowed: 0, genre: "tech", minAge: 0 },

{ id: "b4", title: "It", copies: 2, borrowed: 0, genre: "horror", minAge: 18 },

{ id: "b5", title: "Harry Potter", copies: 4, borrowed: 1, genre: "fantasy", minAge: 0 },

\];

**1\. יסודות ומשתנים**

• הגדירו קבוע לשם הספרייה (LIBRARY\_NAME) ואובייקט משמרת (shift) עם readerName, opened ו-borrowedCount.

• כתבו פונקציה שמחזירה תיאור קריא של ספר (עם template string), כולל מספר העותקים הפנויים:

export function describeBook(book)

**2\. תנאים**

• כתבו פונקציה שבודקת אם מותר להשאיל את הספר לקורא (ספר קיים, גיל תקין ועומד ב-minAge, ויש עותק פנוי):

export function canBorrow(book, readerAge)

**3\. לולאות**

• מחזירה מערך כותרות של ספרים שיש להם לפחות עותק פנוי אחד:

export function availableTitles(books)

• מחזירה את סך כל העותקים הפנויים בספרייה:

export function totalAvailableCopies(books)

**4\. פונקציות**

• מחזירה את הספר לפי id, או null אם לא נמצא:

export function findBookById(books, id)

• מבצעת השאלה אחת: אם מותר להשאיל — מעדכנת את borrowed ומחזירה את הספר; אחרת מחזירה null:

export function borrowOne(books, id, readerAge)

**5\. Callbacks**

• סינון ידני של ספרים בעזרת פונקציית predicate (בלי Array.prototype.filter):

export function filterBooks(books, predicate)

• מחזירה מערך כותרות לפי ז'אנר, תוך שימוש ב-filterBooks:

export function titlesByGenre(books, genre)

**6\. Promises**

• מחזירה Promise שנפתר אחרי ms מילישניות (או נדחה אם ms לא תקין):

export function delay(ms)

• מדמה שליפה אסינכרונית של ספר לפי id אחרי המתנה קצרה (בעזרת delay ו-then); נדחה עם Error אם לא נמצא:

export function fetchBookById(id)

**7\. async/await והרצה**

• מנהלת משמרת ערב עבור קורא (name, age, requestIds): מעדכנת את shift, שולפת ומשאילה כל ספר בתורו עם await ו-try/catch כך ששגיאה בספר אחד לא עוצרת את השאר, ומחזירה דוח (library, reader, receipt, skipped, borrowedCount):

export async function runEveningShift(reader)

• בקובץ index.js הריצו את המשמרת על הקלט הבא והדפיסו את הדוח:

runEveningShift({

name: "Noa",

age: 16,

requestIds: \["b1", "b4", "b9", "b3"\],

});

**הנחיות הגשה**

הגישו קישור למאגר או לתיקיית הפרויקט עם package.json, כל קובצי ה-JS ו-README קצר (פקודת הרצה ותפקיד כל קובץ). ודאו שהרצה של node index.js עובדת ללא שגיאות.