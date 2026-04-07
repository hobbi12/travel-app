import Link from "next/link";

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50/70 to-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-teal-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.15)_0%,transparent_60%)]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            تواصل معنا
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            نحن هنا لمساعدتك في أي استفسار عن الرحلات، الحجوزات أو الشراكات
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Contact Info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                تواصل بسهولة
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                فريق الدعم جاهز للرد عليك خلال ساعات العمل. اختر الطريقة اللي تناسبك.
              </p>
            </div>

            <div className="grid gap-8">
              {[
                {
                  icon: "📧",
                  title: "البريد الإلكتروني",
                  value: "support@explorer.travel",
                  desc: "نرد خلال 24 ساعة",
                },
                {
                  icon: "📞",
                  title: "الهاتف",
                  value: "+963 939 638 859",
                  desc: "من الأحد إلى الخميس 9 ص – 6 م",
                },
                {
                  icon: "💬",
                  title: "الواتساب",
                  value: "+963 958 927 133",
                  desc: "دعم فوري (متوفر 24/7)",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-5 bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition"
                >
                  <div className="text-4xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-teal-700 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-900 font-medium">{item.value}</p>
                    <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-teal-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center md:text-left">
              أرسل رسالتك
            </h2>

            <form className="text space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  className="w-full px-5 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition"
                  placeholder="محمد أحمد"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  className="w-full px-5 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition"
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  رقم الهاتف (اختياري)
                </label>
                <input
                  type="tel"
                  className="w-full px-5 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition"
                  placeholder="+961 ..."
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  الرسالة
                </label>
                <textarea
                  rows={5}
                  className="w-full px-5 py-3 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition resize-none"
                  placeholder="اكتب استفسارك هنا..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-xl transition shadow-md hover:shadow-lg mt-4"
              >
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-16 my-20 bg-teal-800 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            نحن هنا من أجلك
          </h2>
          <p className="text-lg opacity-90 mb-8">
            لا تتردد في التواصل معنا في أي وقت – فريق Explorer جاهز لمساعدتك
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="mailto:support@explorer.travel"
              className="bg-white text-teal-800 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition shadow"
            >
              راسلنا عبر الإيميل
            </a>
            <Link
              href="https://wa.me/qr/TOGTE5BPRXLSJ1"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-medium transition shadow"
            >
              تواصل عبر واتساب
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}