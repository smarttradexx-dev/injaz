/* =============================================================
   إنجاز | INJAZ — التطبيق
   المنصة الطلابية المتكاملة | برمجة وتطوير AoSoftware
   ============================================================= */

/* ---------------------------------------------------------------
   1) الإعدادات العامة — عدّلها مباشرة أو من لوحة الإدارة (#/amal)
   --------------------------------------------------------------- */
const CONFIG = {
  TELEGRAM_BOT_TOKEN : 'YOUR_BOT_TOKEN',   // توكن بوت تيليغرام
  TELEGRAM_CHAT_ID   : 'YOUR_CHAT_ID',     // معرّف المحادثة (القناة/المجموعة)
  TELEGRAM_USERNAME  : 'YOUR_USERNAME',    // اسم المستخدم لزر "متابعة عبر تيليغرام"
  ADMIN_PIN          : '2026',             // رمز الدخول للوحة الإدارة
  DEFAULT_DISCOUNT   : 10,                // نسبة الخصم الافتراضية لأكواد الإحالة (%)
  DEFAULT_COMMISSION : 10,                // نسبة عمولة المكتبة على الطلبات المحالة (%)
  CURRENCY           : '$'
};

/* ---------------------------------------------------------------
   2) الخدمات
   --------------------------------------------------------------- */
const CATEGORIES = [
  { id:'all',      title:'الكل', icon:'✦' },
  { id:'dev',      title:'البرمجة والتصميم', icon:'⌘' },
  { id:'eng',      title:'الهندسة وقواعد البيانات', icon:'◈' },
  { id:'research', title:'الأبحاث والتقارير الأكاديمية', icon:'✎' },
  { id:'data',     title:'الترجمة والبيانات', icon:'⇄' }
];

const SERVICES = [
  { id:'dev-1', cat:'dev', title:'حل الوظائف البرمجية واللابات',
    desc:'حل Assignment كامل وموثّق لـ C++ و Java و Python و C# و JavaScript مع شرح كل سطر.',
    price:4, time:'نفس اليوم', tags:['C++','Java','Python','C#','JS'] },
  { id:'dev-2', cat:'dev', title:'إصلاح الأخطاء البرمجية (Debugging)',
    desc:'تتبّع الخطأ وإصلاحه في مشروعك الحالي مع شرح سبب المشكلة وطريقة المعالجة.',
    price:5, time:'ساعات' },
  { id:'dev-3', cat:'dev', title:'مشروع واجهات ويب (Frontend)',
    desc:'تصميم وواجهة HTML/CSS/JS أو React متجاوبة ومهيأة للجوال مع كود نظيف.',
    price:15, time:'1–2 يوم' },
  { id:'dev-4', cat:'dev', title:'مشروع ويب متكامل (Full-Stack + Database)',
    desc:'مشروع كامل بواجهة أمامية وخلفية وقاعدة بيانات ونشر جاهز للاستخدام.',
    price:25, time:'2–4 أيام' },
  { id:'dev-5', cat:'dev', title:'تطبيق هاتف بسيط (PWA / Android)',
    desc:'تطبيق يعمل كتطبيق ويب قابل للتثبيت على الهاتف مع دعم العمل دون إنترنت.',
    price:20, time:'2–3 أيام' },
  { id:'dev-6', cat:'dev', title:'تصميم واجهات التطبيقات والمواقع (UI/UX بصيغة SVG)',
    desc:'تصميم شاشات عصرية قابلة للتعديل في Figma و Adobe XD بملفات SVG مرتّبة جاهزة للتسليم.',
    price:8, time:'1–2 يوم', tags:['UI/UX','Figma','Adobe XD','SVG'] },
  { id:'dev-7', cat:'dev', title:'تصميم لوغو وهوية بصرية لمشاريع التخرج (SVG)',
    desc:'تصميم شعار احترافي مفتوح المصدر بصيغة SVG لفرق التخرج والمشاريع مع عناصر الهوية الأساسية.',
    price:5, time:'24 ساعة', tags:['Logo','SVG','Branding'] },
  { id:'dev-8', cat:'dev', title:'استلام المشاريع والأكواد وتدقيقها وإصلاحها (Code Audit & Fixing)',
    desc:'فحص الكود البرمجي، اكتشاف الأخطاء، وإصلاحها مع تحسين الأداء ومراجعة أفضل الممارسات.',
    price:6, time:'ساعات', tags:['Review','Debug','Performance'] },

  { id:'eng-1', cat:'eng', title:'مخططات قواعد البيانات (ERD + SQL)',
    desc:'مخطط ERD احترافي Normalized مع سكربت SQL كامل وسلّم مفاتيح العلاقات.',
    price:5, time:'24 ساعة' },
  { id:'eng-2', cat:'eng', title:'مخططات هندسة البرمجيات (UML)',
    desc:'مخططات Use Case و Class و Sequence و Activity وفق معايير UML.',
    price:6, time:'24 ساعة' },
  { id:'eng-3', cat:'eng', title:'مخططات تدفق البيانات (DFD Level 0 & 1)',
    desc:'مخططات DFD للمستويين الأول والثاني مع شرح تدفّق البيانات داخل النظام.',
    price:5, time:'24 ساعة' },
  { id:'eng-4', cat:'eng', title:'حقيبة تحليل مشروع متكاملة',
    desc:'حزمة كاملة: ERD + UML + DFD + وثيقة تحليل موثّقة ومنسّقة.',
    price:15, time:'2 يوم' },

  { id:'res-1', cat:'research', title:'إعداد حلقة بحث أكاديمية متكاملة',
    desc:'صياغة بحث متكامل في Word منسّق مع خطة البحث والمنهج والمراجع.',
    price:6, time:'24 ساعة' },
  { id:'res-2', cat:'research', title:'تصميم عرض تقديمي احترافي (PowerPoint)',
    desc:'شرائح منظمة بتصميم أنيق ومقترحات内容和 مخططات بصرية جاهزة للعرض.',
    price:5, time:'نفس اليوم' },
  { id:'res-3', cat:'research', title:'تلخيص مقررات ومحاضرات (PDF)',
    desc:'تلخيص مركّز لأهم الأفكار والمصطلحات في ملف PDF منظم وسهل المراجعة.',
    price:4, time:'نفس اليوم' },
  { id:'res-4', cat:'research', title:'إعداد سيرة ذاتية احترافية (CV)',
    desc:'سيرة ذاتية عربية/إنجليزية بصيغة CV حديثة يناسب التقديم للوظائف والمشاريع.',
    price:3, time:'ساعات' },
  { id:'res-5', cat:'research', title:'التدقيق اللغوي والنحوي وتنسيق الأبحاث',
    desc:'مراجعة شاملة للأبحاث والرسائل من الأخطاء الإملائية والنحوية وضبط التنسيق الأكاديمي.',
    price:4, time:'24 ساعة', tags:['Proofreading','لغة','تنسيق'] },

  { id:'dat-1', cat:'data', title:'الترجمة الأكاديمية (عربي ↔ إنجليزي)',
    desc:'ترجمة نصوص أكاديمية وتقنية بدقة عالية مع الحفاظ على المعنى والصياغة.',
    price:4, time:'ساعات' },
  { id:'dat-2', cat:'data', title:'تحليل بيانات وجداول (Excel)',
    desc:'تنظيف الجداول وتحليلها واستخراج النتائج مع رسوم بيانية وتقارير.',
    price:6, time:'24 ساعة' },
  { id:'dat-3', cat:'data', title:'تفريغ المحاضرات الصوتية إلى نص',
    desc:'تحويل تسجيلات المحاضرات إلى نص منظم مع فقرات وعناوين واضحة.',
    price:3, time:'نفس اليوم' }
];

const ADDONS = [
  { id:'rush',    icon:'⚡', name:'تسليم مستعجل (أقل من 24 ساعة)', hint:'نبدأ العمل فور تأكيد الطلب', price:3 },
  { id:'explain', icon:'🎙️', name:'شرح صوتي/كتابي مفصل للمناقشة', hint:'ملخص مناقشة شامل جاهز للامتحان', price:2 },
  { id:'doc',     icon:'📄', name:'ملف توثيق Word مرافق للمشروع', hint:'توثيق منظم قابل للتسليم', price:4 }
];

const STATUS_FLOW = [
  { key:'received',    label:'تم استلام الطلب',          desc:'وصل طلبك وسُجّل في النظام بنجاح.' },
  { key:'in_progress', label:'قيد التنفيذ',              desc:'فريقنا يعمل على تنفيذ طلبك حالياً.' },
  { key:'ready',       label:'جاهز للمعاينة والتسليم',    desc:'الطلب جاهز — راجع المعاينة قبل الدفع.' },
  { key:'completed',   label:'مكتمل',                   desc:'تم التسليم الموثّق والدفع بنجاح.' }
];

const DEFAULT_PROMOS = [
  { code:'LIB1',    label:'مكتبة الهرم',   discount:10, commission:10 },
  { code:'LIB2',    label:'مكتبة الفؤاد',  discount:10, commission:10 },
  { code:'INJAZ10', label:'كود إنجاز العام', discount:10, commission:0  }
];

/* ---------------------------------------------------------------
   3) أدوات مساعدة
   --------------------------------------------------------------- */
const $  = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

const esc = (s='') => String(s).replace(/[&<>"']/g, c => (
  { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]
));
const money = (n) => CONFIG.CURRENCY + (Math.round(Number(n||0)*100)/100).toLocaleString('en-US');
const nowISO = () => new Date().toISOString();
/* يحوّل أي طابع زمني (ISO / Date / Firestore Timestamp) إلى Date */
const toDate = (v) => {
  if(v === null || v === undefined || v === '') return null;
  if(typeof v.toDate === 'function'){ try { return v.toDate(); } catch(e){} }
  if(v instanceof Date) return isNaN(v.getTime()) ? null : v;
  if(typeof v === 'object' && typeof v.seconds === 'number') return new Date(v.seconds * 1000);
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : d;
};
const fmtDate = (iso) => {
  const d = toDate(iso);
  if(!d) return '—';
  try { return d.toLocaleDateString('ar-EG',{ year:'numeric', month:'long', day:'numeric' }); }
  catch(e){ return d.toLocaleDateString(); }
};
const fmtDateTime = (iso) => {
  const d = toDate(iso);
  if(!d) return '—';
  try { return d.toLocaleString('ar-EG',{ dateStyle:'medium', timeStyle:'short' }); }
  catch(e){ return d.toLocaleString(); }
};
const normCode = (s='') => String(s||'').trim().toUpperCase().replace(/\s+/g,'');

function toast(msg, kind=''){
  const wrap = $('#toastWrap');
  const t = document.createElement('div');
  t.className = 'toast' + (kind ? ' toast--'+kind : '');
  t.textContent = msg;
  wrap.appendChild(t);
  setTimeout(()=>{ t.style.opacity='0'; t.style.transform='translateY(-10px)'; t.style.transition='.3s';
    setTimeout(()=>t.remove(),300); }, 2600);
}

async function copyText(text){
  try {
    if(navigator.clipboard && window.isSecureContext){ await navigator.clipboard.writeText(text); return true; }
  } catch(e){}
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly',''); 
    ta.style.cssText='position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy');
    ta.remove(); return ok;
  } catch(e){ return false; }
}

/* ---------------------------------------------------------------
   4) التخزين المحلي
   --------------------------------------------------------------- */
const LS = {
  orders: 'injaz.orders',
  config: 'injaz.config',
  gpa:    'injaz.gpa',
  prices: 'injaz.prices',
  dismissed: 'injaz.installDismissed'
};
function lsGet(key, fallback){
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch(e){ return fallback; }
}
function lsSet(key, value){
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch(e){ return false; }
}

