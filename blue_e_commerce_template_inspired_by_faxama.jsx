import React, { useMemo, useState } from "react";

// ✅ Single-file React component using Tailwind CSS (no external deps)
// Notes:
// - Replace the placeholder logo/text with your brand.
// - Product images use inline SVG placeholders; swap with real images.
// - Checkout is Cash on Delivery by default (can be extended later).
// - Currency toggle supports IQD ⇄ USD (static conversion for display only).

// ---------- Helpers ----------
const IQD_PER_USD = 1300; // display-only conversion; replace with live FX if needed

const formatPrice = (amount, currency) => {
  if (currency === "USD") {
    return `$${amount.toFixed(2)}`;
  }
  // IQD has no minor units in common retail usage
  return `${amount.toLocaleString("ar-IQ")} د.ع`;
};

const convert = (usd, currency) => {
  if (currency === "USD") return usd;
  return Math.round(usd * IQD_PER_USD);
};

// ---------- Demo Data ----------
const PRODUCTS = [
  {
    id: "p1",
    name: "سماعات Gaming Pro",
    desc: "صوت محيطي، ميكروفون عازل للضجيج",
    priceUSD: 49.99,
    tag: "Audio",
  },
  {
    id: "p2",
    name: "كيبورد ميكانيكي RGB",
    desc: "سويتشات زرقاء، إضاءة ديناميكية",
    priceUSD: 69.0,
    tag: "Keyboards",
  },
  {
    id: "p3",
    name: "ماوس احترافي 16K DPI",
    desc: "أداء عالي، وزن خفيف",
    priceUSD: 39.5,
    tag: "Mice",
  },
  {
    id: "p4",
    name: "ماوس باد XL",
    desc: "سطح دقيق، قاعدة مضادة للانزلاق",
    priceUSD: 19.0,
    tag: "Accessories",
  },
  {
    id: "p5",
    name: "مايك ستريمنغ USB",
    desc: "تسجيل نقي مع فلتر بوب",
    priceUSD: 79.0,
    tag: "Audio",
  },
  {
    id: "p6",
    name: "كرسي Gaming داعم للظهر",
    desc: "راحة طويلة مع قابلية تعديل",
    priceUSD: 159.0,
    tag: "Chairs",
  },
];

// ---------- Components ----------
function PlaceholderImage() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-40 rounded-xl" preserveAspectRatio="none">
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#bfdbfe" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)" />
      <g fill="#1d4ed8" opacity="0.25">
        <circle cx="80" cy="90" r="60" />
        <circle cx="340" cy="240" r="90" />
      </g>
    </svg>
  );
}

