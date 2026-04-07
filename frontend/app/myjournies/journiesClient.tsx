"use client";

import { useState } from "react";
import Link from "next/link";
// import type { Reservation } from "../types";
export interface CountryRef {
  name: string;
}

export interface CompanyRef {
  name: string;
  logo?: string;
}

export interface Journey {
  _id: string;
  company: CompanyRef;
  fromCountry: CountryRef;
  toCountry: CountryRef;
  date: string;
  time: string;
  price: number;
}

export interface Reservation {
  _id: string;
  journeyId: Journey;
  seatsBooked: number;
  status: string;
  createdAt?: string;
}
interface Props {
  token?: string | null;
  reservations: Reservation[];
}

export default function JourniesClient({ token, reservations: initialReservations }: Props) {
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);

  const handleCancel = async (journeyId: string) => {
    if (!token) {
      alert("يرجى تسجيل الدخول");
      return;
    }

    // if (!confirm("هل أنت متأكد من إلغاء الحجز؟")) return;

    try {
      const res = await fetch("http://localhost:8000/api/cancelReservSeat", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ journeyId, seatsBooked: 1 }),
      });

      if (res.ok) {
        // إزالة الحجز من الـ state محليًا
        setReservations(prev => prev.filter(r => r.journeyId._id !== journeyId));
        // alert("تم إلغاء الحجز بنجاح");
    //   } else {
    //     alert("فشل في إلغاء الحجز");
    //   }
    }} catch (err) {
      console.error(err);
      alert("حدث خطأ أثناء إلغاء الحجز");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50/60 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl my-9 md:text-5xl font-bold text-gray-900 mb-10 text-center">
          رحلاتي المحجوزة
        </h2>

        {reservations.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
            <p className="text-xl text-gray-600 font-medium">
              لم تقم بحجز أي رحلة بعد
            </p>
            <p className="text-gray-500 mt-3">
              ابدأ بالبحث عن وجهتك المفضلة الآن
            </p>
            <Link
              href="/"
              className="inline-block mt-8 text-white bg-teal-700 font-bold text-lg px-10 py-4 rounded-full shadow-2xl hover:bg-teal-600 transition"
            >
              ابحث عن رحلات الآن
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-teal-700 text-white">
                  <tr>
                    <th className="px-6 py-5 text-right font-semibold">الشركة</th>
                    <th className="px-6 py-5 text-right font-semibold">من</th>
                    <th className="px-6 py-5 text-right font-semibold">إلى</th>
                    <th className="px-6 py-5 text-right font-semibold">التاريخ</th>
                    <th className="px-6 py-5 text-right font-semibold">الوقت</th>
                    <th className="px-6 py-5 text-right font-semibold">المقاعد</th>
                    <th className="px-6 py-5 text-right font-semibold">السعر</th>
                    <th className="px-6 py-5 text-center font-semibold">الإجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {reservations.map((r) => (
                    <tr
                      key={r._id}
                      className="hover:bg-teal-50/40 transition-colors duration-150"
                    >
                      <td className="px-6 py-5 font-medium text-gray-900 text-right">
                        {r.journeyId?.company?.name || "تم حذف الرحلة"}
                      </td>
                      <td className="px-6 py-5 text-gray-700 text-right">
                        {r.journeyId?.fromCountry?.name}
                      </td>
                      <td className="px-6 py-5 text-gray-700 text-right">
                        {r.journeyId?.toCountry?.name}
                      </td>
                      <td className="px-6 py-5 text-gray-700 text-right">
                        {r.journeyId?.date ? new Date(r.journeyId.date).toLocaleDateString("ar-EG") : "-"}
                      </td>
                      <td className="px-6 py-5 text-gray-700 text-right">
                        {r.journeyId?.time || "-"}
                      </td>
                      <td className="px-6 py-5 text-center text-gray-900 font-medium">
                        {r.seatsBooked}
                      </td>
                      <td className="px-6 py-5 text-right">
                        <span className="font-semibold text-teal-700">
                          {r.journeyId?.price} $
                        </span>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <button 
                          onClick={() => handleCancel(r.journeyId._id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-medium transition shadow-sm hover:shadow"
                        >
                          إلغاء الحجز
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}