let CONFIG_STATE = loadConfig();
function loadConfig(){
  const saved = lsGet(LS.config, {}) || {};
  const promos = Array.isArray(saved.promos) && saved.promos.length ? saved.promos : DEFAULT_PROMOS.slice();
  return {
    telegramToken   : saved.telegramToken   || CONFIG.TELEGRAM_BOT_TOKEN,
    telegramChatId  : saved.telegramChatId  || CONFIG.TELEGRAM_CHAT_ID,
    telegramUsername: saved.telegramUsername|| CONFIG.TELEGRAM_USERNAME,
    adminPin        : saved.adminPin        || CONFIG.ADMIN_PIN,
    promos
  };
}
function saveConfig(patch){
  CONFIG_STATE = Object.assign({}, CONFIG_STATE, patch);
  lsSet(LS.config, CONFIG_STATE);
}
const loadLocalOrders = () => lsGet(LS.orders, []) || [];
const getOrders   = () => state.orders.length ? state.orders : loadLocalOrders();
const setOrders   = (list) => { state.orders = list; lsSet(LS.orders, list); };
const findPromo   = (code) => CONFIG_STATE.promos.find(p => normCode(p.code) === normCode(code)) || null;
const getService  = (id) => SERVICES.find(s => s.id === id) || null;
const getCategory = (id) => CATEGORIES.find(c => c.id === id) || null;

/* السعر المعتمد للخدمة — يعتمد السعر المعدَّل من لوحة الإدارة إن وُجد */
const priceOf = (svc) => {
  if(!svc) return 0;
  const v = state.prices[svc.id];
  return (v === undefined || v === null || v === '') ? Number(svc.price) : Number(v);
};
/* الأرقام العربية الهندية للعدّادات */
const toArabicDigits = (n) => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
/* إجمالي الطلب: نص تفاوض للطلبات المخصصة، وإلا مبلغ رقمي */
const orderTotalLabel = (o) => (o && typeof o.totalPrice === 'string') ? o.totalPrice : money(o.total);

/* ---------------------------------------------------------------
   5) الحالة العامة
   --------------------------------------------------------------- */
const state = {
  route: 'services',
  category: 'all',
  order: { service:null, addons:new Set(), promo:null, total:0 },
  fb: null,            // جسر Firebase (null = غير متاح، يعمل التطبيق محلياً)
  fbReady: false,      // هل اكتمل تهيئة Firebase؟
  cloudOnline: false,  // هل تصل تحديثات Firestore لحظياً؟
  orders: [],          // الطلبات المدمجة (سحابة + محلية)
  adminUnsub: null,    // إلغاء الاشتراك في قائمة الطلبات (لوحة الإدارة)
  trackUnsub: null,    // إلغاء الاشتراك في تتبّع طلب واحد
  trackId: null,       // رقم الطلب المعروض حالياً في صفحة التتبّع
  prices: {},          // الأسعار المعدَّلة (تطغى على الأسعار الأساسية)
  priceUnsub: null,    // إلغاء الاشتراك في مستند الأسعار
  priceCloudOnline: false,
  pricesDirty: false,       // هل توجد تعديلات أسعار لم تُحفظ بعد؟
  priceDocExists: false,    // هل يوجد مستند أسعار على Firestore؟
  adminPanel: 'orders' // التبويب النشط في لوحة الإدارة
};

/* ---------------------------------------------------------------
   5.5) مزامنة Firebase Firestore — سحابة لحظية + بديل محلي
   --------------------------------------------------------------- */
const FB_MODULE = './firebase.js';

/* تهيئة Firebase عبر وحدة ES مستقلة — الفشل هنا لا يوقف التطبيق */
async function initFirebase(){
  if(state.fb) return state.fb;
  try{
    const mod = await import(FB_MODULE);
    state.fb = mod;
    state.fbReady = true;
    return mod;
  }catch(e){
    console.warn('[INJAZ] تعذّر تحميل Firebase — يعمل التطبيق بالتخزين المحلي فقط.', e);
    state.fb = null;
    state.fbReady = false;
    return null;
  }
}

/* بيانات الطلب كما تُخزَّن في Firestore */
function firestorePayload(order, isNew){
  const fb = state.fb;
  const payload = {
    id: order.id,
    orderType: order.orderType || 'standard',
    serviceId: order.serviceId,
    serviceTitle: order.serviceTitle,
    serviceName: order.serviceName || order.serviceTitle,
    totalPrice: (order.totalPrice !== undefined && order.totalPrice !== null) ? order.totalPrice : order.total,
    categoryId: order.categoryId,
    categoryTitle: order.categoryTitle,
    basePrice: order.basePrice,
    deliveryTime: order.deliveryTime,
    addons: order.addons || [],
    promoCode: order.promoCode || null,
    promoLabel: order.promoLabel || null,
    promoDiscount: order.promoDiscount || 0,
    commissionRate: order.commissionRate || 0,
    commission: order.commission || 0,
    total: order.total,
    name: order.name,
    university: order.university,
    major: order.major || null,
    telegram: order.telegram,
    details: order.details,
    payment: order.payment,
    paymentLabel: order.paymentLabel,
    status: order.status,
    statusNote: order.statusNote || '',
    attachmentsCount: order.attachmentsCount || 0,
    attachments: (order.attachments || []).map(a => ({
      name: a.name || '', size: Number(a.size) || 0, type: a.type || ''
    })),
    history: order.history || [],
    updatedAt: fb ? fb.serverTimestamp() : null
  };
  if(isNew) payload.createdAt = fb ? fb.serverTimestamp() : order.createdAt;
  return payload;
}

/* حفظ طلب جديد في مجموعة orders بمعرّفه INJ-XXXX */
async function saveOrderToCloud(order){
  const fb = state.fb;
  if(!fb) return { ok:false, reason:'no-firebase' };
  try{
    await Promise.race([
      fb.setDoc(fb.doc(fb.db, fb.ORDERS, order.id), firestorePayload(order, true)),
      new Promise((_, rej)=> setTimeout(()=> rej(new Error('timeout')), 6000))
    ]);
    state.cloudOnline = true;
    return { ok:true };
  }catch(e){
    console.warn('[INJAZ] تعذّرت مزامنة الطلب مع Firestore.', e);
    return { ok:false, reason:String((e && e.message) || e) };
  }
}

/* تحديث حالة طلب في Firestore */
async function updateOrderInCloud(order){
  const fb = state.fb;
  if(!fb) return { ok:false, reason:'no-firebase' };
  const patch = {
    status: order.status,
    statusNote: order.statusNote || '',
    history: order.history || [],
    updatedAt: fb.serverTimestamp()
  };
  try{
    await fb.updateDoc(fb.doc(fb.db, fb.ORDERS, order.id), patch);
    return { ok:true };
  }catch(e){
    /* إن لم يوجد المستند بعد (طلب محلي) ننشئه بالدمج */
    try{
      await fb.setDoc(fb.doc(fb.db, fb.ORDERS, order.id), firestorePayload(order, false), { merge:true });
      return { ok:true };
    }catch(e2){
      console.warn('[INJAZ] تعذّر تحديث حالة الطلب في Firestore.', e2);
      return { ok:false, reason:String((e2 && e2.message) || e2) };
    }
  }
}

/* ---------------------------------------------------------------
   الأسعار — مستند service_prices على Firestore مع بديل محلي
   --------------------------------------------------------------- */
const PRICES_COLLECTION = 'service_prices';
const PRICES_DOC = 'all';

const loadLocalPrices = () => lsGet(LS.prices, {}) || {};

/* قراءة الأسعار لحظياً — تنعكس على جميع الزوّار فوراً */
function subscribePrices(){
  const fb = state.fb;
  if(!fb || state.priceUnsub) return;
  try{
    state.priceUnsub = fb.onSnapshot(
      fb.doc(fb.db, PRICES_COLLECTION, PRICES_DOC),
      snap => {
        state.priceDocExists = snap.exists();
        if(!snap.exists()){ updatePriceBadges(); return; }
        const data = snap.data() || {};
        state.prices = data.prices || {};
        lsSet(LS.prices, state.prices);
        state.priceCloudOnline = true;
        updatePriceBadges();
        if(state.route === 'services') renderServices();
        if(state.route === 'amal' && !state.pricesDirty) renderAdminPrices();
      },
      err => {
        console.warn('[INJAZ] تعذّر قراءة الأسعار من Firestore.', err);
        state.priceCloudOnline = false;
        updatePriceBadges();
      }
    );
  }catch(e){ console.warn('[INJAZ] خطأ في قراءة الأسعار:', e); }
}

/* حفظ الأسعار في Firestore + localStorage */
async function savePricesToCloud(prices){
  const fb = state.fb;
  state.prices = prices || {};
  lsSet(LS.prices, state.prices);
  updatePriceBadges();
  if(state.route === 'services') renderServices();
  if(!fb) return { ok:false, reason:'local-only' };
  try{
    await fb.setDoc(
      fb.doc(fb.db, PRICES_COLLECTION, PRICES_DOC),
      { prices: state.prices, updatedAt: fb.serverTimestamp() },
      { merge:true }
    );
    state.priceCloudOnline = true;
    updatePriceBadges();
    return { ok:true };
  }catch(e){
    console.warn('[INJAZ] تعذّر حفظ الأسعار في Firestore.', e);
    return { ok:false, reason:String((e && e.message) || e) };
  }
}

function updatePriceBadges(){
  const el = $('#priceSyncBadge');
  if(!el) return;
  if(!state.fb){ el.dataset.state='local'; el.textContent='● محلي فقط'; }
  else if(state.priceDocExists && state.priceCloudOnline){ el.dataset.state='online'; el.textContent='● متزامن مع Firestore'; }
  else if(state.priceDocExists){ el.dataset.state='connecting'; el.textContent='● جارٍ المزامنة…'; }
  else { el.dataset.state='local'; el.textContent='● الأسعار أصلية — لا تعديلات'; }
}
/* دمج الطلبات السحابية مع المحلية — السحابية تتقدّم دائماً */
function mergeOrders(cloud){
  const map = new Map();
  loadLocalOrders().forEach(o => { if(o && o.id) map.set(o.id, o); });
  (cloud || []).forEach(o => {
    if(!o || !o.id) return;
    const prev = map.get(o.id) || {};
    const merged = Object.assign({}, prev, o, { id:o.id });
    const d = toDate(o.createdAt);
    if(d) merged.createdAt = d.toISOString();
    map.set(o.id, merged);
  });
  const list = Array.from(map.values());
  list.sort((a,b)=>{
    const ta = toDate(a.createdAt) ? toDate(a.createdAt).getTime() : 0;
    const tb = toDate(b.createdAt) ? toDate(b.createdAt).getTime() : 0;
    return tb - ta;
  });
  return list;
}

function findOrderById(id){
  const key = String(id || '').trim().toUpperCase();
  return state.orders.find(o => String(o.id).toUpperCase() === key) || null;
}

/* لوحة الإدارة: اشتراك لحظي في كل الطلبات (createdAt تنازلي) */
function subscribeAdminOrders(){
  if(state.adminUnsub) return;
  const fb = state.fb;
  if(!fb) return;
  try{
    state.adminUnsub = fb.onSnapshot(
      fb.query(fb.collection(fb.db, fb.ORDERS), fb.orderBy('createdAt','desc')),
      snap => {
        state.cloudOnline = true;
        const cloud = snap.docs.map(d => Object.assign({}, d.data(), { id:d.id }));
        state.orders = mergeOrders(cloud);
        lsSet(LS.orders, state.orders);
        renderAdmin();
        renderMyOrders();
      },
      err => {
        console.warn('[INJAZ] تعذّر الاشتراك في Firestore — الاعتماد على البيانات المحلية.', err);
        state.cloudOnline = false;
        renderAdmin();
      }
    );
  }catch(e){ console.warn('[INJAZ] خطأ في الاشتراك:', e); }
}

