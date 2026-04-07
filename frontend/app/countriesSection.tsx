"use client";

import { useState } from "react";
import Link from "next/link";

interface Country {
  name: string;
  photo: string;
  description: string;
  famousRegions: any[];
}

export default function CountriesSection({
  countries,
}: {
  countries: Country[];
}) {
  const STEP = 4;
  const [visibleCount, setVisibleCount] = useState(STEP);

  const showMore = () => {
    setVisibleCount((prev) => prev + STEP);
  };

  const showLess = () => {
    setVisibleCount(STEP);
    window.scrollTo({ top: 700, behavior: "smooth" }); // يرجع لفوق شوي
  };

  const visibleCountries = countries.slice(0, visibleCount);

  return (
    <section className=" px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {visibleCountries.map((country) => (
              <Link
                key={country.name}
                href={`/main/${country.name}`}
                className="group block bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={country.photo}
                    alt={country.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">
                    {country.name}
                  </h3>

                  <p className="text-gray-600 line-clamp-2 mb-4">
                    {country.description || "اكتشف أجمل المناطق والرحلات المتاحة في " + country.name}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-teal-600 font-semibold">
                      استكشف الآن →
                    </span>
                    <span className="text-sm text-gray-500">
                      {country.famousRegions?.length || 0} مناطق شهيرة
                    </span>
                  </div>
                </div>
              </Link>
        ))}
      </div>

      {/* Buttons */}
      <div className="text-center mt-12 flex justify-center gap-4">
        {visibleCount < countries.length && (
          <button
            onClick={showMore}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full transition-all shadow-lg hover:shadow-xl"
          >
            عرض المزيد
          </button>
        )}

        {visibleCount > STEP && (
          <button
            onClick={showLess}
            className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-full transition-all shadow-lg hover:shadow-xl"
          >
            إخفاء
          </button>
        )}
      </div>
    </section>
  );
}
