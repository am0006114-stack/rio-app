import Image from "next/image";

const categories = [
  {
    id: 1,
    title: "بروتين الشعر",
    desc: "مظهر صحي وانسيابي ولمعة جذابة",
    image: "/images/proteinhair/proteinhair (1).jpeg",
  },
  {
    id: 2,
    title: "زيوت العناية",
    desc: "تغذية ولمعان ونعومة يومية",
    image: "/images/oil2/oil (1).jpeg",
  },
  {
    id: 3,
    title: "فيلر",
    desc: "عناية ولمسة جمالية بإحساس فاخر",
    image: "/images/filler/filler (1).jpeg",
  },
];

const products = [
  {
    id: 1,
    name: "بروتين الشعر",
    price: "JOD 25",
    image: "/images/proteinhair/proteinhair (1).jpeg",
    rating: 4.9,
  },
  {
    id: 2,
    name: "زيت البروتين",
    price: "JOD 15",
    image: "/images/oil2/oil (1).jpeg",
    rating: 4.8,
  },
  {
    id: 3,
    name: "كريم فيلر",
    price: "JOD 12",
    image: "/images/filler/filler (1).jpeg",
    rating: 4.7,
  },
];

const testimonials = [
  {
    id: 1,
    name: "سارة",
    text: "المنتجات شكلها فاخر والنتيجة فعلاً فرقت معي من أول استخدام.",
  },
  {
    id: 2,
    name: "لين",
    text: "أحببت جودة التغليف والإحساس النظيف والراقي بالمنتج.",
  },
  {
    id: 3,
    name: "آية",
    text: "أنصح فيه جداً، خصوصاً زيت البروتين ولمعته على الشعر.",
  },
];

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <div className="flex items-center gap-1 text-[14px] text-[#caa76b]">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < full ? "★" : "☆"}</span>
      ))}
      <span className="text-[#8f7f85] text-xs mr-1">{rating}</span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen pb-28">
      <div className="container-mobile">
        {/* HERO */}
        <section className="px-4 pt-5">
          <div className="rounded-[34px] overflow-hidden border border-[#f0dde4] bg-gradient-to-b from-[#fffefe] via-[#fff5f8] to-[#f9e6ed] shadow-[0_15px_45px_rgba(214,176,188,0.18)]">
            <div className="px-5 pt-5 pb-4">
              <div className="flex items-center justify-between">
                <div className="rounded-full px-3 py-1 text-xs font-bold bg-white/70 border border-[#f0dde4] text-[#b8914f]">
                  RIO BEAUTY
                </div>
                <button className="h-11 w-11 rounded-full bg-white/80 border border-[#f0dde4] text-xl">
                  ♡
                </button>
              </div>

              <div className="mt-5 text-right">
                <h1 className="text-[2rem] font-extrabold leading-tight text-[#2d1f24]">
                  جمالك يبدأ من
                  <br />
                  العناية الصح
                </h1>

                <p className="section-subtitle mt-3">
                  منتجات مختارة بعناية للعناية بالشعر والبشرة بتجربة فخمة، أنثوية،
                  وسهلة على الجوال.
                </p>
              </div>

              <div className="mt-5 rounded-[28px] overflow-hidden border border-white/60 shadow-[0_14px_30px_rgba(0,0,0,0.06)]">
                <Image
                  src="/images/allproducts.jpeg"
                  alt="Rio products"
                  width={1200}
                  height={900}
                  className="w-full h-[280px] object-cover"
                  priority
                />
              </div>

              <div className="grid grid-cols-2 gap-3 mt-5">
                <a
                  href="#products"
                  className="gold-btn rounded-[20px] py-3.5 text-center font-bold"
                >
                  تصفح المنتجات
                </a>
                <a
                  href="https://wa.me/962XXXXXXXXX"
                  className="soft-btn rounded-[20px] py-3.5 text-center font-bold"
                >
                  واتساب
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="px-4 mt-8" id="categories">
          <div className="flex items-end justify-between mb-4">
            <div>
              <h2 className="section-title">التصنيفات</h2>
              <p className="section-subtitle">اختاري الفئة المناسبة لك</p>
            </div>
            <span className="text-sm text-[#b8914f] font-bold">3 فئات</span>
          </div>

          <div className="space-y-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="card-soft rounded-[28px] p-3 flex gap-3 items-center"
              >
                <div className="w-[105px] h-[105px] rounded-[22px] overflow-hidden shrink-0">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 text-right">
                  <h3 className="font-extrabold text-[1.05rem]">{cat.title}</h3>
                  <p className="text-sm text-[#8f7f85] mt-1 leading-7">
                    {cat.desc}
                  </p>

                  <button className="mt-3 rounded-[16px] px-4 py-2 bg-[#fff4f7] border border-[#f0dde4] text-[#b8914f] font-bold text-sm">
                    عرض التفاصيل
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="px-4 mt-8" id="products">
          <div className="flex items-end justify-between mb-4">
            <div>
              <h2 className="section-title">المنتجات</h2>
              <p className="section-subtitle">مختاراتنا الأكثر طلباً</p>
            </div>
            <button className="rounded-full px-3 py-1.5 text-xs font-bold bg-white border border-[#f0dde4] text-[#b8914f]">
              فلترة
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {products.map((p) => (
              <div
                key={p.id}
                className="card-soft rounded-[30px] p-3 overflow-hidden"
              >
                <div className="rounded-[22px] overflow-hidden bg-[#fff7f9]">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={500}
                    height={500}
                    className="w-full h-[180px] object-cover"
                  />
                </div>

                <div className="mt-3 text-right">
                  <div className="flex items-start justify-between gap-2">
                    <button className="h-9 w-9 rounded-full bg-[#fff7f9] border border-[#f0dde4] text-[#b8914f] shrink-0">
                      ♡
                    </button>
                    <div className="text-right">
                      <h3 className="font-extrabold text-[1rem] leading-6">
                        {p.name}
                      </h3>
                      <p className="text-[#caa76b] font-extrabold text-[1.3rem] mt-1">
                        {p.price}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2">
                    <Stars rating={p.rating} />
                  </div>

                  <div className="grid grid-cols-1 gap-2 mt-3">
                    <button className="gold-btn rounded-[18px] py-2.5 font-bold">
                      اطلب الآن
                    </button>
                    <button className="soft-btn rounded-[18px] py-2.5 font-bold">
                      عرض المنتج
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MEMBERSHIP */}
        <section className="px-4 mt-8">
          <div className="rounded-[30px] p-5 bg-gradient-to-br from-[#fff9fb] via-[#ffeef4] to-[#f8dfe7] border border-[#f0dde4] shadow-[0_15px_35px_rgba(219,181,194,0.18)]">
            <p className="text-[#b8914f] font-bold text-sm">RIO PREMIUM</p>
            <h3 className="text-[1.45rem] font-extrabold mt-2">
              عضوية أنثوية مميزة
            </h3>
            <p className="text-sm text-[#7d6d73] mt-2 leading-7">
              عروض خاصة، أولوية في معرفة الجديد، وتجربة أرقى داخل التطبيق.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="rounded-[22px] bg-white/80 border border-[#f0dde4] p-3 text-center">
                <p className="text-xs text-[#8f7f85]">الخطة</p>
                <p className="font-extrabold mt-1">Premium</p>
              </div>
              <div className="rounded-[22px] bg-white/80 border border-[#f0dde4] p-3 text-center">
                <p className="text-xs text-[#8f7f85]">السعر</p>
                <p className="font-extrabold mt-1">قريباً</p>
              </div>
            </div>

            <button className="gold-btn w-full rounded-[20px] py-3.5 mt-4 font-bold">
              اشترك الآن
            </button>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="px-4 mt-8">
          <div className="flex items-end justify-between mb-4">
            <div>
              <h2 className="section-title">آراء العميلات</h2>
              <p className="section-subtitle">انطباعات حقيقية ولمسة ثقة</p>
            </div>
          </div>

          <div className="space-y-3">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="card-soft rounded-[26px] p-4 text-right"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[#b8914f] font-extrabold">
                    {t.name}
                  </span>
                  <div className="text-[#caa76b] text-sm">★★★★★</div>
                </div>

                <p className="text-sm text-[#7d6d73] mt-2 leading-7">
                  {t.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section className="px-4 mt-8 mb-8">
          <div className="rounded-[30px] bg-white border border-[#f0dde4] p-5 shadow-[0_12px_30px_rgba(0,0,0,0.04)]">
            <p className="text-[#b8914f] font-bold text-sm">عن البراند</p>
            <h2 className="section-title mt-2">Rio Beauty</h2>
            <p className="text-sm text-[#7d6d73] leading-8 mt-3">
              براند يهتم بالتفاصيل، بالجودة، وبأن تكون تجربة العميلة راقية من أول
              لحظة. نختار المنتجات بعناية ليظهر الجمال بشكل ناعم، أنيق، وواثق.
            </p>
          </div>
        </section>
      </div>

      {/* BOTTOM NAV */}
      <nav className="fixed bottom-0 left-0 right-0 z-50">
        <div className="container-mobile px-4 pb-4">
          <div className="rounded-[24px] border border-[#efdde4] bg-white/92 backdrop-blur-xl shadow-[0_18px_35px_rgba(0,0,0,0.08)] px-4 py-3 flex justify-between items-center">
            <button className="text-center text-[#b8914f] font-bold text-sm">
              الرئيسية
            </button>
            <button className="text-center text-[#8f7f85] font-bold text-sm">
              التصنيفات
            </button>
            <button className="text-center text-[#8f7f85] font-bold text-sm">
              المنتجات
            </button>
            <button className="text-center text-[#8f7f85] font-bold text-sm">
              المفضلة
            </button>
            <button className="text-center text-[#8f7f85] font-bold text-sm">
              الحساب
            </button>
          </div>
        </div>
      </nav>

      {/* WHATSAPP FLOAT */}
      <a
        href="https://wa.me/962XXXXXXXXX"
        className="fixed bottom-24 left-5 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_rgba(37,211,102,0.35)] flex items-center justify-center text-xl"
      >
        ✆
      </a>
    </main>
  );
}