function unsubscribeAdminOrders(){
  if(state.adminUnsub){ try{ state.adminUnsub(); }catch(e){} state.adminUnsub = null; }
}

/* صفحة التتبّع: اشتراك لحظي في مستند الطلب الواحد */
function subscribeOrderDoc(orderId){
  if(state.trackUnsub){ try{ state.trackUnsub(); }catch(e){} state.trackUnsub = null; }
  const fb = state.fb;
  if(!fb || !orderId) return;
  try{
    state.trackUnsub = fb.onSnapshot(
      fb.doc(fb.db, fb.ORDERS, orderId),
      snap => {
        if(!snap.exists()) return;           /* لا يوجد في السحابة — يبقى البديل المحلي */
        state.cloudOnline = true;
        const data = Object.assign({}, snap.data(), { id:snap.id });
        const d = toDate(data.createdAt);
        if(d) data.createdAt = d.toISOString();
        state.orders = mergeOrders([data]);
        lsSet(LS.orders, state.orders);
        if(state.route === 'track' && state.trackId === orderId) renderTrackCard(findOrderById(orderId));
        renderMyOrders();
      },
      err => console.warn('[INJAZ] تعذّر الاستماع لبيانات الطلب:', err)
    );
  }catch(e){ console.warn('[INJAZ] خطأ في الاستماع:', e); }
}

function unsubscribeOrderDoc(){
  if(state.trackUnsub){ try{ state.trackUnsub(); }catch(e){} state.trackUnsub = null; }
}

/* ===============================================================
   6) التوجيه (Routing) — hash + مسار /amal
   =============================================================== */
const ROUTES = ['services','track','tools','amal'];
const PUBLIC_ROUTES = ['services','track','tools'];

