import Link from "next/link";
import { cookies } from "next/headers";
import { MapPin, Plane, ArrowRight, ChevronRight } from "lucide-react";

interface FamousRegion { name: string; description: string; photo: string; }
interface Country { name: string; code: string; photo: string; description: string; famousRegions: FamousRegion[]; }

export default async function CountryDetails({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const cookieStore =await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch("http://localhost:8000/api/getAllCountries", { cache: "no-store" });
  const countries: Country[] = await res.json();
  const countryData = countries.find(c => c.name === country);

  if (!countryData) return <div className="min-h-screen flex items-center justify-center text-2xl">البلد غير موجود</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50/50 to-white">

      {/* Hero */}
      <div className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <img
          src={countryData.photo}
          alt={countryData.name}
          className="absolute inset-0 w-full h-full object-cover brightness-[0.85]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold drop-shadow-2xl">{countryData.name}</h1>
          <p className="mt-4 text-xl md:text-2xl max-w-3xl drop-shadow-lg line-clamp-3">
            {countryData.description}
          </p>
        </div>
      </div>

      {/* Famous Regions */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12">
          أبرز المناطق السياحية
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {countryData.famousRegions?.slice(0, 3).map((region, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={region.photo}
                  alt={region.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="w-6 h-6 text-teal-600" />
                  <h3 className="text-2xl font-bold text-gray-900">{region.name}</h3>
                </div>
                <p className="text-gray-600 mb-4 line-clamp-3">{region.description}</p>
                <button className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-teal-700 transition">
                  استكشف <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-gradient-to-r from-teal-600 to-cyan-700 rounded-3xl p-10 md:p-12 shadow-2xl text-white overflow-hidden relative">
          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4">{countryData.name }جاهز للسفر إلى</h2>
              <p className="text-lg opacity-90">احجز رحلتك الآن بأفضل الأسعار</p>
            </div>
            <Link
              href={`/main/${country}/flights`}
              className="flex items-center justify-center gap-3 bg-white text-teal-700 font-bold text-xl py-5 px-10 rounded-2xl shadow-xl hover:bg-gray-100 hover:shadow-2xl transition"
            >
              ابحث عن الرحلات <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}