# إنجاز | INJAZ — المنصة الطلابية المتكاملة

تطبيق ويب تقدّمي (PWA) بواجهة عربية كاملة (RTL) لخدمات البرمجة والهندسة والأبحاث والترجمة
التي يحتاجها الطالب الجامعي — مبنيّ بلا أي اعتماديات خارجية، ويعمل دون إنترنت.

> برمجة وتطوير **AoSoftware**

---

## ١) التشغيل السريع

الموقع ملفات ثابتة بالكامل — يكفي رفعه على أي استضافة ثابتة.

```bash
# تشغيل محلي
cd injaz
python3 -m http.server 8080
# ثم افتح: http://localhost:8080
```

> ملاحظة: لا يعمل التطبيق عبر `file://` مباشرة (سياسة الأمان في المتصفح للـ Service Worker)،
> لذا استخدم خادماً محلياً أو أي استضافة.

---

## ٢) بنية المشروع

```
injaz/
├── index.html            # واجهة التطبيق الكاملة (RTL)
├── manifest.json         # بيانات PWA (الاسم، الأيقونات، الاختصارات)
├── sw.js                 # Service Worker — العمل دون إنترنت + التخزين المؤقت
├── amal/index.html       # نقطة الدخول السريّة للوحة الإدارة (/amal)
├── css/
│   ├── fonts.css         # خطوط Cairo + Tajawal (محلّية للعمل دون إنترنت)
│   └── styles.css        # نظام التصميم (زمر Emerald & Gold)
├── js/
│   └── app.js            # كل منطق التطبيق (ابدأ من أعلى الملف للإعدادات)
├── fonts/                # ملفات woff2 المحلية
├── icons/                # أيقونات التطبيق 192 / 512 / maskable / apple-touch
└── assets/               # الشعار المعتمد وغلاف المشاركة
```

---

## ٣) إعداد بوت تيليغرام

الإعدادات موجودة في أعلى `js/app.js` (القسم `CONFIG`)، ويمكن تعديلها أيضاً من لوحة الإدارة.

```js
const CONFIG = {
  TELEGRAM_BOT_TOKEN : 'YOUR_BOT_TOKEN',
  TELEGRAM_CHAT_ID   : 'YOUR_CHAT_ID',
  TELEGRAM_USERNAME  : 'YOUR_USERNAME',
  ADMIN_PIN          : '2026'
};
```

**خطوات الحصول على:**

1. افتح `@BotFather` في تيليغرام → أرسل `/newbot` → اختر اسم البوت → احصل على **Token**.
2. أضف البوت إلى المجموعة/القناة المستهدفة وأرسل رسالة واحدة على الأقل (حتى تصلك الرسائل).
3. للحصول على **Chat ID**:
   - افتح `https://api.telegram.org/bot<TOKEN>/getUpdates` في المتصفح بعد إرسال رسالة في المجموعة،
   - انسخ قيمة `chat.id` (تبدأ عادةً بـ `-100` للمجموعات).
4. ضع `YOUR_USERNAME` = اسم حساب تيليغرام الخاص بك بدون `@` (يظهر في زر «متابعة عبر تيليغرام»).

> بعد حفظ الإعدادات من لوحة الإدارة (`#/amal`) تُحفظ القيم في `localStorage` وتبقى بعد إعادة التشغيل.

---

## ٤) لوحة الإدارة (المسار السري)

اللوحة **مخفيّة تماماً** عن الزوّار — لا يوجد أي زر أو قفل في الواجهة العامة.

| الطريقة | الرابط |
|---|---|
| مسار | `https://your-domain.com/amal` أو `/amal/` |
| Hash route | `https://your-domain.com/index.html#/amal` |

- رمز الدخول الافتراضي: **2026** (يمكن تغييره من لوحة الإدارة نفسها).
- **الميزات:** عرض جميع الطلبات • فلترة حسب الحالة • تحديث الحالة (تنعكس فوراً في تتبّع الطالب) •
  ملخّص التحليلات (عدد الطلبات، الإيرادات، عمولة كل مكتبة) • إضافة/تعديل/حذف أكواد الخصم •
  ضبط توكن ومعرّف تيليغرام • تصدير الطلبات JSON.

### أكواد الخصم والإحالة

الكود الافتراضي مفعّل: `LIB1` (مكتبة الهرم) و `LIB2` (مكتبة الفؤاد) و `INJAZ10` (كود عام) — كل منها يمنح خصم 10%.
يمكن لكل كود تحديد **نسبة الخصم** و **نسبة عمولة المكتبة** من اللوحة، وتُحتسب العمولة تلقائياً في تقرير الإحالة.

---

## ٥) النشر

### GitHub Pages
```bash
git init && git add . && git commit -m "INJAZ PWA"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
# ثم من Settings → Pages اختر الفرع main ومجلد root
```

### Netlify / Vercel / Cloudflare Pages
اسحب مجلد المشروع وأفلته مباشرة في لوحة النشر. لا حاجة لأي أمر بناء.

### Nginx (استضافة ذاتية)
```nginx
location / {
  root /var/www/injaz;
  index index.html;
  try_files $uri $uri/ =404;
}
location = /amal { return 301 /amal/; }
```

> كل مسارات الملفات **نسبية**، لذا يعمل المشروع في الجذر أو داخل مجلد فرعي دون أي تعديل.

---

## ٦) ميزات PWA

- `manifest.json` كامل بالعربية والاتجاه RTL + اختصارات تطبيق (الخدمات / التتبّع / الأدوات).
- `sw.js` يخزّن ملفات التطبيق (HTML/CSS/JS/الخطوط/الأيقونات) ويشغّل الموقع **دون إنترنت**؛
  الطلبات إلى تيليغرام تخرج للشبكة مباشرةً.