function detectRoute(){
  const h = (location.hash || '').replace(/^#\/?/,'').split('?')[0].toLowerCase();
  if(ROUTES.includes(h)) return h;
  if(/\/amal\/?$/.test(location.pathname)) return 'amal';
  return 'services';
}

let adminUnlocked = false;

function navigate(route, replace=false){
  const hash = '#/' + route;
  if(location.hash !== hash){
    if(replace) location.replace(hash); else location.hash = hash;
  }
  renderRoute();
}

function renderRoute(){
  const route = detectRoute();
  const isAdmin = route === 'amal';

  // إخفاء/إظهار العروض
  ['services','track','tools','admin'].forEach(id=>{
    const el = document.getElementById('view-'+id);
    if(el) el.hidden = (id === 'admin') ? !isAdmin : (id !== route);
  });

  // تفعيل عنصر التنقل
  $$('.nav-item').forEach(b=>{
    const on = b.dataset.route === route;
    b.classList.toggle('is-active', on);
    if(on) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');
  });

  // إخفاء شريط التنقل السفلي في وضع الإدارة
  $('#bottomNav').hidden = isAdmin;
  $('#appHeader').hidden = isAdmin;

  state.route = route;

  if(isAdmin){
    unsubscribeOrderDoc();
    if(adminUnlocked){ renderAdmin(); subscribeAdminOrders(); }
    else { openPin(); }
    window.scrollTo({top:0,behavior:'smooth'});
    return;
  }

  /* خارج لوحة الإدارة نوقف اشتراك الطلبات العامة */
  unsubscribeAdminOrders();

  if(route === 'services'){ renderServices(); unsubscribeOrderDoc(); }
  if(route === 'track')    renderTrack();
  if(route === 'tools'){ renderTools(); unsubscribeOrderDoc(); }
  window.scrollTo({top:0,behavior:'smooth'});
}

window.addEventListener('hashchange', renderRoute);

/* ===============================================================
   7) عرض الخدمات
   =============================================================== */
function renderTabs(){
  $('#catTabs').innerHTML = CATEGORIES.map(c =>
    `<button class="tab ${c.id===state.category?'is-active':''}" role="tab"
        aria-selected="${c.id===state.category}" data-cat="${c.id}" type="button">
        <span aria-hidden="true">${c.icon}</span> ${esc(c.title)}
      </button>`
  ).join('');
  $$('#catTabs .tab').forEach(b => b.addEventListener('click', ()=>{
    state.category = b.dataset.cat;
    renderTabs(); renderServices();
    $('#servicesGrid').scrollIntoView({behavior:'smooth', block:'start'});
  }));
}

function renderServices(){
  renderTabs();
  const isAll = state.category === 'all';
  const list = isAll ? SERVICES.slice() : SERVICES.filter(s => s.cat === state.category);
  const cnt = $('#heroServiceCount');
  if(cnt) cnt.textContent = '+' + toArabicDigits(SERVICES.length);
  $('#servicesGrid').innerHTML = list.map(s => `
    <article class="svc">
      ${s.tags ? `<div class="svc__tags">${s.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>` : ''}
      <h4 class="svc__title">${esc(s.title)}</h4>
      <p class="svc__desc">${esc(s.desc)}</p>
      <div class="svc__meta">
        ${isAll ? `<span class="chip chip--cat">${esc((getCategory(s.cat)||{}).title||'')}</span>` : ''}
        <span class="chip">⏱ ${esc(s.time)}</span>
        <span class="chip chip--time">تسليم مضمون</span>
      </div>
      <div class="svc__foot">
        <span class="price">${money(priceOf(s))}</span>
        <button class="btn btn--gold btn--sm" type="button" data-order="${s.id}">اطلب الخدمة</button>
      </div>
    </article>`
  ).join('');
  $$('#servicesGrid [data-order]').forEach(b =>
    b.addEventListener('click', () => openOrderModal(b.dataset.order)));
}

/* ===============================================================
   8) نافذة الطلب + حاسبة السعر
   =============================================================== */
function openOrderModal(serviceId){
  const svc = getService(serviceId);
  if(!svc) return;
  showModalView('om', 'form');
  state.order = { service: svc, addons:new Set(), promo:null };
  const cat = getCategory(svc.cat);

  $('#omServiceName').textContent = cat ? cat.title : '';
  $('#omPicked').innerHTML = `
    <div>
      <div class="svc-picked__t">${esc(svc.title)}</div>
      <div class="svc-picked__m">⏱ ${esc(svc.time)} · السعر الأساسي ${money(priceOf(svc))}</div>
    </div>
    <div class="svc-picked__p">${money(priceOf(svc))}</div>`;

  $('#omAddons').innerHTML = ADDONS.map(a => `
    <label class="addon" data-addon="${a.id}">
      <input type="checkbox" value="${a.id}" aria-label="${esc(a.name)}">
      <span class="addon__ico" aria-hidden="true">${a.icon}</span>
      <span class="addon__txt">
        <span class="addon__name">${esc(a.name)}</span><br>
        <span class="addon__hint">${esc(a.hint)}</span>
      </span>
      <span class="addon__price">+${money(a.price)}</span>
    </label>`).join('');

  $$('#omAddons input').forEach(cb => cb.addEventListener('change', ()=>{
    const id = cb.value;
    if(cb.checked) state.order.addons.add(id); else state.order.addons.delete(id);
    cb.closest('.addon').classList.toggle('is-on', cb.checked);
    calcTotal();
  }));

  $('#omPromo').value = '';
  $('#omPromoMsg').textContent = '';
  $('#omPromoMsg').className = 'om-promo-msg';
  $('#omName').value=''; $('#omUni').value=''; $('#omTg').value=''; $('#omDetails').value='';
  $('#omPay').value = 'sham';

  $('#orderModal').dataset.mode = 'form';
  $('#orderModal').hidden = false;
  document.body.style.overflow = 'hidden';
  calcTotal();
}

function closeModal(){
  $('#orderModal').hidden = true;
  document.body.style.overflow = '';
}

function calcTotal(){
  const svc = state.order.service;
  if(!svc) return;
  const addonsTotal = ADDONS.filter(a=>state.order.addons.has(a.id)).reduce((s,a)=>s+a.price,0);
  const sub = priceOf(svc) + addonsTotal;
  const promo = state.order.promo;
  const discount = promo ? sub * (Number(promo.discount)||0) / 100 : 0;
  const total = Math.max(0, sub - discount);
  state.order.total = Math.round(total*100)/100;

  let html = money(state.order.total);
  if(discount > 0){
    html += ` <span style="font-size:.72rem;color:var(--sage);opacity:.8">
      (خصم ${promo.discount}% — ${money(discount)})</span>`;
  }
  $('#omTotal').innerHTML = html;
}

function applyPromo(){
  const raw = $('#omPromo').value;
  const msg = $('#omPromoMsg');
  if(!raw.trim()){ state.order.promo=null; msg.textContent=''; msg.className='om-promo-msg'; calcTotal(); return; }
  const promo = findPromo(raw);
  if(!promo){
    state.order.promo = null;
    msg.textContent = '⚠️ كود غير صالح — تحقّق من الكود أو تواصل مع المكتبة.';
    msg.className = 'om-promo-msg err';
  } else {
    state.order.promo = { code: promo.code, label: promo.label, discount: promo.discount, commission: promo.commission||0 };
    msg.textContent = `✅ تم تطبيق كود ${promo.code} (${promo.label}) — خصم ${promo.discount}%`;
    msg.className = 'om-promo-msg ok';
  }
  calcTotal();
}

/* ---- إنشاء الطلب ---- */
function generateOrderId(existing){
  const taken = new Set(existing.map(o=>o.id));
  let id;
  do { id = 'INJ-' + String(Math.floor(1000 + Math.random()*9000)); } while(taken.has(id));
  return id;
}

async function submitOrder(){
  const svc = state.order.service;
  const name = $('#omName').value.trim();
  const uni = $('#omUni').value.trim();
  const tg  = $('#omTg').value.trim();
  const det = $('#omDetails').value.trim();

  if(!name || !uni || !tg || !det){
    toast('يرجى تعبئة جميع الحقول المطلوبة *','err');
    const firstMissing = !name ? '#omName' : !uni ? '#omUni' : !tg ? '#omTg' : '#omDetails';
    $(firstMissing).focus();
    return;
  }
  if(!/^@?[A-Za-z0-9_]{4,32}$/.test(tg)){
    toast('اسم المستخدم في تيليغرام غير صالح (مثال: @username)','err');
    $('#omTg').focus(); return;
  }

  const orders = getOrders();
  const addons = ADDONS.filter(a=>state.order.addons.has(a.id))
                       .map(a=>({ id:a.id, name:a.name, price:a.price }));
  const promo = state.order.promo;
  const payment = $('#omPay').value;
  const payLabel = payment === 'sham' ? 'شام كاش (Sham Cash)' : 'حوالة محلية — الهرم / الفؤاد';

  const files = (attachments.om || []).slice();

  const order = {
    id: generateOrderId(orders),
    createdAt: nowISO(),
    attachmentsCount: files.length,
    attachments: files.map(f => ({ name:f.name, size:f.size, type:f.type })),
    serviceId: svc.id,
    serviceTitle: svc.title,
    categoryId: svc.cat,
    categoryTitle: (getCategory(svc.cat)||{}).title || '',
    basePrice: priceOf(svc),
    deliveryTime: svc.time,
    addons,
    promoCode: promo ? promo.code : null,
    promoLabel: promo ? promo.label : null,
    promoDiscount: promo ? promo.discount : 0,
    commissionRate: promo ? (promo.commission||0) : 0,
    commission: promo ? Math.round(state.order.total * (promo.commission||0) / 100 * 100)/100 : 0,
    total: state.order.total,
    name, university: uni, telegram: tg.startsWith('@') ? tg : '@'+tg,
    details: det, payment, paymentLabel: payLabel,
    status: 'received',
    statusNote: '',
    history: [{ status:'received', at: nowISO() }]
  };

  orders.unshift(order);
  setOrders(orders);

  /* 1) حفظ الطلب على Firestore — 2) رسالة تيليغرام — 3) إرفاق الملفات */
  showUploadProgress('om', files.length
    ? 'جاري رفع المرفقات وإرسال الطلب... 0/' + files.length
    : 'جاري إرسال الطلب...');
  const cloud = await saveOrderToCloud(order);
  const sent  = await sendToTelegram(order);
  const filesResult = files.length
    ? await sendFilesToTelegram(order, files,
        (i,total) => showUploadProgress('om','جاري رفع المرفقات وإرسال الطلب... ' + i + '/' + total))
    : { sent:0, failed:0, skipped:true, reason:'none' };
  hideUploadProgress('om');

  showSuccess(order, sent, cloud, filesResult);
  attachments.om = [];
  renderFileList('om');
  renderMyOrders();
}

function showSuccess(order, sent, cloud, files){
  const user = CONFIG_STATE.telegramUsername || CONFIG.TELEGRAM_USERNAME;
  const modal = $('#orderModal');
  const panel = $('#omSuccess');
  panel.innerHTML = `
    <div class="modal__body">
      <div class="success">
        <div class="success__icon">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>
        </div>
        <h3 class="success__title">تم استلام طلبك بنجاح</h3>
        <p class="success__sub">${esc(order.name)} — ${esc(order.serviceTitle)}</p>
        <div class="success__id">${esc(order.id)}</div>
        <p class="success__sub">
          إجمالي المبلغ: <b style="color:var(--gold)">${money(order.total)}</b> —
          ${esc(order.paymentLabel)}
        </p>
        ${sent.sent
          ? '<p class="success__sub" style="color:var(--ok)">✔ أُرسل تفاصيل الطلب إلى تيليغرام.</p>'
          : '<p class="success__sub" style="opacity:.65">ℹ︎ سيصلك تأكيد الطلب عبر تيليغرام بعد مراجعة الطلب.</p>'}
        ${cloud && cloud.ok
          ? '<p class="success__sub" style="color:var(--ok)">✔ تمت مزامنة الطلب مع قاعدة بيانات Firestore.</p>'
          : '<p class="success__sub" style="opacity:.6">ℹ︎ حُفظ الطلب على هذا الجهاز — ستتم المزامنة تلقائياً عند توفّر الاتصال.</p>'}
        ${files && files.sent > 0 ? '<p class="success__sub" style="color:var(--ok)">✔ تم إرسال ' + files.sent + ' مرفق إلى تيليغرام.</p>' : ''}
        ${files && files.failed > 0 ? '<p class="success__sub" style="color:var(--warn)">⚠︎ تعذّر إرسال ' + files.failed + ' مرفق — الطلب مُسجّل بنجاح وسيتواصل معك تيليغرام.</p>' : ''}
        ${files && files.skipped && files.reason === 'not-configured' ? '<p class="success__sub" style="opacity:.6">ℹ︎ لم تُرفع المرفقات — لم يُضبط بوت تيليغرام بعد.</p>' : ''}
        <div class="success__actions">
          <button class="btn btn--ghost" type="button" id="copyOrderId">📋 نسخ رقم الطلب</button>
          <a class="btn btn--gold" href="https://t.me/${esc(String(user).replace(/^@/,''))}"
             target="_blank" rel="noopener">متابعة عبر تيليغرام</a>
          <button class="btn btn--quiet" type="button" data-close="1">إغلاق</button>
        </div>
      </div>
    </div>`;
  showModalView('om', 'success');

  const copyBtn = $('#copyOrderId');
  if(copyBtn) copyBtn.addEventListener('click', async ()=>{
    const ok = await copyText(order.id);
    toast(ok ? 'تم نسخ رقم الطلب ✓' : 'تعذّر النسخ', ok ? 'ok' : 'err');
  });
  $$('[data-close="1"]', panel).forEach(b=>b.addEventListener('click', closeModal));
}

/* ---- تيليغرام ---- */
function buildTelegramMessage(o){
  const lines = [];
  lines.push('🟢 <b>طلب جديد — إنجاز | INJAZ</b>');
  lines.push('');
  lines.push('🔖 <b>رقم الطلب:</b> ' + esc(o.id));
  lines.push('🧩 <b>الخدمة:</b> ' + esc(o.serviceTitle));
  if(o.categoryTitle) lines.push('📂 <b>التصنيف:</b> ' + esc(o.categoryTitle));
  lines.push('⏱ <b>مدة التسليم:</b> ' + esc(o.deliveryTime));
  lines.push('');
  lines.push('💵 <b>السعر الأساسي:</b> ' + money(o.basePrice));
  if(o.addons.length){
    lines.push('➕ <b>الإضافات:</b>');
    o.addons.forEach(a=>lines.push('   • ' + esc(a.name) + ' (+' + money(a.price) + ')'));
  }
  if(o.promoCode){
    lines.push('🎟 <b>كود المكتبة:</b> ' + esc(o.promoCode) + ' — ' + esc(o.promoLabel||'') +
               ' (خصم ' + o.promoDiscount + '%)');
  }
  lines.push('💰 <b>الإجمالي:</b> ' + money(o.total));
  lines.push('🏦 <b>طريقة الدفع:</b> ' + esc(o.paymentLabel));
  lines.push('');
  lines.push('👤 <b>الطالب:</b> ' + esc(o.name));
  lines.push('🏫 <b>الجامعة/الكلية:</b> ' + esc(o.university));
  lines.push('✈️ <b>تيليغرام:</b> ' + esc(o.telegram));
  lines.push('');
  lines.push('📝 <b>تفاصيل المشروع:</b>');
  lines.push(esc(o.details));
  lines.push('');
  lines.push('🕒 ' + fmtDateTime(o.createdAt));
  return lines.join('\n');
}

async function sendToTelegram(order){
  const token = CONFIG_STATE.telegramToken;
  const chat  = CONFIG_STATE.telegramChatId;
  if(!token || !chat || token === 'YOUR_BOT_TOKEN' || chat === 'YOUR_CHAT_ID'){
    return { sent:false, reason:'not-configured' };
  }
  const text = order.orderType === 'custom' ? buildCustomTelegramMessage(order) : buildTelegramMessage(order);
  const url = 'https://api.telegram.org/bot' + token + '/sendMessage?chat_id=' +
              encodeURIComponent(chat) + '&parse_mode=HTML&text=' + encodeURIComponent(text);
  const ctl = new AbortController();
  const timer = setTimeout(()=>ctl.abort(), 8000);
  try{
    const res = await fetch(url, { method:'GET', mode:'cors', cache:'no-store', signal: ctl.signal });
    const data = await res.json().catch(()=>null);
    clearTimeout(timer);
    return { sent: !!(data && data.ok), reason: data && data.ok ? '' : (data && data.description) || 'error' };
  }catch(e){
    clearTimeout(timer);
    return { sent:false, reason:'network' };
  }
}


/* ===============================================================
   8.3) التبديل بين نموذج الطلب وبطاقة التأكيد
   ---------------------------------------------------------------
   تبقى النماذج في مكانها (مع كل مستمعيها) ونخفيها فقط عند التأكيد،   فيمكن للطالب إرسال أكثر من طلب دون إعادة تحميل الصفحة. */
function showModalView(prefix, mode){
  const form = document.getElementById(prefix === 'cm' ? 'cmView' : 'omView');
  const succ = document.getElementById(prefix === 'cm' ? 'cmSuccess' : 'omSuccess');
  if(form) form.hidden = (mode !== 'form');
  if(succ){
    succ.hidden = (mode !== 'success');
    if(mode === 'form') succ.innerHTML = '';
  }
}

/* ===============================================================
   8.4) المرفقات — اختيار الملفات وإرسالها مباشرة إلى تيليغرام
   =============================================================== */
const MAX_FILE_MB = 20;

/* الملفات المختارة لكل نموذج: { om: طلب قياسي , cm: طلب مخصص } */
const attachments = { om:[], cm:[] };

const fileSizeLabel = (bytes) => {
  const b = Number(bytes) || 0;
  if(b < 1024) return b + ' B';
  if(b < 1048576) return (b/1024).toFixed(1) + ' KB';
  return (b/1048576).toFixed(2) + ' MB';
};

const fileIcon = (type, name) => {
  const t = String(type||'');
  const n = String(name||'').toLowerCase();
  if(t.startsWith('image/')) return '🖼️';
  if(t === 'application/pdf' || n.endsWith('.pdf')) return '📕';
  if(t.includes('word') || n.endsWith('.doc') || n.endsWith('.docx')) return '📘';
  if(t.includes('zip') || n.endsWith('.zip')) return '🗜️';
  return '📄';
};

const shortFileName = (name) => {
  const n = String(name||'');
  return n.length > 40 ? n.slice(0, 22) + '…' + n.slice(-14) : n;
};

/* رسم قائمة الملفات المختارة */
function renderFileList(prefix){
  const box = document.getElementById(prefix + 'FileList');
  if(!box) return;
  const list = attachments[prefix] || [];
  if(!list.length){ box.innerHTML = ''; box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = list.map((f,i)=>{
    return '<li class="file-item">'
      + '<span class="file-item__ico" aria-hidden="true">' + fileIcon(f.type, f.name) + '</span>'
      + '<span class="file-item__meta">'
      + '<span class="file-item__name" title="' + esc(f.name) + '">' + esc(shortFileName(f.name)) + '</span>'
      + '<span class="file-item__size">' + fileSizeLabel(f.size) + '</span>'
      + '</span>'
      + '<button class="file-item__del" type="button" data-remove-file="' + prefix + ':' + i + '" aria-label="إزالة الملف">✕</button>'
      + '</li>';
  }).join('');
}

/* ربط منطقة السحب والإفلات */
function bindDropzone(prefix){
  const dz = document.getElementById(prefix + 'Dropzone');
  const input = document.getElementById(prefix + 'Files');
  const list = document.getElementById(prefix + 'FileList');
  if(!dz || !input) return;

  const addFiles = (fileList) => {
    const incoming = Array.from(fileList || []);
    const accepted = [];
    incoming.forEach(f => {
      if(f.size > MAX_FILE_MB * 1024 * 1024){
        toast('«' + shortFileName(f.name) + '» يتجاوز 20 ميغابايت — تم تجاهله','err');
        return;
      }
      accepted.push(f);
    });
    attachments[prefix] = (attachments[prefix] || []).concat(accepted);
    renderFileList(prefix);
    if(accepted.length) toast('تمت إضافة ' + accepted.length + ' ملف','ok');
  };

  input.addEventListener('change', e => { addFiles(e.target.files); input.value = ''; });

  dz.addEventListener('click', () => input.click());
  dz.addEventListener('keydown', e => {
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); input.click(); }
  });
  ['dragenter','dragover'].forEach(ev => dz.addEventListener(ev, e => {
    e.preventDefault(); e.stopPropagation(); dz.classList.add('is-drag');
  }));
  ['dragleave','drop'].forEach(ev => dz.addEventListener(ev, e => {
    e.preventDefault(); e.stopPropagation(); dz.classList.remove('is-drag');
  }));
  dz.addEventListener('drop', e => {
    if(e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files);
  });

  if(list){
    list.addEventListener('click', e => {
      const btn = e.target.closest('[data-remove-file]');
      if(!btn) return;
      const parts = String(btn.dataset.removeFile || '').split(':');
      const p = parts[0], idx = Number(parts[1]);
      if(!attachments[p]) return;
      attachments[p].splice(idx, 1);
      renderFileList(p);
    });
  }
}

/* مؤشّر تقدّم الرفع */
function showUploadProgress(prefix, text){
  const el = document.getElementById(prefix + 'Progress');
  if(el){ el.hidden = false; el.textContent = text; }
  const btn = document.getElementById(prefix + 'Submit');
  if(btn && !btn.dataset.label) btn.dataset.label = btn.textContent;
  if(btn){ btn.disabled = true; btn.textContent = 'جارٍ الإرسال…'; }
}
function hideUploadProgress(prefix){
  const el = document.getElementById(prefix + 'Progress');
  if(el){ el.hidden = true; el.textContent = ''; }
  const btn = document.getElementById(prefix + 'Submit');
  if(btn){
    btn.disabled = false;
    if(btn.dataset.label) btn.textContent = btn.dataset.label;
  }
}

/* إرسال المرفقات مباشرة إلى تيليغرام عبر sendDocument / sendPhoto */
async function sendFilesToTelegram(order, files, onProgress){
  const result = { sent:0, failed:0, skipped:true, reason:'none', errors:[] };
  if(!files || !files.length) return result;

  const token = CONFIG_STATE.telegramToken;
  const chatId = CONFIG_STATE.telegramChatId;
  if(!token || !chatId || token === 'YOUR_BOT_TOKEN' || chatId === 'YOUR_CHAT_ID'){
    result.reason = 'not-configured';
    return result;
  }
  result.skipped = false;

  const caption = '📎 مرفق للطلب رقم: #' + order.id;
  const apiBase = 'https://api.telegram.org/bot' + token;

  for(let i = 0; i < files.length; i++){
    if(onProgress) onProgress(i + 1, files.length, files[i].name);
    const file = files[i];
    const isImage = String(file.type || '').startsWith('image/');

    /* الصور: sendPhoto أولاً ثم sendDocument كبديل — وبقية الملفات: sendDocument */
    const attempts = isImage
      ? [{ url: apiBase + '/sendPhoto', field:'photo' },
         { url: apiBase + '/sendDocument', field:'document' }]
      : [{ url: apiBase + '/sendDocument', field:'document' }];

    let uploaded = false;
    let lastError = '';

    for(const attempt of attempts){
      try{
        const formData = new FormData();
        formData.append('chat_id', chatId);
        formData.append(attempt.field, file, file.name);
        formData.append('caption', caption);

        /* لا نضبط headers — المتصفح يضبط multipart/form-data مع الحد الفاصل */
        const response = await fetch(attempt.url, { method:'POST', body: formData });
        const resData = await response.json().catch(()=> null);

        if(resData && resData.ok){
          uploaded = true;
          break;
        }

        lastError = (resData && resData.description) || ('HTTP ' + response.status);
        console.warn('[INJAZ] فشل ' + attempt.field + ' للملف ' + file.name + ': ' + lastError);
        if(attempt === attempts[attempts.length - 1]){
          alert('خطأ في رفع المرفق: ' + lastError);
        }
      }catch(e){
        lastError = String((e && e.message) || e);
        console.warn('[INJAZ] استثناء أثناء رفع ' + file.name + ': ' + lastError);
        if(attempt === attempts[attempts.length - 1]){
          alert('خطأ في رفع المرفق: ' + lastError);
        }
      }
    }

    if(uploaded) result.sent++;
    else { result.failed++; result.errors.push(file.name + ' — ' + lastError); }
  }

  return result;
}

/* ===============================================================
   8.5) طلب خدمة مخصصة (تفاوض مباشر عبر تيليغرام)
   =============================================================== */
function openCustomModal(){
  showModalView('cm', 'form');
  $('#cmName').value = '';
  $('#cmMajor').value = '';
  $('#cmTg').value = '';
  $('#cmPromo').value = '';
  $('#cmDetails').value = '';
  $('#cmPromoMsg').textContent = '';
  $('#cmPromoMsg').className = 'om-promo-msg';
  $('#customModal').hidden = false;
  document.body.style.overflow = 'hidden';
  setTimeout(()=>$('#cmName').focus(), 80);
}

function buildCustomTelegramMessage(o){
  const lines = [];
  lines.push('🟡 <b>طلب خدمة مخصصة (تفاوض) — إنجاز | INJAZ</b>');
  lines.push('');
  lines.push('🔖 <b>رقم الطلب:</b> ' + esc(o.id));
  lines.push('🧩 <b>الخدمة:</b> ' + esc(o.serviceName));
  lines.push('💬 <b>السعر:</b> يُحدد بالتفاوض المباشر عبر تيليغرام');
  if(o.promoCode) lines.push('🎟 <b>كود المكتبة:</b> ' + esc(o.promoCode) + ' — ' + esc(o.promoLabel||''));
  lines.push('');
  lines.push('👤 <b>الطالب:</b> ' + esc(o.name));
  lines.push('🎓 <b>الكلية والتخصص:</b> ' + esc(o.major || o.university));
  lines.push('✈️ <b>تيليغرام:</b> ' + esc(o.telegram));
  lines.push('');
  lines.push('📝 <b>تفاصيل الطلب:</b>');
  lines.push(esc(o.details));
  lines.push('');
  lines.push('🕒 ' + fmtDateTime(o.createdAt));
  return lines.join('\n');
}

async function submitCustomRequest(){
  const name    = $('#cmName').value.trim();
  const major   = $('#cmMajor').value.trim();
  const tg      = $('#cmTg').value.trim();
  const details = $('#cmDetails').value.trim();
  const promoCode = normCode($('#cmPromo').value);

  if(!name || !major || !tg){
    toast('يرجى تعبئة الاسم والكلية ومعرّف تيليغرام *','err');
    (!name ? '#cmName' : !major ? '#cmMajor' : '#cmTg').split('').forEach(()=>{});
    $(!name ? '#cmName' : !major ? '#cmMajor' : '#cmTg').focus();
    return;
  }
  if(!/^@?[A-Za-z0-9_]{4,32}$/.test(tg)){
    toast('معرّف تيليغرام غير صالح (مثال: @username)','err');
    $('#cmTg').focus(); return;
  }

  const promo = promoCode ? findPromo(promoCode) : null;
  const msg = $('#cmPromoMsg');
  if(promoCode && !promo){
    msg.textContent = '⚠️ كود غير صالح — سيُهمَل في هذا الطلب.';
    msg.className = 'om-promo-msg err';
  } else if(promo){
    msg.textContent = '✅ ' + promo.code + ' — ' + (promo.label || '');
    msg.className = 'om-promo-msg ok';
  }

  const orders = getOrders();
  const files = (attachments.cm || []).slice();

  const order = {
    id: generateOrderId(orders),
    createdAt: nowISO(),
    orderType: 'custom',
    attachmentsCount: files.length,
    attachments: files.map(f => ({ name:f.name, size:f.size, type:f.type })),
    serviceId: 'custom',
    serviceTitle: 'خدمة مخصصة (تفاوض)',
    serviceName: 'خدمة مخصصة (تفاوض)',
    categoryId: 'custom',
    categoryTitle: 'طلب مخصص',
    basePrice: 0,
    total: 0,
    totalPrice: 'تفاوض',
    deliveryTime: 'يُحدد بالتفاوض',
    addons: [],
    promoCode: promo ? promo.code : null,
    promoLabel: promo ? promo.label : null,
    promoDiscount: promo ? promo.discount : 0,
    commissionRate: promo ? (promo.commission||0) : 0,
    commission: 0,
    name, university: major, major,
    telegram: tg.startsWith('@') ? tg : '@'+tg,
    details: details || '—',
    payment: 'negotiation',
    paymentLabel: 'يُحدد بالتفاوض عبر تيليغرام',
    status: 'received',
    statusNote: 'بانتظار الاتفاق على السعر عبر تيليغرام',
    history: [{ status:'received', at: nowISO() }]
  };

  orders.unshift(order);
  setOrders(orders);

  /* 1) حفظ الطلب على Firestore — 2) رسالة تيليغرام — 3) إرفاق الملفات */
  showUploadProgress('cm', files.length
    ? 'جاري رفع المرفقات وإرسال الطلب... 0/' + files.length
    : 'جاري إرسال الطلب...');
  const cloud = await saveOrderToCloud(order);
  const sent  = await sendToTelegram(order);
  const filesResult = files.length
    ? await sendFilesToTelegram(order, files,
        (i,total) => showUploadProgress('cm','جاري رفع المرفقات وإرسال الطلب... ' + i + '/' + total))
    : { sent:0, failed:0, skipped:true, reason:'none' };
  hideUploadProgress('cm');

  showCustomSuccess(order, sent, cloud, filesResult);
  attachments.cm = [];
  renderFileList('cm');
  renderMyOrders();
}

function showCustomSuccess(order, sent, cloud, files){
  const user = CONFIG_STATE.telegramUsername || CONFIG.TELEGRAM_USERNAME;
  const modal = $('#customModal');
  const panel = $('#cmSuccess');
  panel.innerHTML = `
    <div class="modal__body">
      <div class="success">
        <div class="success__icon success__icon--gold">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>
        </div>
        <h3 class="success__title">تم استلام طلبك — خدمة مخصصة</h3>
        <p class="success__sub">${esc(order.name)} — ${esc(order.major || order.university)}</p>
        <div class="success__id">${esc(order.id)}</div>
        <div class="cm-badge cm-badge--center">
          <span class="cm-badge__label">السعر</span>
          <strong class="cm-badge__value">يُحدد بالتفاوض المباشر عبر تيليغرام</strong>
        </div>
        ${sent.sent
          ? '<p class="success__sub" style="color:var(--ok)">✔ أُرسل تنبيه الطلب المخصص إلى تيليغرام.</p>'
          : '<p class="success__sub" style="opacity:.65">ℹ︎ سيصل التنبيه إلى تيليغرام بعد ضبط الإعدادات.</p>'}
        ${cloud && cloud.ok
          ? '<p class="success__sub" style="color:var(--ok)">✔ تمت مزامنة الطلب مع قاعدة بيانات Firestore.</p>'
          : '<p class="success__sub" style="opacity:.6">ℹ︎ حُفظ الطلب على هذا الجهاز — ستتم المزامنة تلقائياً عند توفّر الاتصال.</p>'}
        ${files && files.sent > 0 ? '<p class="success__sub" style="color:var(--ok)">✔ تم إرسال ' + files.sent + ' مرفق إلى تيليغرام.</p>' : ''}
        ${files && files.failed > 0 ? '<p class="success__sub" style="color:var(--warn)">⚠︎ تعذّر إرسال ' + files.failed + ' مرفق — الطلب مُسجّل بنجاح وسيتواصل معك تيليغرام.</p>' : ''}
        ${files && files.skipped && files.reason === 'not-configured' ? '<p class="success__sub" style="opacity:.6">ℹ︎ لم تُرفع المرفقات — لم يُضبط بوت تيليغرام بعد.</p>' : ''}
        <div class="success__actions">
          <a class="btn btn--gold" href="https://t.me/${esc(String(user).replace(/^@/,''))}"
             target="_blank" rel="noopener">افتح محادثة تيليغرام الآن لتأكيد التفاصيل</a>
          <button class="btn btn--ghost" type="button" id="copyCustomId">📋 نسخ رقم الطلب</button>
          <button class="btn btn--quiet" type="button" data-close="1">إغلاق</button>
        </div>
      </div>
    </div>`;
  showModalView('cm', 'success');

  const copyBtn = $('#copyCustomId');
  if(copyBtn) copyBtn.addEventListener('click', async ()=>{
    const ok = await copyText(order.id);
    toast(ok ? 'تم نسخ رقم الطلب ✓' : 'تعذّر النسخ', ok ? 'ok' : 'err');
  });
  $$('[data-close="1"]', panel).forEach(b=>b.addEventListener('click', ()=>{
    modal.hidden = true;
    document.body.style.overflow = '';
  }));
}
/* ===============================================================
   9) تتبّع الطلب
   =============================================================== */
function renderMyOrders(){
  const orders = getOrders();
  const box = $('#myOrders'), list = $('#myOrdersList');
  if(!orders.length){ box.hidden = true; return; }
  box.hidden = false;
  list.innerHTML = orders.slice(0,6).map(o => `
    <div class="my-order" data-open="${esc(o.id)}" role="button" tabindex="0">
      <div>
        <div class="my-order__id">${esc(o.id)}</div>
        <div class="my-order__svc">${esc(o.serviceTitle)}</div>
      </div>
      <span class="badge badge--${esc(o.status)}">${esc(statusLabel(o.status))}</span>
    </div>`).join('');
  $$('#myOrdersList .my-order').forEach(el=>{
    const act = ()=>{ $('#trackInput').value = el.dataset.open; lookupOrder(el.dataset.open); };
    el.addEventListener('click', act);
    el.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); act(); } });
  });
}