function Nav({ cartCount, currency, setCurrency }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700" />
          <span className="font-black text-xl tracking-tight text-blue-700">YOURSTORE</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a className="text-blue-900 hover:text-blue-600" href="#home">الرئيسية</a>
          <a className="text-blue-900 hover:text-blue-600" href="#shop">المتجر</a>
          <a className="text-blue-900 hover:text-blue-600" href="#about">من نحن</a>
          <a className="text-blue-900 hover:text-blue-600" href="#contact">تواصل</a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex rounded-xl border border-blue-200 overflow-hidden">
            <button
              className={`px-3 py-1 text-sm ${currency === "IQD" ? "bg-blue-600 text-white" : "text-blue-700"}`}
              onClick={() => setCurrency("IQD")}
            >
              IQD
            </button>
            <button
              className={`px-3 py-1 text-sm ${currency === "USD" ? "bg-blue-600 text-white" : "text-blue-700"}`}
              onClick={() => setCurrency("USD")}
            >
              USD
            </button>
          </div>

          <a href="#cart" className="relative">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-sm font-semibold shadow-sm">
              السلة
              <span className="ml-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-blue-700 text-xs font-bold">
                {cartCount}
              </span>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-white" />
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-blue-600 font-semibold mb-3">متجر إلكتروني فاخر</p>
            <h1 className="text-3xl md:text-5xl font-black leading-tight text-blue-900">
              كل ما تحتاجه لعالم الجيمنج —
              <span className="text-blue-600"> بلون أزرق أنيق</span>
            </h1>
            <p className="mt-4 text-blue-900/80">
              تصميم نظيف وسريع مستوحى من مواقع السيرفرات، لكن مخصص للبيع.
              الدفع الافتراضي: <b>الدفع عند الاستلام (COD)</b>—ونضيف بوابات دفع لاحقًا.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="#shop" className="px-5 py-3 rounded-2xl bg-blue-600 text-white font-semibold shadow hover:shadow-md">ابدأ التسوق</a>
              <a href="#contact" className="px-5 py-3 rounded-2xl border border-blue-200 text-blue-700 font-semibold hover:bg-blue-50">تواصل معنا</a>
            </div>
          </div>
          <div className="order-first md:order-last">
            <div className="rounded-3xl p-1 bg-gradient-to-br from-blue-200 to-blue-400 shadow-inner">
              <div className="rounded-3xl p-10 bg-white">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl overflow-hidden"><PlaceholderImage /></div>
                  <div className="rounded-2xl overflow-hidden"><PlaceholderImage /></div>
                  <div className="col-span-2 rounded-2xl overflow-hidden"><PlaceholderImage /></div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-blue-900/60">صور توضيحية — استبدلها بصور منتجاتك</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ p, currency, onAdd }) {
  const display = useMemo(() => convert(p.priceUSD, currency), [p.priceUSD, currency]);
  return (
    <div className="group rounded-3xl border border-blue-100 bg-white hover:shadow-md transition overflow-hidden">
      <div className="p-3">
        <div className="rounded-2xl overflow-hidden"><PlaceholderImage /></div>
      </div>
      <div className="px-4 pb-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-bold text-blue-900 group-hover:text-blue-700 line-clamp-2">{p.name}</h3>
          <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 whitespace-nowrap">{p.tag}</span>
        </div>
        <p className="mt-1 text-sm text-blue-900/70 line-clamp-2">{p.desc}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-lg font-extrabold text-blue-700">{formatPrice(display, currency)}</div>
          <button onClick={() => onAdd(p)} className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 active:scale-[0.99]">
            أضف إلى السلة
          </button>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, items, currency, onInc, onDec, onRemove }) {
  const totalUSD = items.reduce((sum, it) => sum + it.priceUSD * it.qty, 0);
  const display = convert(totalUSD, currency);

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-blue-900/20 transition ${open ? "opacity-100" : "opacity-0"}`}
      />
      {/* Panel */}
      <aside className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-2xl transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between p-4 border-b border-blue-100">
          <h3 className="font-extrabold text-blue-900">سلة المشتريات</h3>
          <button onClick={onClose} className="px-3 py-1.5 rounded-lg border border-blue-200 text-blue-700">إغلاق</button>
        </div>

        <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
          {items.length === 0 && (
            <p className="text-blue-900/70">السلة فارغة حالياً.</p>
          )}
          {items.map((it) => (
            <div key={it.id} className="flex gap-3 items-center border border-blue-100 rounded-xl p-2">
              <div className="w-16 h-12 rounded-lg overflow-hidden"><PlaceholderImage /></div>
              <div className="flex-1">
                <div className="font-semibold text-blue-900">{it.name}</div>
                <div className="text-xs text-blue-900/60">{formatPrice(convert(it.priceUSD, currency), currency)}</div>
                <div className="mt-2 inline-flex items-center gap-2">
                  <button onClick={() => onDec(it.id)} className="w-7 h-7 rounded-lg border border-blue-200">-</button>
                  <span className="w-8 text-center font-bold">{it.qty}</span>
                  <button onClick={() => onInc(it.id)} className="w-7 h-7 rounded-lg border border-blue-200">+</button>
                </div>
              </div>
              <button onClick={() => onRemove(it.id)} className="text-xs text-red-600 hover:underline">حذف</button>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-blue-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-blue-900/80">الإجمالي</span>
            <span className="font-extrabold text-blue-900">{formatPrice(display, currency)}</span>
          </div>
          <details className="rounded-xl border border-blue-100 p-3 bg-blue-50/30">
            <summary className="cursor-pointer font-semibold text-blue-800">الدفع عند الاستلام</summary>
            <p className="mt-2 text-sm text-blue-900/80">نستلم معلومات الشحن ونتواصل معك لتأكيد الطلب، ثم يتم الدفع نقدًا عند التسليم.</p>
          </details>
          <CheckoutForm disabled={items.length === 0} />
        </div>
      </aside>
    </div>
  );
}

function CheckoutForm({ disabled }) {
  return (
    <form className={`grid grid-cols-1 gap-3 ${disabled ? "opacity-50 pointer-events-none" : ""}`} onSubmit={(e) => { e.preventDefault(); alert("تم إرسال الطلب بنجاح — سندعم لوحة تحكم لاحقًا."); }}>
      <input required placeholder="الاسم الكامل" className="rounded-xl border border-blue-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
      <input required type="tel" placeholder="رقم الهاتف" className="rounded-xl border border-blue-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
      <input required placeholder="المدينة / العنوان" className="rounded-xl border border-blue-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
      <textarea placeholder="ملاحظات (اختياري)" className="rounded-xl border border-blue-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
      <button type="submit" className="mt-1 px-4 py-3 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700">تأكيد الطلب (COD)</button>
    </form>
  );
}

function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 py-16">
      <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-white p-8 border border-blue-100">
        <h2 className="text-2xl md:text-3xl font-black text-blue-900">لماذا نحن؟</h2>
        <p className="mt-3 text-blue-900/80">
          واجهة خفيفة وسريعة، تصميم أزرق أنيق، وتجربة شراء واضحة. يدعم العملات <b>IQD</b> و <b>USD</b> ويدفع العميل عند الاستلام.
        </p>
        <ul className="mt-4 grid md:grid-cols-3 gap-4 text-sm text-blue-900/80">
          <li className="rounded-2xl border border-blue-100 p-4">تجربة شراء بسيطة</li>
          <li className="rounded-2xl border border-blue-100 p-4">سلة وتأكيد طلب مدمجين</li>
          <li className="rounded-2xl border border-blue-100 p-4">تصميم قابل للتخصيص بالكامل</li>
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="border-t border-blue-100">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 text-blue-900/80">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700" />
            <span className="font-extrabold text-blue-900">YOURSTORE</span>
          </div>
          <p className="mt-2">العراق — توصيل لجميع المحافظات. دعم واتساب / اتصال.</p>
        </div>
        <div>
          <h4 className="font-bold text-blue-900">روابط</h4>
          <ul className="mt-2 space-y-2">
            <li><a className="hover:text-blue-700" href="#shop">المتجر</a></li>
            <li><a className="hover:text-blue-700" href="#about">من نحن</a></li>
            <li><a className="hover:text-blue-700" href="#contact">تواصل</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-blue-900">تواصل</h4>
          <p className="mt-2">الهاتف: 07xx xxx xxxx</p>
          <p className="">الإيميل: support@example.com</p>
        </div>
      </div>
      <div className="text-center text-xs text-blue-900/60 pb-6">© {new Date().getFullYear()} YOURSTORE. جميع الحقوق محفوظة.</div>
    </footer>
  );
}

export default function BlueStore() {
  const [currency, setCurrency] = useState("IQD");
  const [cartOpen, setCartOpen] = useState(false);
  const [items, setItems] = useState([]);

  const addToCart = (p) => {
    setItems((prev) => {
      const found = prev.find((x) => x.id === p.id);
      if (found) return prev.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { ...p, qty: 1 }];
    });
    setCartOpen(true);
  };

  const inc = (id) => setItems((prev) => prev.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x)));
  const dec = (id) => setItems((prev) => prev.map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x)));
  const removeItem = (id) => setItems((prev) => prev.filter((x) => x.id !== id));

  const cartCount = items.reduce((n, x) => n + x.qty, 0);

  return (
    <div dir="rtl" className="min-h-screen bg-white text-blue-900">
      <Nav cartCount={cartCount} currency={currency} setCurrency={setCurrency} />
      <Hero />

      {/* Shop */}
      <section id="shop" className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-blue-900">المنتجات</h2>
            <p className="text-blue-900/70 mt-1">اختيار بعناية لعشاق الجيمنج</p>
          </div>
          <div>
            <a
              href="#cart"
              onClick={(e) => { e.preventDefault(); setCartOpen(true); }}
              className="px-4 py-2 rounded-2xl border border-blue-200 text-blue-800 hover:bg-blue-50"
            >
              عرض السلة ({cartCount})
            </a>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} p={p} currency={currency} onAdd={addToCart} />
          ))}
        </div>
      </section>

      <About />
      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={items}
        currency={currency}
        onInc={inc}
        onDec={dec}
        onRemove={removeItem}
      />
    </div>
  );
}