- لافتة تثبيت أصلية «تثبيت تطبيق إنجاز» تظهر تلقائياً عند دعم المتصفح لحدث `beforeinstallprompt`.
- شاشة بداية بشعار إنجاز + خطّ تحميل.
- أيقونات مولّدة من الشعار المعتمد: `192×192`، `512×512`، `maskable`، و `apple-touch-icon`.

---

## ٧) التخصيص السريع

| ما تريد تعديله | أين |
|---|---|
| الألوان والخطوط | `css/styles.css` → قسم `:root` |
| الخدمات والأسعار | `js/app.js` → مصفوفة `SERVICES` |
| الإضافات الاختيارية | `js/app.js` → مصفوفة `ADDONS` |
| خطوات التتبّع | `js/app.js` → مصفوفة `STATUS_FLOW` |
| الأكواد الافتراضية | `js/app.js` → مصفوفة `DEFAULT_PROMOS` |
| الأيقونات | `icons/` + `manifest.json` |

---

## ٨) ملاحظات تشغيلية

- الطلبات ونتائج الحاسبة تُحفظ في `localStorage` على جهاز الطالب — لذلك يظهر الطلب في
  «تتبّع الطلب» و«طلباتي المحفوظة» على الجهاز نفسه الذي أُنشئ منه.
- عند التشغيل الفعلي، يُنصح بتوصيل لوحة الإدارة بخادم بسيط (Firebase / Supabase) لمزامنة
  الطلبات بين الأجهزة؛ النسخة الحالية مُصمّمة لتعمل على استضافة ثابتة بلا خادم خلفي.
- الأسعار بالدولار الأمريكي (USD) حسب الجدول المعتمد، والدفع يتم عند المعاينة عبر شام كاش أو الحوالات المحلية.


---

## ٩) قاعدة البيانات — Firebase Firestore

المشروع متصل بـ **Firebase Firestore** (المشروع: `injaz-5a83f`) عبر وحدات ES من
Google CDN، مع بقاء `localStorage` كبديلٍ أنيق عند تعذّر الاتصال.

### التهيئة

الإعدادات موجودة في `js/firebase.js` (وحدة ES مستقلة):

```js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getFirestore, collection, doc, setDoc, updateDoc, onSnapshot, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = { /* ... */ };
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
```

> **لماذا وحدة منفصلة؟** لو وُضعت الاستيرادات الثابتة داخل `js/app.js` مباشرةً،
> فإن تعذّر الوصول إلى `gstatic.com` (انقطاع شبكة، حجب إقليمي، تعطّل CDN) يُسقِط السكربت
> بالكامل فلا تعمل الواجهة ولا الطلبات — وهو ما يتعارض مع العمل دون إنترنت.
> لذلك يُحمَّل جسر Firebase عند الطلب داخل `try/catch`، ويعمل التطبيق كاملاً بالتخزين المحلي عند فشله.

### مجموعة `orders`

| الحقل | النوع | ملاحظة |
|---|---|---|
| `id` | string | معرّف المستند = رقم الطلب `INJ-XXXX` |
| `createdAt` | Timestamp | `serverTimestamp()` — توقيت الخادم |
| `updatedAt` | Timestamp | `serverTimestamp()` عند كل تحديث حالة |
| `serviceTitle / serviceId / categoryTitle` | string | بيانات الخدمة |
| `basePrice / total / commission` | number | financials بالدولار |
| `addons` | array | الإضافات المختارة |
| `promoCode / promoLabel / promoDiscount / commissionRate` | string/number | مصدر الإحالة |
| `name / university / telegram / details` | string | بيانات الطالب |
| `payment / paymentLabel` | string | شام كاش أو حوالة محلية |
| `status / statusNote / history` | string/array | حالة الطلب وسجلّ التغيّرات |

### المزامنة اللحظية

| المكان | السلوك |
|---|---|
| **إرسال الطلب** | `setDoc(doc(db,'orders',orderId), …)` مع `createdAt: serverTimestamp()` — ولا يتأثر إشعار تيليغرام. |
| **لوحة الإدارة `/amal`** | `onSnapshot(query(collection('orders'), orderBy('createdAt','desc')))` — قائمة حيّة تتحدّث تلقائياً. |
| **تغيير الحالة من الإدارة** | `updateDoc(doc(db,'orders',id), { status, history, updatedAt })` — وتنعكس فوراً في شاشة الطالب. |
| **صفحة تتبّع الطلب** | `onSnapshot(doc(db,'orders',orderId))` — يتقدّم سلّم الخطوات لحظياً دون تحديث الصفحة. |
| **بديل دون اتصال** | `localStorage` يحفظ كل شيء محلياً؛ عند فشل المزامنة تظهر رسالة صريحة، وتُرسل الطلبات المعلّقة تلقائياً عند عودة الاتصال. |

### قواعد الأمان

الملف `firestore.rules` جاهز للنشر. **قبل النشر الفعلي** شُدّد القواعد
(مثلاً بارتباطها بمعرّFirebase Authentication بدل القراءة المفتوحة).

```bash
firebase deploy --only firestore:rules
```

### تغيير المشروع

عدّل `firebaseConfig` داخل `js/firebase.js` فقط — لا حاجة لتعديل أي سطر آخر في التطبيق.

---

<div align="center">

**إنجاز | INJAZ**  
المنصة الطلابية المتكاملة

برمجة وتطوير **AoSoftware**

</div>
