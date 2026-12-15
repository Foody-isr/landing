import { resolveLang } from '@/lib/seo';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = resolveLang((await params).lang);
  return (
    <>
      <Navbar />
      <main id="main-content" className="legal-page" lang={lang} dir={lang === "he" ? "rtl" : "ltr"}>
        <div className="legal-inner">
          {lang === "he" ? <HebrewText /> : lang === "fr" ? <FrenchText /> : <EnglishText />}
        </div>
      </main>
      <Footer />
    </>
  );
}

function EnglishText() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="legal-updated">Last updated: December 15, 2026</p>

      <p>Foody (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates the <strong>Foody POS</strong> iPad application, the <strong>Foody</strong> web ordering platform, and the <strong>Foody</strong> marketing website. This Privacy Policy explains how we collect, use, and protect your information when you use our services.</p>

      <h2>1. Information We Collect</h2>
      <h3>a) Restaurant Staff (POS App)</h3>
      <ul>
        <li><strong>Account information:</strong> Name, email address, phone number, and role within the restaurant.</li>
        <li><strong>Usage data:</strong> Actions taken within the app such as orders created, menu changes, and print events.</li>
        <li><strong>Device information:</strong> Device model, operating system version, and app version for support and compatibility purposes.</li>
      </ul>

      <h3>b) Restaurant Guests (Web Ordering)</h3>
      <ul>
        <li><strong>Order information:</strong> Items ordered, order type (dine-in, pickup, delivery), and table number.</li>
        <li><strong>Contact information:</strong> Phone number (for OTP verification and order notifications).</li>
        <li><strong>Payment information:</strong> Payment is processed securely by our third-party payment provider (PayPlus). We do not store credit card numbers on our servers.</li>
        <li><strong>Push notification tokens:</strong> If you opt in, we store a push subscription to notify you when your order is ready.</li>
      </ul>

      <h3>c) Optional Customer Sign-in</h3>
      <p>Customers may use email and password or configured Google, Apple and Facebook sign-in methods. Social sign-in shares a provider-specific account identifier and the name, email address or profile image supplied by that provider. Apple may supply a private relay email address. A Facebook contact email alone does not grant access to another Foody account. Foody does not receive your Google, Apple or Facebook password, and does not use this sign-in permission to post on your behalf.</p>
      <p>Where configured, provider sign-in libraries load when their choices are displayed and may communicate browser and network information to those providers under their own privacy policies. Foody uses temporary essential cookies to bind the authentication request to your browser and an HttpOnly cookie for the resulting session. Provider tokens are used for authentication and are not stored in browser storage or application logs. You can continue as a guest.</p>

      <h3>d) Documentation Support Assistant</h3>
      <p>When you use the support assistant, your question, recent conversation turns and relevant public guides are sent to Anthropic to generate a response. The Admin sends only the current product topic and language, without forwarding sign-in credentials or restaurant records. Do not include passwords, payment details or personal customer information. This feature keeps the conversation in browser-tab memory and does not persist its messages in the Foody application; our AI provider handles requests under the applicable provider agreement.</p>
      <p>For abuse prevention, the support service uses a keyed hash of the connection IP address in expiring request counters. Questions and provider response bodies are not written to this feature’s application logs.</p>

      <h3 id="gmail">e) Sending restaurant emails with Foody Mail and Gmail</h3>
      <p>When an authorized restaurant administrator connects Gmail, Google shares the verified email address and grants Foody permission to send email on behalf of that account. Foody uses the address to identify the sender in FoodyAdmin. This permission does not allow Foody to read the inbox, contacts or message history.</p>
      <p>Foody uses Gmail to send order confirmations, supplier orders, delivery schedules and requested test emails. To deliver them, Foody sends Google the sender, recipients, subject, message and any attachments. Recipients see the sender and the email addressed to them. Google handles these messages under the settings of the connected account.</p>
      <p>Foody stores the sender address and encrypted authorization tokens so that the restaurant can send emails even while the administrator is signed out. Selecting “Switch back to Foody” in the sender settings removes the connection from the restaurant’s active settings. Replacing the sender replaces the stored connection. Previously sent emails remain in the mailboxes involved.</p>
      <p>You can also revoke Foody Mail access in your Google Account. This may affect other restaurants connected to the same Google account. For questions or deletion requests, contact us using the details below.</p>
      <p><a href="https://myaccount.google.com/connections">Manage Google connections</a></p>
      <p>Foody uses Google data for this sending feature. Foody’s use and transfer of information received from Google APIs are subject to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy, including the Limited Use requirements</a>.</p>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To provide and operate our restaurant POS and ordering services.</li>
        <li>To process and fulfill orders.</li>
        <li>To send order status updates and notifications.</li>
        <li>To provide customer support.</li>
        <li>To generate analytics and reports for restaurant owners (aggregated data).</li>
        <li>To improve our services and fix technical issues.</li>
      </ul>

      <h2>3. Data Sharing</h2>
      <p>We do not sell your personal information. We share data only with:</p>
      <ul>
        <li><strong>Payment processors:</strong> PayPlus, to process transactions securely.</li>
        <li><strong>Restaurant operators:</strong> Order and customer data is shared with the restaurant that receives your order.</li>
        <li><strong>Hosting providers:</strong> AWS for secure server infrastructure.</li>
        <li><strong>Optional website statistics:</strong> Google receives browser and visit data through Google Analytics only after you allow Google Analytics statistics.</li>
        <li><strong>Advertising measurement:</strong> Meta receives page-view and browser data from the marketing website through the Meta Pixel, as described below.</li>
        <li><strong>AI support provider:</strong> Anthropic receives support questions, recent conversation and public documentation when you use the assistant.</li>
        <li><strong>Legal requirements:</strong> When required by law or to protect our rights.</li>
      </ul>

      <h2>4. Data Security</h2>
      <p>We use industry-standard security measures including:</p>
      <ul>
        <li>HTTPS encryption for all data in transit.</li>
        <li>JWT-based authentication with role-based access controls.</li>
        <li>Encrypted database storage.</li>
        <li>Regular security reviews and updates.</li>
      </ul>

      <h2>5. Data Retention</h2>
      <p>We retain your data for as long as necessary to provide our services. Restaurant staff accounts are retained while active. Order data is retained for business reporting purposes. You may request deletion of your account by contacting us.</p>

      <h2>6. Your Rights</h2>
      <p>Depending on your jurisdiction, you may have the right to:</p>
      <ul>
        <li>Access the personal data we hold about you.</li>
        <li>Request correction of inaccurate data.</li>
        <li>Request deletion of your data.</li>
        <li>Withdraw consent for push notifications at any time.</li>
      </ul>

      <h2>7. Cookies &amp; Tracking</h2>
      <p>The Foody POS iPad app does not use cookies. The web ordering platform uses essential cookies for session management only.</p>
      <p>The Foody marketing website uses the Meta (Facebook) Pixel to measure page visits and advertising performance. The Pixel can use cookies and share the page URL, browser and device information, and online identifiers with Meta. Learn more in <a href="https://www.facebook.com/privacy/policy/">Meta&apos;s Privacy Policy</a>.</p>
      <p>After our contact API confirms receipt of a demo request, the marketing website records a conversion event. Its custom parameters contain only the form language, entry language and broad acquisition categories such as Google, Bing, an AI assistant, social media or direct access. Names, email addresses, phone numbers, business names, form answers and campaign identifiers are not included in these custom parameters. Entry categories are kept in session storage for the current browser tab. The same event is made available to measurement tools through the browser data layer. If you have allowed Google Analytics statistics, it is also sent as a Google Analytics lead event.</p>

      <p>Google Analytics is optional on the marketing website. The Google tag loads after you allow Google Analytics statistics. It can use cookies and process browser, device and online identifier information to report visits and confirmed demo requests. Our configuration disables Google advertising personalization and Google Signals, removes query strings and fragments from the page addresses we send, groups help pages into one section, and sends only the broad acquisition categories described above. Calculator entries and contact-form answers are not included in our analytics events. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.</p>
      <p>You can allow or decline Google Analytics statistics and change this choice through “Google Analytics preferences” in the footer. Withdrawal stops our Google measurement and clears this property’s Analytics cookies. The preference itself is kept in local storage, without a visitor identifier. This choice applies to Google Analytics; the Meta Pixel is described separately above.</p>

      <h2>8. Children&apos;s Privacy</h2>
      <p>Our services are not directed to children under 13. We do not knowingly collect personal information from children.</p>

      <h2>9. Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. We will notify you of material changes by updating the &quot;Last updated&quot; date at the top of this page.</p>

      <h2>10. Contact Us</h2>
      <p>If you have questions about this Privacy Policy or wish to exercise your data rights, please contact us at:</p>
      <p><strong>Email:</strong> <a href="mailto:support@foody-pos.co.il">support@foody-pos.co.il</a></p>
      <p><strong>Website:</strong> <a href="https://foody-pos.co.il">foody-pos.co.il</a></p>
    </>
  );
}

