import Link from "next/link";
import CountriesSection from "./countriesSection";

interface FamousRegion {
  name: string;
  description: string;
  photo: string;
}

interface Country {
  name: string;
  code: string;
  photo: string;
  description: string;
  famousRegions: FamousRegion[];
}

export default async function Home() {
  const res = await fetch("http://localhost:8000/api/getAllCountries", {
    cache: "no-store",
  });
  const countries: Country[] = await res.json();
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50/70 via-white to-white font-sans text-gray-900 py-18">
      {/* Hero Section – أكبر وأقوى مع Search bar */}
      <section className="relative h-[85vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://thumbs.dreamstime.com/b/lonely-white-sand-beach-green-palm-trees-blue-sea-bright-sunny-sky-white-clouds-background-paradise-tropical-island-ocean-relax-143775305.jpg"
            alt="Travel hero"
            className="w-full h-full object-cover brightness-[0.75]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 drop-shadow-2xl">
            اكتشف العالم <br className="hidden sm:block" />
            مع رحلاتنا المميزة
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto drop-shadow-lg">
            رحلات يومية وأسبوعية – أسعار حقيقية – حجز سهل – تجارب لا تُنسى في المنطقة والعالم العربي
          </p>
          <p className="mt-8 text-lg opacity-90">
            أكثر من 1500 رحلة يومية • أفضل الأسعار مضمونة
          </p>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              وجهات مميزة تنتظرك
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              اختر بلدك المفضل وابدأ رحلتك الآن – رحلات مباشرة وآمنة
            </p>
          </div>
          <CountriesSection countries={countries} />
        </div>
      </section>

    </div>
  );
}