function statusLabel(key){
  const s = STATUS_FLOW.find(x=>x.key===key);
  return s ? s.label : key;
}
function statusIndex(key){
  return STATUS_FLOW.findIndex(x=>x.key===key);
}

function lookupOrder(raw){
  const id = String(raw||'').trim().toUpperCase();
  const box = $('#trackResult');
  if(!id){
    state.trackId = null;
    box.innerHTML = '<div class="empty"><b>أدخل رقم الطلب</b>رقم الطلب يبدأ بـ INJ- مثال: INJ-4829</div>';
    return;
  }
  state.trackId = id;
  /* اشتراك لحظي على مستند الطلب في Firestore (يحدّث الخطوة فوراً) */
  subscribeOrderDoc(id);

  const order = findOrderById(id);
  if(!order){
    box.innerHTML = '<div class="empty"><b>جارٍ البحث عن الطلب…</b>' +
      'تأكد من إدخال الرقم بشكل صحيح. ملاحظة: تُحفظ الطلبات على الجهاز الذي أُنشئت منه ما لم تكن متزامنة مع السحابة.</div>';
    return;
  }
  renderTrackCard(order);
}

/* يرسم بطاقة التتبّع + سلّم الخطوات */
function renderTrackCard(order){
  if(!order) return;
  const box = $('#trackResult');
  const idx = statusIndex(order.status);
  const steps = STATUS_FLOW.map((s,i)=>{
    const cls = i < idx ? 'is-done' : (i === idx ? 'is-current' : 'is-pending');
    const dot = i < idx
      ? '<svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg>'
      : (i+1);
    return `
      <li class="step ${cls}">
        <span class="step__dot">${dot}</span>
        <div>
          <div class="step__t">${esc(s.label)}</div>
          <div class="step__d">${esc(s.desc)}</div>
        </div>
      </li>`;
  }).join('');

  const addons = (order.addons||[]).map(a=>'<span class="tag">'+esc(a.name)+'</span>').join(' ');

  box.innerHTML = `
    <div class="track-card">
      <div class="track-card__head">
        <span class="track-card__id">${esc(order.id)}</span>
        <span class="badge badge--${esc(order.status)}">${esc(statusLabel(order.status))}</span>
      </div>
      <dl class="track-card__grid">
        <div><dt>الخدمة</dt><dd>${esc(order.serviceTitle)}</dd></div>
        <div><dt>الإجمالي</dt><dd>${orderTotalLabel(order)}</dd></div>
        <div><dt>الطالب</dt><dd>${esc(order.name)}</dd></div>
        <div><dt>تاريخ الطلب</dt><dd>${esc(fmtDate(order.createdAt))}</dd></div>
        <div><dt>مدة التسليم</dt><dd>${esc(order.deliveryTime||'—')}</dd></div>
        <div><dt>طريقة الدفع</dt><dd>${esc(order.paymentLabel||'—')}</dd></div>
        ${order.promoCode ? `<div><dt>كود المكتبة</dt><dd>${esc(order.promoCode)} — ${esc(order.promoLabel||'')}</dd></div>` : ''}
      </dl>
      ${addons ? `<div class="svc__tags" style="margin-bottom:14px">${addons}</div>` : ''}
      <ul class="stepper">${steps}</ul>
      ${order.statusNote ? `<p class="tracker-form__hint" style="margin-top:12px">📌 ${esc(order.statusNote)}</p>` : ''}
      <div class="tool__actions">
        <button class="btn btn--ghost btn--sm" type="button" id="copyTrackId">📋 نسخ رقم الطلب</button>
        <a class="btn btn--gold btn--sm" target="_blank" rel="noopener"
           href="https://t.me/${esc(String(CONFIG_STATE.telegramUsername||CONFIG.TELEGRAM_USERNAME).replace(/^@/,''))}">متابعة عبر تيليغرام</a>
      </div>
    </div>`;

  const c = $('#copyTrackId');
  if(c) c.addEventListener('click', async ()=>{
    const ok = await copyText(order.id);
    toast(ok ? 'تم نسخ رقم الطلب ✓' : 'تعذّر النسخ', ok ? 'ok' : 'err');
  });
}