function HebrewText() {
  return (
    <>
      <h1>מדיניות הפרטיות</h1>
      <p className="legal-updated">עדכון אחרון ב־15 בדצמבר 2026</p>

      <p>Foody (״אנחנו״, ״שלנו״ או ״אותנו״) מפעילה את יישומון <strong>Foody POS</strong> ל־iPad, את פלטפורמת ההזמנות המקוונת של <strong>Foody</strong> ואת האתר השיווקי של <strong>Foody</strong>. מדיניות זו מסבירה כיצד אנו אוספים מידע עליכם, משתמשים בו ומגינים עליו בעת השימוש בשירותים שלנו.</p>

      <h2>1. המידע שאנו אוספים</h2>
      <h3>א. צוות המסעדה ביישומון הקופה</h3>
      <ul>
        <li><strong>פרטי חשבון</strong>. שם, כתובת דוא״ל, מספר טלפון ותפקיד במסעדה.</li>
        <li><strong>נתוני שימוש</strong>. פעולות ביישומון כגון יצירת הזמנות, שינויים בתפריט ואירועי הדפסה.</li>
        <li><strong>פרטי המכשיר</strong>. דגם המכשיר, גרסת מערכת ההפעלה וגרסת היישומון לצורכי תמיכה ותאימות.</li>
      </ul>

      <h3>ב. לקוחות המסעדה בהזמנה מקוונת</h3>
      <ul>
        <li><strong>פרטי ההזמנה</strong>. הפריטים שהוזמנו, סוג ההזמנה (ישיבה במקום, איסוף עצמי או משלוח) ומספר השולחן.</li>
        <li><strong>פרטי קשר</strong>. מספר טלפון לאימות באמצעות קוד חד־פעמי ולקבלת עדכונים על ההזמנה.</li>
        <li><strong>פרטי תשלום</strong>. ספק התשלומים החיצוני שלנו, PayPlus, מעבד את התשלום באופן מאובטח. איננו שומרים מספרי כרטיסי אשראי בשרתים שלנו.</li>
        <li><strong>אסימונים להתראות דחיפה</strong>. בהסכמתכם נשמור רישום לקבלת התראות כדי להודיע לכם כשההזמנה מוכנה.</li>
      </ul>

      <h3>ג. כניסת לקוחות לבחירתם</h3>
      <p>לקוחות יכולים להיכנס באמצעות כתובת דוא״ל וסיסמה או באמצעות אפשרויות הכניסה של Google, Apple ו־Facebook שהוגדרו באתר. כניסה באמצעות ספק חיצוני מעבירה מזהה חשבון ייחודי לאותו ספק וכן את השם, כתובת הדוא״ל או תמונת הפרופיל שהוא מספק. Apple עשויה לספק כתובת דוא״ל פרטית להעברת הודעות. כתובת הדוא״ל ליצירת קשר ב־Facebook לבדה אינה מעניקה גישה לחשבון Foody אחר. Foody אינה מקבלת את הסיסמה שלכם ל־Google, ל־Apple או ל־Facebook ואינה משתמשת בהרשאת הכניסה כדי לפרסם בשמכם.</p>
      <p>כאשר שיטות כניסה אלה מוגדרות, ספריות הכניסה של הספקים נטענות עם הצגת האפשרויות ועשויות להעביר לספקים מידע על הדפדפן והרשת בהתאם למדיניות הפרטיות שלהם. Foody משתמשת בקובצי עוגיות חיוניים וזמניים כדי לקשר את בקשת האימות לדפדפן שלכם ובעוגיית HttpOnly עבור ההפעלה שנוצרת לאחר מכן. האסימונים של הספקים משמשים לאימות ואינם נשמרים באחסון הדפדפן או ביומני היישומון. אפשר להמשיך גם כאורחים.</p>

      <h3>ד. העוזר של מרכז העזרה</h3>
      <p>בעת השימוש בעוזר נשלחים השאלה שלכם, חילופי ההודעות האחרונים והמדריכים הציבוריים הרלוונטיים ל־Anthropic כדי לייצר תשובה. ממשק הניהול מעביר רק את נושא המוצר הנוכחי ואת השפה, ללא פרטי כניסה או רשומות של המסעדה. אין לכלול סיסמאות, פרטי תשלום או מידע אישי של לקוחות. השיחה נשמרת בזיכרון הלשונית בדפדפן וההודעות אינן נשמרות באחסון קבוע ביישומון Foody. ספק הבינה המלאכותית שלנו מטפל בבקשות בהתאם להסכם החל עליו.</p>
      <p>למניעת שימוש לרעה, שירות התמיכה משתמש בערך גיבוב מבוסס מפתח של כתובת ה־IP של החיבור במוני בקשות שתוקפם מוגבל. השאלות ותוכן התשובות של הספק אינם נכתבים ביומני היישומון של תכונה זו.</p>

      <h3 id="gmail">ה. שליחת הודעות מהמסעדה דרך Foody Mail ו־Gmail</h3>
      <p>כשמנהל מורשה מחבר את Gmail, חברת Google מוסרת ל־Foody את כתובת הדוא״ל המאומתת ומאפשרת לשלוח הודעות בשם החשבון. הכתובת מוצגת ב־FoodyAdmin לזיהוי השולח. ההרשאה אינה מאפשרת ל־Foody לקרוא את תיבת הדואר הנכנס, את אנשי הקשר או את היסטוריית ההודעות.</p>
      <p>דרך Gmail נשלחים אישורי הזמנה, הזמנות רכש לספקים, לוחות משלוחים והודעות בדיקה לפי בקשה. לצורך השליחה Foody מעבירה ל־Google את פרטי השולח והנמענים, הנושא, תוכן ההודעה והקבצים המצורפים, אם יש כאלה. הנמענים רואים את פרטי השולח ואת ההודעה שנשלחה אליהם. Google מטפלת בהודעות בהתאם להגדרות החשבון המחובר.</p>
      <p>Foody שומרת את כתובת השולח ומצפינה את אסימוני ההרשאה כדי לאפשר שליחה גם כשהמנהל אינו מחובר. בחירה באפשרות ״חזרה לשליחה דרך Foody״ בהגדרות השולח מסירה את החיבור מההגדרות הפעילות של המסעדה. החלפת השולח מחליפה את החיבור השמור. הודעות שכבר נשלחו נשארות בתיבות הדואר של השולח והנמענים.</p>
      <p>אפשר גם לבטל את הגישה של Foody Mail בחשבון Google. הביטול עלול להשפיע על מסעדות נוספות המחוברות לאותו חשבון Google. לשאלות ולבקשות מחיקה אפשר לפנות אלינו לפי פרטי הקשר שבתחתית העמוד.</p>
      <p><a href="https://myaccount.google.com/connections">ניהול חיבורים בחשבון Google</a></p>
      <p>Foody משתמשת בנתוני Google לצורך שירות השליחה. השימוש במידע שמתקבל מממשקי Google API והעברתו כפופים להוראות <a href="https://developers.google.com/terms/api-services-user-data-policy">המדיניות של שירותי Google API בנושא נתוני משתמשים, כולל דרישות השימוש המוגבל</a>.</p>

      <h2>2. השימוש במידע שלכם</h2>
      <ul>
        <li>מתן שירותי קופה והזמנות למסעדות והפעלתם.</li>
        <li>טיפול בהזמנות וביצוען.</li>
        <li>שליחת עדכונים והתראות על מצב ההזמנה.</li>
        <li>מתן תמיכה ללקוחות.</li>
        <li>הפקת ניתוחים ודוחות לבעלי מסעדות על בסיס נתונים מצרפיים.</li>
        <li>שיפור השירותים וטיפול בתקלות טכניות.</li>
      </ul>

      <h2>3. שיתוף מידע</h2>
      <p>איננו מוכרים מידע אישי שלכם. שיתוף המידע מוגבל לגורמים ולנסיבות הבאים.</p>
      <ul>
        <li><strong>ספקי תשלום</strong>. PayPlus מעבדת עסקאות באופן מאובטח.</li>
        <li><strong>מפעילי מסעדות</strong>. פרטי ההזמנה ונתוני הלקוח מועברים למסעדה שמקבלת את ההזמנה.</li>
        <li><strong>ספקי אחסון</strong>. AWS מספקת תשתית שרתים מאובטחת.</li>
        <li><strong>נתונים סטטיסטיים לבחירה באתר</strong>. Google מקבלת מידע על הדפדפן והביקור דרך Google Analytics רק לאחר שתאשרו איסוף נתונים סטטיסטיים באמצעותו.</li>
        <li><strong>מדידת פרסום</strong>. Meta מקבלת מידע על צפיות בדפים ועל הדפדפן דרך הפיקסל של Meta באתר השיווקי, כמפורט בהמשך.</li>
        <li><strong>ספק התמיכה באמצעות בינה מלאכותית</strong>. Anthropic מקבלת את שאלות התמיכה, השיחה האחרונה והתיעוד הציבורי בעת השימוש בעוזר.</li>
        <li><strong>דרישות חוקיות</strong>. כאשר החוק מחייב זאת או לצורך הגנה על זכויותינו.</li>
      </ul>

      <h2>4. אבטחת מידע</h2>
      <p>אנו משתמשים באמצעי אבטחה המקובלים בענף, ובכלל זה באמצעים הבאים.</p>
      <ul>
        <li>הצפנת HTTPS לכל המידע המועבר.</li>
        <li>אימות מבוסס JWT עם בקרת גישה לפי תפקיד.</li>
        <li>אחסון מוצפן במסד הנתונים.</li>
        <li>בדיקות אבטחה ועדכונים שוטפים.</li>
      </ul>

      <h2>5. שמירת מידע</h2>
      <p>אנו שומרים את המידע שלכם כל עוד הוא נחוץ למתן השירותים. חשבונות של עובדי מסעדה נשמרים כל עוד הם פעילים. נתוני הזמנות נשמרים לצורך דיווח עסקי. אפשר לפנות אלינו ולבקש למחוק את החשבון.</p>

      <h2>6. הזכויות שלכם</h2>
      <p>בהתאם לדין החל במקום שבו אתם נמצאים, ייתכן שעומדות לכם הזכויות הבאות.</p>
      <ul>
        <li>לקבל גישה למידע האישי שאנו מחזיקים עליכם.</li>
        <li>לבקש תיקון של מידע שגוי.</li>
        <li>לבקש למחוק את המידע שלכם.</li>
        <li>לבטל בכל עת את ההסכמה לקבלת התראות דחיפה.</li>
      </ul>

      <h2>7. עוגיות ומעקב</h2>
      <p>יישומון Foody POS ל־iPad אינו משתמש בעוגיות. פלטפורמת ההזמנות המקוונת משתמשת בעוגיות חיוניות לניהול ההפעלה בלבד.</p>
      <p>האתר השיווקי של Foody משתמש ב־Meta (Facebook) Pixel למדידת ביקורים בדפים וביצועי פרסום. הפיקסל עשוי להשתמש בעוגיות ולשתף עם Meta את כתובת הדף, מידע על הדפדפן והמכשיר ומזהים מקוונים. לפרטים נוספים קראו את <a href="https://www.facebook.com/privacy/policy/">מדיניות הפרטיות של Meta</a>.</p>
      <p>אחרי שממשק ה־API ליצירת קשר מאשר שהתקבלה בקשת הדגמה, האתר השיווקי רושם אירוע המרה. הפרמטרים המותאמים שלו כוללים רק את שפת הטופס, שפת דף הכניסה וקטגוריות כלליות של מקורות הגעה כגון Google, Bing, עוזר בינה מלאכותית, רשתות חברתיות או כניסה ישירה. הם אינם כוללים שמות, כתובות דוא״ל, מספרי טלפון, שמות עסקים, תשובות בטופס או מזהי קמפיין. קטגוריות הכניסה נשמרות באחסון ההפעלה של הלשונית הנוכחית. אותו אירוע זמין לכלי מדידה דרך שכבת הנתונים בדפדפן. אם אישרתם מדידה באמצעות Google Analytics, האירוע נשלח גם לשירות זה כאירוע של יצירת קשר.</p>

      <p>השימוש ב־Google Analytics באתר השיווקי נתון לבחירתכם. התג של Google נטען לאחר אישורכם לאיסוף נתונים סטטיסטיים דרך Google Analytics. הוא יכול להשתמש בעוגיות ולעבד מידע על הדפדפן, המכשיר והמזהים המקוונים כדי לדווח על ביקורים ובקשות הדגמה שאושרו. בהגדרות שלנו ההתאמה האישית של מודעות Google ושירות Google Signals כבויים. אנו מסירים פרמטרים של שאילתה ומקטעים מכתובות הדפים הנשלחות, מקבצים את דפי העזרה במדור אחד ושולחים רק את קטגוריות מקורות ההגעה הכלליות שפורטו לעיל. אירועי המדידה אינם כוללים ערכים שהוזנו במחשבונים או תשובות שנמסרו בטופס יצירת הקשר. קראו <a href="https://policies.google.com/technologies/partner-sites">כיצד Google משתמשת במידע מאתרים המשתמשים בשירותיה</a>.</p>
      <p>אפשר לאשר או לדחות איסוף נתונים סטטיסטיים ב־Google Analytics ולשנות את הבחירה דרך העדפות Google Analytics בתחתית האתר. ביטול ההסכמה מפסיק את המדידה שלנו באמצעות Google ומוחק את עוגיות Analytics של נכס זה. הבחירה עצמה נשמרת באחסון המקומי ללא מזהה מבקר. בחירה זו נוגעת ל־Google Analytics. הפיקסל של Meta מתואר בנפרד לעיל.</p>

      <h2>8. פרטיות ילדים</h2>
      <p>השירותים שלנו אינם מיועדים לילדים מתחת לגיל 13. איננו אוספים ביודעין מידע אישי מילדים.</p>

      <h2>9. שינויים במדיניות</h2>
      <p>אנו רשאים לעדכן מדיניות זו מעת לעת. נודיע לכם על שינויים מהותיים באמצעות עדכון תאריך העדכון האחרון בראש הדף.</p>

      <h2>10. יצירת קשר</h2>
      <p>לשאלות הנוגעות למדיניות או למימוש הזכויות שלכם בנוגע למידע ניתן לפנות אלינו בפרטי הקשר הבאים.</p>
      <p><strong>דוא״ל</strong> <a dir="ltr" href="mailto:support@foody-pos.co.il">support@foody-pos.co.il</a></p>
      <p><strong>אתר</strong> <a dir="ltr" href="https://foody-pos.co.il">foody-pos.co.il</a></p>
    </>
  );
}

