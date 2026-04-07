import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50/70 to-white">
      {/* Hero صغير */}
      <section className="relative py-20 md:py-28 bg-teal-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.2)_0%,transparent_50%)]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            من نحن
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            منصة سياحية عربية تساعدك تكتشف العالم وتحجز رحلاتك بكل سهولة وثقة
          </p>
        </div>
      </section>

      {/* القصة / المهمة */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000"
              alt="فريق السفر"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
            <div className=" text-end">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              قصتنا
            </h2>
            <div className="space-y-5 text-lg text-gray-700 leading-relaxed">
              <p>
                بدأت فكرة <span className="font-semibold text-teal-700">Explorer</span> من شغف حقيقي بالسفر واكتشاف أماكن جديدة، ومن إحساس كبير بصعوبة إيجاد رحلات مناسبة وسعرها معقول في منطقتنا
              </p>
              <p>
                نحن فريق صغير لكن متحمس، نعمل على بناء منصة بسيطة وشفافة تساعد المسافرين العرب يلاقوا الرحلات اللي تناسبهم – سواء كانت رحلة يومية قريبة أو مغامرة بعيدة
              </p>
              <p>
                هدفنا الأساسي: نسهّل عليك السفر، نوفرلك أفضل الأسعار، ونعطيك تجربة حجز مريحة وآمنة
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* القيم */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            قيمنا الأساسية
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "الشفافية",
                desc: "أسعار حقيقية بدون رسوم مخفية أو مفاجآت.",
              },
              {
                title: "السهولة",
                desc: "حجز بثلاث خطوات فقط، واجهة عربية مريحة.",
              },
              {
                title: "الثقة",
                desc: "دعم عملاء 24/7 وشراكات مع شركات طيران موثوقة.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-teal-100 rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-2xl font-bold text-teal-700 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="my-20 py-20 bg-teal-700 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            جاهز تبدأ رحلتك معنا؟
          </h2>
          <p className="text-xl mb-10 opacity-90">
            ابحث عن وجهتك المفضلة واحجز بكل ثقة
          </p>
          <Link
            href="/"
            className="inline-block bg-white text-teal-700 font-bold text-lg px-10 py-4 rounded-full shadow-lg hover:bg-gray-100 transition"
          >
            ابحث عن رحلات الآن
          </Link>
        </div>
      </section>
    </div>
  );
}