function renderTrack(){
  renderMyOrders();
  const last = getOrders()[0];
  if(last && !$('#trackResult').innerHTML.trim()) lookupOrder(last.id);
}

/* ===============================================================
   10) الأدوات المجانية
   =============================================================== */
const GPA_SCALE = { '100': { label:'الدرجة (٠–١٠٠)', min:0, max:100, step:1 } };

let gpaState = { scale:'100', rows:[] };
function loadGpa(){
  const saved = lsGet(LS.gpa, null);
  if(saved && Array.isArray(saved.rows) && saved.rows.length){
    gpaState.scale = saved.scale || '100';
    gpaState.rows  = saved.rows;
  } else {
    gpaState = { scale:'100', rows:[
      { name:'', grade:'', credits:'3' },
      { name:'', grade:'', credits:'3' }
    ]};
  }
}
function saveGpa(){ lsSet(LS.gpa, gpaState); }

function renderGpa(){
  const head = $('#gpaHeadGrade');
  head.textContent = gpaState.scale === '100' ? 'الدرجة (٠–١٠٠)' : 'الدرجة (٠–٤)';
  $('#gpaRows').innerHTML = gpaState.rows.map((r,i)=>`
    <div class="gpa-row" data-i="${i}">
      <input class="input" type="text" placeholder="اسم المادة" value="${esc(r.name)}" data-f="name">
      <input class="input" type="number" inputmode="decimal"
             min="${gpaState.scale==='100'?0:0}" max="${gpaState.scale==='100'?100:4}"
             step="${gpaState.scale==='100'?1:0.1}" placeholder="${gpaState.scale==='100'?'0–100':'0–4'}"
             value="${esc(r.grade)}" data-f="grade">
      <input class="input" type="number" inputmode="decimal" min="0" max="12" step="0.5"
             placeholder="3" value="${esc(r.credits)}" data-f="credits">
      <button class="gpa-row__del" type="button" data-del="${i}" aria-label="حذف المادة">
        <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>`).join('');

  $$('#gpaRows .gpa-row').forEach(row=>{
    const i = Number(row.dataset.i);
    $$('input', row).forEach(inp=>{
      inp.addEventListener('input', ()=>{
        gpaState.rows[i][inp.dataset.f] = inp.value;
        saveGpa();
      });
    });
  });
  $$('#gpaRows [data-del]').forEach(b=>b.addEventListener('click', ()=>{
    gpaState.rows.splice(Number(b.dataset.del),1);
    if(!gpaState.rows.length) gpaState.rows.push({name:'',grade:'',credits:'3'});
    saveGpa(); renderGpa();
  }));
}

function percentToGpa(p){
  if(p >= 90) return 4.0;
  if(p >= 85) return 3.7;
  if(p >= 80) return 3.0;
  if(p >= 70) return 2.0;
  if(p >= 60) return 1.0;
  return 0;
}
function classify(p){
  if(p >= 90) return 'ممتاز';
  if(p >= 80) return 'جيد جدًا';
  if(p >= 70) return 'جيد';
  if(p >= 60) return 'مقبول';
  return 'راسب';
}

function calculateGpa(){
  const rows = gpaState.rows.filter(r => r.grade !== '' && r.grade !== null && !isNaN(Number(r.grade)));
  if(!rows.length){ toast('أدخل درجة واحدة على الأقل','err'); return; }

  let creditSum = 0, weighted = 0, sum = 0, n = 0;
  rows.forEach(r=>{
    const g = Number(r.grade);
    const c = Number(r.credits) > 0 ? Number(r.credits) : 3;
    creditSum += c;
    weighted += g * c;
    sum += g; n++;
  });
  const avg = weighted / creditSum;

  let gpa, pct;
  if(gpaState.scale === '4'){ gpa = avg; pct = (avg/4)*100; }
  else { pct = avg; gpa = percentToGpa(avg); }

  const res = $('#gpaResult');
  res.hidden = false;
  res.innerHTML = `
    <div class="gpa-result__top">
      <div>
        <div class="gpa-result__avg">${avg.toFixed(2)}</div>
        <div style="font-size:.78rem;color:var(--sage);opacity:.7">${gpaState.scale==='100'?'المعدل بالنسبة المئوية':'المعدل من ٤'}</div>
      </div>
      <div style="text-align:center">
        <div class="gpa-result__gpa">${gpa.toFixed(2)}</div>
        <div style="font-size:.78rem;color:var(--sage);opacity:.7">المعدل الجامعي / ٤.٠</div>
      </div>
    </div>
    <div class="gpa-result__grid">
      <div class="gpa-result__cell"><b>${n}</b><span>عدد المواد</span></div>
      <div class="gpa-result__cell"><b>${creditSum}</b><span>إجمالي الساعات</span></div>
      <div class="gpa-result__cell"><b>${pct.toFixed(1)}%</b><span>النسبة المئوية</span></div>
    </div>
    <div class="gpa-result__grade">التقدير: ${classify(pct)}</div>`;
}

function renderTools(){
  loadGpa();
  renderGpa();
  $$('.seg__btn').forEach(b=>{
    b.classList.toggle('is-active', b.dataset.scale === gpaState.scale);
    b.addEventListener('click', ()=>{
      gpaState.scale = b.dataset.scale;
      saveGpa(); renderGpa();
      $$('.seg__btn').forEach(x=>x.classList.toggle('is-active', x.dataset.scale===gpaState.scale));
    });
  });
  $('#gpaAdd').addEventListener('click', ()=>{
    gpaState.rows.push({name:'',grade:'',credits:'3'});
    saveGpa(); renderGpa();
  });
  $('#gpaCalc').addEventListener('click', calculateGpa);
  $('#gpaClear').addEventListener('click', ()=>{
    gpaState.rows = [{name:'',grade:'',credits:'3'}];
    saveGpa(); renderGpa(); $('#gpaResult').hidden = true;
  });
  $('#refForm').addEventListener('submit', e=>{ e.preventDefault(); generateReference(); });
  $('#refCopy').addEventListener('click', async ()=>{
    const style = $('#refStyle').value;
    const txt = (style==='apa' ? $('#refApa').textContent : $('#refIeee').textContent);
    const ok = await copyText(txt);
    toast(ok ? 'تم نسخ المرجع ✓' : 'تعذّر النسخ', ok ? 'ok':'err');
  });
}

/* ---- منسّق المراجع ---- */
function splitNames(raw){
  return String(raw||'').split(/[،,;]/).map(s=>s.trim()).filter(Boolean);
}
const isArabic = s => /[\u0600-\u06FF]/.test(s);