function FrenchText() {
  return (
    <>
      <h1>Politique de confidentialité</h1>
      <p className="legal-updated">Dernière mise à jour le 15 décembre 2026</p>

      <p>Foody (« nous », « notre » ou « nos ») exploite l’application iPad <strong>Foody POS</strong>, la plateforme de commande en ligne <strong>Foody</strong> et le site de présentation de <strong>Foody</strong>. Cette politique explique comment nous recueillons, utilisons et protégeons vos informations lorsque vous utilisez nos services.</p>

      <h2>1. Informations que nous recueillons</h2>
      <h3>a) Personnel du restaurant utilisant la caisse</h3>
      <ul>
        <li><strong>Informations du compte</strong>. Nom, adresse e-mail, numéro de téléphone et rôle dans le restaurant.</li>
        <li><strong>Données d’utilisation</strong>. Actions dans l’application, notamment la création de commandes, les modifications du menu et les impressions.</li>
        <li><strong>Informations sur l’appareil</strong>. Modèle, version du système d’exploitation et version de l’application à des fins d’assistance et de compatibilité.</li>
      </ul>

      <h3>b) Clients du restaurant qui commandent en ligne</h3>
      <ul>
        <li><strong>Informations de commande</strong>. Articles commandés, type de commande (sur place, retrait ou livraison) et numéro de table.</li>
        <li><strong>Coordonnées</strong>. Numéro de téléphone pour la vérification par code à usage unique et les notifications de commande.</li>
        <li><strong>Informations de paiement</strong>. Notre prestataire externe PayPlus traite les paiements de manière sécurisée. Nos serveurs ne conservent aucun numéro de carte bancaire.</li>
        <li><strong>Jetons de notification push</strong>. Si vous donnez votre accord, nous enregistrons un abonnement aux notifications pour vous prévenir lorsque votre commande est prête.</li>
      </ul>

      <h3>c) Connexion facultative des clients</h3>
      <p>Vous pouvez vous connecter avec une adresse e-mail et un mot de passe ou utiliser les méthodes de connexion Google, Apple et Facebook configurées. La connexion via un fournisseur tiers transmet un identifiant de compte propre au fournisseur ainsi que le nom, l’adresse e-mail ou la photo de profil qu’il fournit. Apple peut fournir une adresse e-mail de relais privé. L’adresse de contact Facebook ne suffit pas pour accéder à un autre compte Foody. Foody ne reçoit pas votre mot de passe Google, Apple ou Facebook et n’utilise pas cette autorisation pour publier en votre nom.</p>
      <p>Lorsque ces options sont configurées, les bibliothèques de connexion des fournisseurs se chargent dès l’affichage des choix. Elles peuvent leur transmettre des informations sur votre navigateur et votre réseau conformément à leurs politiques de confidentialité. Foody utilise des cookies essentiels temporaires pour associer la demande d’authentification à votre navigateur, puis un cookie HttpOnly pour la session. Les jetons des fournisseurs servent à l’authentification. Ils ne sont conservés ni dans le stockage du navigateur ni dans les journaux de l’application. Vous pouvez continuer en tant qu’invité.</p>

      <h3>d) Assistant du centre d’aide</h3>
      <p>Quand vous utilisez l’assistant, Foody envoie votre question, les derniers échanges et les guides publics pertinents à Anthropic pour générer une réponse. L’interface d’administration transmet uniquement le sujet en cours et la langue. Elle ne transmet ni identifiants de connexion ni données du restaurant. N’indiquez aucun mot de passe, détail de paiement ou renseignement personnel sur des clients. La conversation reste en mémoire dans l’onglet du navigateur. L’application Foody ne conserve pas les messages de façon persistante. Notre fournisseur d’IA traite les demandes selon l’accord qui le lie à Foody.</p>
      <p>Pour prévenir les abus, le service d’assistance utilise une empreinte calculée par hachage à clé de l’adresse IP de connexion dans des compteurs de requêtes à durée limitée. Les journaux de cette fonctionnalité ne contiennent ni les questions ni le corps des réponses du fournisseur.</p>

      <h3 id="gmail">e) Envoi des e-mails du restaurant avec Foody Mail et Gmail</h3>
      <p>Lorsqu’un responsable autorisé connecte Gmail, Google communique à Foody l’adresse e-mail vérifiée et l’autorise à envoyer des messages au nom du compte. Foody affiche cette adresse pour identifier l’expéditeur dans FoodyAdmin. Cette autorisation ne donne aucun accès en lecture à la boîte de réception, aux contacts ou à l’historique des messages.</p>
      <p>Foody utilise Gmail pour envoyer les confirmations de commande, les bons de commande aux fournisseurs, les plannings de livraison et les tests demandés. Pour les transmettre, Foody communique à Google l’expéditeur, les destinataires, l’objet, le contenu et les éventuelles pièces jointes. Les destinataires voient l’expéditeur et le message qui leur est adressé. Google traite ces messages selon les réglages du compte connecté.</p>
      <p>Foody conserve l’adresse d’expédition et chiffre les jetons d’autorisation pour permettre les envois même lorsque le responsable est déconnecté. Dans les paramètres de l’expéditeur, « Revenir à Foody » supprime la connexion des réglages actifs du restaurant. Changer d’expéditeur remplace la connexion enregistrée. Les e-mails déjà envoyés restent dans les boîtes concernées.</p>
      <p>Vous pouvez également retirer l’accès de Foody Mail depuis votre compte Google. Ce retrait peut affecter les autres restaurants connectés au même compte Google. Pour toute question ou demande de suppression, utilisez les coordonnées en bas de page.</p>
      <p><a href="https://myaccount.google.com/connections">Gérer les connexions Google</a></p>
      <p>Foody utilise les données Google pour cette fonction d’envoi. L’utilisation et le transfert des informations reçues via les API Google sont soumis au <a href="https://developers.google.com/terms/api-services-user-data-policy">Règlement sur les données utilisateur des services d’API Google, y compris ses exigences d’utilisation limitée</a>.</p>

      <h2>2. Utilisation de vos informations</h2>
      <ul>
        <li>Fournir et exploiter nos services de caisse et de commande pour les restaurants.</li>
        <li>Traiter les commandes et assurer leur exécution.</li>
        <li>Envoyer des mises à jour sur l’état des commandes et des notifications.</li>
        <li>Assurer l’assistance clientèle.</li>
        <li>Produire des analyses et des rapports à partir de données agrégées pour les restaurateurs.</li>
        <li>Améliorer nos services et résoudre les problèmes techniques.</li>
      </ul>

      <h2>3. Partage de données</h2>
      <p>Nous ne vendons pas vos informations personnelles. Le partage se limite aux destinataires et aux cas suivants.</p>
      <ul>
        <li><strong>Prestataire de paiement</strong>. PayPlus traite les transactions de manière sécurisée.</li>
        <li><strong>Exploitants de restaurants</strong>. Le restaurant qui reçoit votre commande reçoit les données de commande et les informations client.</li>
        <li><strong>Hébergement</strong>. AWS fournit l’infrastructure sécurisée des serveurs.</li>
        <li><strong>Statistiques facultatives du site</strong>. Google reçoit des données de navigation et de visite via Google Analytics uniquement après votre accord pour ces statistiques.</li>
        <li><strong>Mesure publicitaire</strong>. Meta reçoit les données de pages vues et de navigateur du site de présentation via le pixel Meta décrit ci-dessous.</li>
        <li><strong>Prestataire d’assistance par IA</strong>. Anthropic reçoit les questions, les derniers échanges et la documentation publique lorsque vous utilisez l’assistant.</li>
        <li><strong>Obligations légales</strong>. Nous partageons des données lorsque la loi l’exige ou pour protéger nos droits.</li>
      </ul>

      <h2>4. Sécurité des données</h2>
      <p>Nous appliquons les mesures de sécurité courantes du secteur, notamment les suivantes.</p>
      <ul>
        <li>Chiffrement HTTPS de toutes les données en transit.</li>
        <li>Authentification par jeton JWT avec contrôles d’accès selon le rôle.</li>
        <li>Stockage chiffré en base de données.</li>
        <li>Examens de sécurité et mises à jour réguliers.</li>
      </ul>

      <h2>5. Conservation des données</h2>
      <p>Nous conservons vos données aussi longtemps que nécessaire pour fournir nos services. Nous conservons les comptes du personnel du restaurant tant qu’ils sont actifs et les données de commande pour établir les rapports d’activité. Vous pouvez nous contacter pour demander la suppression de votre compte.</p>

      <h2>6. Vos droits</h2>
      <p>Selon le droit applicable dans votre pays ou territoire, vous pouvez bénéficier des droits suivants.</p>
      <ul>
        <li>Accéder aux données personnelles que nous détenons à votre sujet.</li>
        <li>Demander la correction des données inexactes.</li>
        <li>Demander la suppression de vos données.</li>
        <li>Retirer à tout moment votre consentement aux notifications push.</li>
      </ul>

      <h2>7. Cookies et suivi</h2>
      <p>L’application Foody POS pour iPad n’utilise pas de cookies. La plateforme de commande en ligne utilise des cookies essentiels uniquement pour gérer les sessions.</p>
      <p>Le site de présentation de Foody utilise le pixel Meta (Facebook) pour mesurer les visites et les performances des publicités. Ce pixel peut utiliser des cookies et transmettre à Meta l’adresse de la page, des informations sur le navigateur et l’appareil, ainsi que des identifiants en ligne. Consultez la <a href="https://www.facebook.com/privacy/policy/">politique de confidentialité de Meta</a>.</p>
      <p>Après confirmation de la réception d’une demande de démo par notre API de contact, le site de présentation enregistre un événement de conversion. Ses paramètres personnalisés se limitent à la langue du formulaire, à celle de la page d’arrivée et à de grandes catégories d’acquisition comme Google, Bing, un assistant d’IA, les réseaux sociaux ou l’accès direct. Ces paramètres excluent les noms, adresses e-mail, numéros de téléphone, noms d’entreprise, réponses au formulaire et identifiants de campagne. Le stockage de session de l’onglet courant conserve les catégories d’entrée. Le même événement est accessible aux outils de mesure via la couche de données du navigateur. Si vous avez accepté les statistiques Google Analytics, le site lui transmet également cet événement en tant que demande de contact.</p>

      <p>Google Analytics est facultatif sur le site de présentation. La balise Google se charge après votre accord pour les statistiques Google Analytics. Elle peut utiliser des cookies et traiter des informations sur votre navigateur, votre appareil et vos identifiants en ligne pour mesurer les visites et les demandes de démo confirmées. Nous désactivons la personnalisation des annonces Google et Google Signals, supprimons les paramètres de requête et les fragments des adresses transmises, regroupons les pages d’aide dans une seule rubrique et envoyons uniquement les grandes catégories d’acquisition décrites ci-dessus. Nos événements statistiques excluent les valeurs saisies dans les calculateurs et les réponses au formulaire de contact. Découvrez <a href="https://policies.google.com/technologies/partner-sites">comment Google utilise les informations provenant des sites qui font appel à ses services</a>.</p>
      <p>Vous pouvez accepter ou refuser les statistiques Google Analytics et modifier votre choix dans les préférences Google Analytics en pied de page. Le retrait de votre accord arrête nos mesures Google et supprime les cookies Analytics de cette propriété. Le stockage local conserve votre choix sans identifiant de visiteur. Ce choix concerne Google Analytics. Le pixel Meta est décrit séparément ci-dessus.</p>

      <h2>8. Vie privée des enfants</h2>
      <p>Nos services ne s’adressent pas aux enfants de moins de 13 ans. Nous ne recueillons pas sciemment de données personnelles concernant des enfants.</p>

      <h2>9. Modifications de cette politique</h2>
      <p>Nous pouvons mettre à jour cette politique périodiquement. Nous vous informerons de tout changement important en actualisant la date de dernière mise à jour en haut de cette page.</p>

      <h2>10. Nous contacter</h2>
      <p>Pour toute question concernant cette politique ou pour exercer vos droits sur vos données, vous pouvez nous contacter aux coordonnées suivantes.</p>
      <p><strong>E-mail</strong> <a dir="ltr" href="mailto:support@foody-pos.co.il">support@foody-pos.co.il</a></p>
      <p><strong>Site Internet</strong> <a dir="ltr" href="https://foody-pos.co.il">foody-pos.co.il</a></p>
    </>
  );
}