function initialsLatin(name){
  const parts = name.split(/\s+/).filter(Boolean);
  if(parts.length === 1) return parts[0];
  if(parts.length === 2) return parts[1] + ', ' + parts[0].charAt(0).toUpperCase() + '.';
  const last = parts[parts.length-1];
  const firsts = parts.slice(0,-1).map(p=>p.charAt(0).toUpperCase()+'.').join(' ');
  return last + ', ' + firsts;
}
function initialsEnglish(name){
  const parts = name.split(/\s+/).filter(Boolean);
  if(!parts.length) return '';
  if(parts.length === 1) return parts[0].charAt(0).toUpperCase()+'.';
  return parts[0].charAt(0).toUpperCase()+'. ' + parts[parts.length-1].charAt(0).toUpperCase()+'.';
}

function apaAuthors(raw){
  const names = splitNames(raw);
  if(!names.length) return '';
  const f = names.map(n => isArabic(n) ? n : initialsLatin(n));
  if(f.length === 1) return f[0];
  if(f.length === 2) return f[0] + '، و' + f[1];
  return f.slice(0,-1).join('، ') + '، و' + f[f.length-1];
}
function ieeeAuthors(raw){
  const names = splitNames(raw);
  if(!names.length) return '';
  const f = names.map(n => isArabic(n) ? n : initialsEnglish(n));
  return f.join(' و ');
}

function generateReference(){
  const type   = $('#refType').value;
  const authors= $('#refAuthors').value.trim();
  const title  = $('#refTitle').value.trim();
  const cont   = $('#refContainer').value.trim();
  const year   = $('#refYear').value.trim() || 'n.d.';
  const vol    = $('#refVol').value.trim();
  const pages  = $('#refPages').value.trim();
  const url    = $('#refUrl').value.trim();

  if(!authors || !title){
    toast('أدخل المؤلفين وعنوان العمل على الأقل','err'); return;
  }

  const apa = [];
  const ieee = [];
  const yr = /^[0-9]{4}$/.test(year) ? year : 'n.d.';

  if(type === 'book'){
    apa.push(apaAuthors(authors) + ' (' + yr + '). ' + title + '. ' + (cont ? cont + '. ' : ''));
    ieee.push(ieeeAuthors(authors) + ', ' + title + '. ' + (cont ? cont + ', ' : '') + yr + '.');
  } else if(type === 'journal'){
    apa.push(apaAuthors(authors) + ' (' + yr + '). ' + title + '. ' + (cont ? cont + ', ' : '') +
             (vol ? vol + ', ' : '') + (pages ? 'pp. ' + pages + '. ' : '') + (url ? url : ''));
    ieee.push(ieeeAuthors(authors) + ', "' + title + '," ' + (cont || 'Journal') + ', ' +
             (vol ? 'vol. ' + vol + ', ' : '') + (pages ? 'pp. ' + pages + ', ' : '') + yr + '.');
  } else if(type === 'web'){
    apa.push(apaAuthors(authors) + ' (' + yr + '). ' + title + '. ' + (cont ? cont + '. ' : '') + (url || ''));
    ieee.push(ieeeAuthors(authors) + ', "' + title + '," ' + (cont || 'Web site') + '. Accessed: ' +
             fmtDate(nowISO()) + '. [Online]. Available: ' + (url || ''));
  } else if(type === 'thesis'){
    apa.push(apaAuthors(authors) + ' (' + yr + '). ' + title + ' [رسالة ماجستير، ' + (cont || 'الجامعة') + '].');
    ieee.push(ieeeAuthors(authors) + ', ' + title + ' [M.S. thesis]. ' + (cont || 'University') + ', ' + yr + '.');
  } else { // report
    apa.push(apaAuthors(authors) + ' (' + yr + '). ' + title + ' (تقرير). ' + (cont ? cont + '. ' : '') + (url || ''));
    ieee.push(ieeeAuthors(authors) + ', ' + title + '. ' + (cont ? cont + ', ' : '') + yr + '.');
  }

  $('#refApa').textContent  = apa.join(' ').replace(/\s+/g,' ').trim();
  $('#refIeee').textContent = ieee.join(' ').replace(/\s+/g,' ').trim();
  $('#refOut').hidden = false;
  $('#refCopy').disabled = false;
  toast('تم توليد المرجع ✓','ok');
}

/* ===============================================================
   11) لوحة الإدارة (المسار /amal)
   =============================================================== */
function openPin(){
  const m = $('#pinModal');
  m.hidden = false;
  $('#pinInput').value = '';
  $('#pinErr').hidden = true;
  document.body.style.overflow = 'hidden';
  setTimeout(()=>$('#pinInput').focus(), 80);
}
function closePin(){ $('#pinModal').hidden = true; document.body.style.overflow=''; }

function renderAdmin(){
  const orders = getOrders();
  const revenue = orders.reduce((s,o)=>s + (Number(o.total)||0), 0);

  // إحصائيات الإحالة
  const refs = {};
  orders.forEach(o=>{
    if(!o.promoCode) return;
    refs[o.promoCode] = refs[o.promoCode] || { code:o.promoCode, label:o.promoLabel||'', count:0, revenue:0, commission:0 };
    refs[o.promoCode].count++;
    refs[o.promoCode].revenue += Number(o.total)||0;
    refs[o.promoCode].commission += Number(o.commission)||0;
  });

  $('#admStats').innerHTML = `
    <div class="adm-stat"><b>${orders.length}</b><span>إجمالي الطلبات</span></div>
    <div class="adm-stat"><b>${money(revenue)}</b><span>إجمالي الإيرادات</span></div>
    <div class="adm-stat"><b>${Object.keys(refs).length}</b><span>مصادر الإحالة</span></div>`;

  // مرشّحات الحالة
  const filters = [{k:'all', l:'الكل'}].concat(STATUS_FLOW.map(s=>({k:s.key,l:s.label})));
  $('#admFilters').innerHTML = filters.map(f=>
    `<button class="adm-filter ${(state.admFilter||'all')===f.k?'is-active':''}" type="button" data-f="${f.k}">${f.l}</button>`
  ).join('');
  $$('#admFilters .adm-filter').forEach(b=>b.addEventListener('click', ()=>{
    state.admFilter = b.dataset.f; renderAdmin();
  }));

  // الطلبات
  const flt = state.admFilter || 'all';
  const list = orders.filter(o=> flt==='all' || o.status === flt);
  $('#admOrders').innerHTML = list.length ? list.map(o=>`
    <div class="adm-order" data-id="${esc(o.id)}">
      <div class="adm-order__top">
        <span class="adm-order__id">${esc(o.id)}</span>
        <span class="badge badge--${esc(o.status)}">${esc(statusLabel(o.status))}</span>
      </div>
      <div class="adm-order__svc">${esc(o.serviceTitle)}</div>
      <div class="adm-order__meta">
        👤 ${esc(o.name)} · 🏫 ${esc(o.university)} · ✈️ ${esc(o.telegram)}<br>
        🕒 ${esc(fmtDateTime(o.createdAt))} · 💳 ${esc(o.paymentLabel)}
        ${o.promoCode ? ' · 🎟 ' + esc(o.promoCode) : ''}
        ${(o.addons&&o.addons.length) ? '<br>➕ ' + o.addons.map(a=>esc(a.name)).join('، ') : ''}
      </div>
      <div class="adm-order__foot">
        <span class="adm-order__price">${orderTotalLabel(o)}</span>
        <select class="input" data-status-for="${esc(o.id)}" style="width:auto;padding:8px 12px;font-size:.85rem">
          ${STATUS_FLOW.map(s=>`<option value="${s.key}" ${o.status===s.key?'selected':''}>${s.label}</option>`).join('')}
        </select>
      </div>
    </div>`).join('')
    : '<div class="empty"><b>لا توجد طلبات بعد</b>الطلبات المرسلة من الموقع تظهر هنا تلقائياً.</div>';

  $$('#admOrders select[data-status-for]').forEach(sel=>sel.addEventListener('change', ()=>{
    updateOrderStatus(sel.dataset.statusFor, sel.value);
  }));

  // أكواد الخصم
  $('#admPromos').innerHTML = CONFIG_STATE.promos.map(p=>{
    const stat = refs[p.code] || { count:0, revenue:0, commission:0 };
    return `
      <div class="promo-row" data-code="${esc(p.code)}">
        <div>
          <div class="promo-row__code">${esc(p.code)}</div>
          <div class="promo-row__label">${esc(p.label||'')} · خصم ${p.discount}% · عمولة ${p.commission||0}%</div>
          <div class="promo-row__stats">${stat.count} طلب · إيرادات ${money(stat.revenue)} · عمولة ${money(stat.commission)}</div>
        </div>
        <div style="display:flex;gap:7px">
          <button class="btn btn--ghost btn--sm" type="button" data-edit-promo="${esc(p.code)}">تعديل</button>
          <button class="btn btn--quiet btn--sm" type="button" data-del-promo="${esc(p.code)}">حذف</button>
        </div>
      </div>`;
  }).join('');

  $$('#admPromos [data-edit-promo]').forEach(b=>b.addEventListener('click', ()=>{
    const p = findPromo(b.dataset.editPromo);
    if(!p) return;
    $('#promoCode').value = p.code; $('#promoLabel').value = p.label||'';
    $('#promoDiscount').value = p.discount; $('#promoCommission').value = p.commission||0;
    $('#promoCode').focus();
    toast('عدّل القيم ثم اضغط «تحديث»','ok');
    $('#promoForm').dataset.editing = p.code;
    const sub = $('#promoForm button[type=submit]');
    sub.textContent = 'تحديث';
  }));

  $$('#admPromos [data-del-promo]').forEach(b=>b.addEventListener('click', ()=>{
    const code = b.dataset.delPromo;
    if(!confirm('حذف الكود ' + code + ' ؟')) return;
    CONFIG_STATE.promos = CONFIG_STATE.promos.filter(p=>normCode(p.code)!==normCode(code));
    saveConfig({ promos: CONFIG_STATE.promos });
    renderAdmin(); toast('تم حذف الكود','ok');
  }));

  updateSyncBadge();
  if(state.adminPanel === 'prices' && !state.pricesDirty) renderAdminPrices();

  // إعدادات
  $('#tgToken').value = CONFIG_STATE.telegramToken || '';
  $('#tgChat').value  = CONFIG_STATE.telegramChatId || '';
  $('#tgUser').value  = CONFIG_STATE.telegramUsername || '';
  $('#admPin').value   = CONFIG_STATE.adminPin || '';
}

function updateOrderStatus(id, status){
  const orders = getOrders();
  const o = orders.find(x=>x.id===id);
  if(!o) return;
  o.status = status;
  o.history = o.history || [];
  o.history.push({ status, at: nowISO() });
  setOrders(orders);
  renderAdmin();
  renderMyOrders();
  toast('تم تحديث حالة الطلب ' + id,'ok');

  /* مزامنة الحالة مع Firestore — تظهر للطالب لحظياً */
  updateOrderInCloud(o).then(res=>{
    if(!res.ok && state.fb) toast('تعذّرت مزامنة الحالة مع السحابة','err');
  });
}

/* مؤشّر حالة المزامنة في لوحة الإدارة */
function updateSyncBadge(){
  const el = $('#admSync');
  if(!el) return;
  if(!state.fb){ el.dataset.state='local'; el.textContent='● التخزين المحلي فقط'; }
  else if(state.cloudOnline){ el.dataset.state='online'; el.textContent='● متصل بـ Firestore — تحديث لحظي'; }
  else { el.dataset.state='connecting'; el.textContent='● جارٍ الاتصال بـ Firestore…'; }
}

/* ---------- محرّر الأسعار في لوحة الإدارة ---------- */
function switchAdminPanel(name){
  state.adminPanel = name;
  $$('#admTabs .adm-tab').forEach(t=>{
    const on = t.dataset.panel === name;
    t.classList.toggle('is-active', on);
    t.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  $$('.adm-panel').forEach(p=>{ p.hidden = p.dataset.panel !== name; });
  if(name === 'prices') renderAdminPrices();
}

function renderAdminPrices(){
  const box = $('#admPrices');
  if(!box) return;
  updatePriceBadges();
  const groups = CATEGORIES.filter(c => c.id !== 'all');
  let html = '';
  groups.forEach(c=>{
    const list = SERVICES.filter(s => s.cat === c.id);
    if(!list.length) return;
    html += '<div class="adm-price-group">' + esc(c.title) + '</div>';
    list.forEach(s=>{
      const cur = priceOf(s);
      const dirty = Number(cur) !== Number(s.price);
      html += '<div class="price-row ' + (dirty ? 'is-dirty' : '') + '" data-sid="' + esc(s.id) + '">'
        + '<div>'
        + '<div class="price-row__t">' + esc(s.title) + '</div>'
        + '<div class="price-row__base">الأصل ' + money(s.price) + ' • ' + esc(s.time) + '</div>'
        + '</div>'
        + '<input class="price-row__input" type="number" inputmode="decimal" min="0" step="0.5"'
        + ' value="' + cur + '" data-price-for="' + esc(s.id) + '" aria-label="سعر ' + esc(s.title) + '">'
        + '<button class="price-row__save" type="button" data-save-price="' + esc(s.id) + '">حفظ</button>'
        + '</div>';
    });
  });
  box.innerHTML = html;

  $$('#admPrices [data-price-for]').forEach(inp=>{
    inp.addEventListener('input', ()=>{
      const base = Number((getService(inp.dataset.priceFor)||{}).price);
      state.pricesDirty = true;
      const row = inp.closest('.price-row');
      if(row) row.classList.toggle('is-dirty', Number(inp.value) !== base);
    });
  });
  $$('#admPrices [data-save-price]').forEach(b=>{
    b.addEventListener('click', ()=>savePriceRow(b.dataset.savePrice));
  });
}

async function savePriceRow(id){
  const inp = document.querySelector('#admPrices [data-price-for="' + id + '"]');
  if(!inp) return;
  const val = Number(inp.value);
  if(!isFinite(val) || val < 0){ toast('أدخل سعراً صحيحاً','err'); return; }
  const prices = Object.assign({}, state.prices);
  prices[id] = val;
  const res = await savePricesToCloud(prices);
  state.pricesDirty = false;
  toast(res.ok ? 'تم تحديث السعر ✓' : 'حُفظ محلياً — تعذّرت مزامنة Firestore', res.ok ? 'ok' : 'err');
  renderAdminPrices();
}

async function saveAllPrices(){
  const prices = Object.assign({}, state.prices);
  let changed = 0;
  $$('#admPrices [data-price-for]').forEach(inp=>{
    const id = inp.dataset.priceFor;
    const val = Number(inp.value);
    if(!isFinite(val) || val < 0) return;
    const base = Number((getService(id)||{}).price);
    if(Number(val) === base) delete prices[id];
    else prices[id] = val;
    changed++;
  });
  if(!changed){ toast('لا توجد أسعار لتعديلها','err'); return; }
  const res = await savePricesToCloud(prices);
  state.pricesDirty = false;
  toast(res.ok ? 'تم حفظ الأسعار ونشرها على الموقع ✓' : 'حُفظت محلياً — تعذّرت المزامنة', res.ok ? 'ok' : 'err');
  renderAdminPrices();
}

async function resetPrices(){
  if(!confirm('استعادة جميع الخدمات إلى الأسعار الأصلية؟')) return;
  const res = await savePricesToCloud({});
  state.pricesDirty = false;
  toast(res.ok ? 'تمت استعادة الأسعار الأصلية ✓' : 'تمت الاستعادة محلياً', res.ok ? 'ok' : 'err');
  renderAdminPrices();
}

function bindAdmin(){
  $$('#admTabs .adm-tab').forEach(t=>{
    t.addEventListener('click', ()=>switchAdminPanel(t.dataset.panel));
  });
  $('#pricesSaveAll').addEventListener('click', saveAllPrices);
  $('#pricesReset').addEventListener('click', resetPrices);
  $('#admBack').addEventListener('click', ()=>{ navigate('services'); });
  $('#admLock').addEventListener('click', ()=>{
    adminUnlocked = false;
    navigate('services');
    toast('تم قفل لوحة الإدارة');
  });

  $('#promoForm').addEventListener('submit', e=>{
    e.preventDefault();
    const code = normCode($('#promoCode').value);
    const label = $('#promoLabel').value.trim();
    const discount = Math.max(0, Math.min(100, Number($('#promoDiscount').value)||0));
    const commission = Math.max(0, Math.min(100, Number($('#promoCommission').value)||0));
    if(!code){ toast('أدخل الكود','err'); return; }
    const editing = $('#promoForm').dataset.editing;
    if(editing){
      CONFIG_STATE.promos = CONFIG_STATE.promos.map(p =>
        normCode(p.code)===normCode(editing) ? { code, label, discount, commission } : p);
      delete $('#promoForm').dataset.editing;
    } else {
      if(findPromo(code)){ toast('الكود موجود مسبقاً','err'); return; }
      CONFIG_STATE.promos.push({ code, label, discount, commission });
    }
    saveConfig({ promos: CONFIG_STATE.promos });
    $('#promoForm').reset();
    $('#promoDiscount').value = 10; $('#promoCommission').value = 10;
    $('#promoForm button[type=submit]').textContent = 'إضافة';
    renderAdmin();
    toast(editing ? 'تم تحديث الكود ✓' : 'تمت إضافة الكود ✓','ok');
  });

  $('#tgForm').addEventListener('submit', e=>{
    e.preventDefault();
    saveConfig({
      telegramToken   : $('#tgToken').value.trim(),
      telegramChatId  : $('#tgChat').value.trim(),
      telegramUsername: $('#tgUser').value.trim().replace(/^@/,''),
      adminPin        : $('#admPin').value.trim() || CONFIG.ADMIN_PIN
    });
    toast('تم حفظ الإعدادات ✓','ok');
    renderAdmin();
  });

  $('#admExport').addEventListener('click', ()=>{
    const data = JSON.stringify({ exportedAt: nowISO(), orders: getOrders(), promos: CONFIG_STATE.promos }, null, 2);
    const blob = new Blob([data], { type:'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'injaz-orders-' + new Date().toISOString().slice(0,10) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
    toast('تم تصدير الطلبات','ok');
  });
}

/* ===============================================================
   12) PWA: splash + install + service worker
   =============================================================== */
let deferredPrompt = null;

function initPwa(){
  // ---- Service Worker ----
  if('serviceWorker' in navigator){
    window.addEventListener('load', ()=>{
      navigator.serviceWorker.register('sw.js').catch(()=>{});
    });
  }

  // ---- Install prompt ----
  window.addEventListener('beforeinstallprompt', e=>{
    e.preventDefault();
    deferredPrompt = e;
    $('#headerInstallBtn').hidden = false;
    if(!lsGet(LS.dismissed, false)) $('#installBanner').hidden = false;
  });

  $('#installBtn').addEventListener('click', async ()=>{
    if(!deferredPrompt) return;
    $('#installBanner').hidden = true;
    deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch(e){}
    deferredPrompt = null;
    $('#headerInstallBtn').hidden = true;
  });
  $('#installClose').addEventListener('click', ()=>{
    $('#installBanner').hidden = true;
    lsSet(LS.dismissed, true);
  });
  $('#headerInstallBtn').addEventListener('click', async ()=>{
    if(!deferredPrompt){ toast('استخدم خيار «تثبيت التطبيق» من متصفحك','ok'); return; }
    deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch(e){}
    deferredPrompt = null;
    $('#headerInstallBtn').hidden = true;
  });
  window.addEventListener('appinstalled', ()=>{
    $('#installBanner').hidden = true;
    $('#headerInstallBtn').hidden = true;
    lsSet(LS.dismissed, true);
    toast('تم تثبيت تطبيق إنجاز ✓','ok');
  });

  // ---- Splash ----
  const splash = $('#splash');
  const hide = ()=> splash.classList.add('is-hidden');
  const startedAt = Date.now();
  const go = ()=>{
    const elapsed = Date.now() - startedAt;
    setTimeout(hide, Math.max(0, 900 - elapsed));   // أقل مدة عرض لشاشة البداية (@ 1 ثانية)
  };
  if(document.fonts && document.fonts.ready){
    Promise.race([document.fonts.ready, new Promise(r=>setTimeout(r,1500))]).then(go);
  } else go();
  setTimeout(hide, 3200); // احتياط
}

/* ===============================================================
   13) التهيئة
   =============================================================== */
function init(){
  // مسارات الفتح المباشر /amal أو /amal/
  if(/\/amal\/$/.test(location.pathname)){
    try { history.replaceState(null, '', location.pathname.replace(/\/$/,'') + '#/amal'); } catch(e){}
  }

  // التنقل السفلي
  $$('.nav-item').forEach(b=>b.addEventListener('click', ()=> navigate(b.dataset.route)));

  // إغلاق النوافذ
  $$('[data-close="1"]').forEach(el=>el.addEventListener('click', ()=>{
    const m = el.closest('.modal');
    if(m) m.hidden = true;
    document.body.style.overflow = '';
    if(m && m.id==='pinModal'){ /* إغلاق يدوي */ }
  }));

  // كود الخصم
  $('#omPromoApply').addEventListener('click', applyPromo);
  $('#omPromo').addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); applyPromo(); } });
  $('#omSubmit').addEventListener('click', submitOrder);

  // مناطق إرفاق الملفات (سحب وإفلات)
  bindDropzone('om');
  bindDropzone('cm');

  // طلب خدمة مخصصة
  $('#heroCustomBtn').addEventListener('click', openCustomModal);
  $('#customOpenBtn').addEventListener('click', openCustomModal);
  $('#cmSubmit').addEventListener('click', submitCustomRequest);

  // تتبّع
  $('#trackForm').addEventListener('submit', e=>{
    e.preventDefault();
    lookupOrder($('#trackInput').value);
  });

  // PIN
  const tryPin = ()=>{
    const val = $('#pinInput').value.trim();
    if(val === String(CONFIG_STATE.adminPin)){
      adminUnlocked = true;
      closePin();
      renderRoute();
      toast('تم الدخول إلى لوحة الإدارة ✓','ok');
    } else {
      $('#pinErr').hidden = false;
      $('#pinInput').value = '';
      $('#pinInput').focus();
    }
  };
  $('#pinSubmit').addEventListener('click', tryPin);
  $('#pinInput').addEventListener('keydown', e=>{ if(e.key==='Enter') tryPin(); });
  $('#pinCancel').addEventListener('click', ()=>{ closePin(); navigate('services'); });

  // لوحة الإدارة
  bindAdmin();

  // استرجاع الطلبات والأسعار المحفوظة محلياً
  state.orders = loadLocalOrders();
  state.prices = loadLocalPrices();

  /* نقطة وصول للتشخيص من وحدة تحكم المتصفح */
  window.INJAZ = { state, initFirebase, saveOrderToCloud, updateOrderInCloud };

  /* تتبّع حالة الشبكة لتحديث مؤشّر المزامنة */
  window.addEventListener('offline', ()=>{ state.cloudOnline = false; updateSyncBadge(); });
  window.addEventListener('online',  ()=>{ state.cloudOnline = false; updateSyncBadge(); });

  // المسار الأول
  renderRoute();
  initPwa();

  /* تهيئة Firebase — تُحمَّل كوحدة مستقلة حتى لا يتعطّل التطبيق دون اتصال */
  initFirebase().then(fb=>{
    updateSyncBadge();
    /* الأسعار تُقرأ للجميع — مستند واحد صغير */
    if(fb) subscribePrices();
    /* لا نقرأ كل الطلبات إلا داخل لوحة الإدارة */
    if(fb && state.route === 'amal') subscribeAdminOrders();
  });
}

document.addEventListener('DOMContentLoaded', init);
