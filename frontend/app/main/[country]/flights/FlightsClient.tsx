"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface CountryRef {
  _id: string;
  name: string;
}
interface Fl {
  _id: string;
  company: Cm;
  fromCountry: CountryRef;
  toCountry: CountryRef;
  date: string;
  time: string;
  availableSeats: number;
  price: number;
}
interface Cm{
  name:string
}
interface Reservation {
  _id: string;
  journeyId: Fl;
  seatsBooked: number;
  status: string;
}
export default function FlightsClient({
  token,
  journeys,
  country,
}: {
  token?: string;
  journeys: Fl[];
  country: string;
}) {
  const [bookedIds, setBookedIds] = useState<string[]>([]);
  const router=useRouter()
  useEffect(() => {
    console.log(journeys)
    const fetchedReservation=async()=>{
      if (!token){
        setBookedIds([])
        return
      } ;
      try{
        const res = await fetch(`http://localhost:8000/api/myReservations`,{
          headers:{
            Authorization:`Bearer ${token}`
          }
        });
        if(!res.ok){
            throw new Error("Failed to fetch reservations"); 
        }
        const data: Reservation[] = await res.json();
        console.log(data)
        const ids=data.map(elem=>elem.journeyId._id)
        setBookedIds(ids)
          // console.log(journeys)

      }catch(error){
        console.error("Error fetching reservations:", error)
        setBookedIds([]); // fallback آمن
      }
    }
    fetchedReservation()
}, [token]);

  const handleReserve = async (journeyId: string) => {
    if (!token) {
      alert("Please login first");
      return;
    }

    const res = await fetch("http://localhost:8000/api/reservSeat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        journeyId,
        seatsBooked: 1,
      }),
    });

    if (!res.ok) {
      alert("Something went wrong");
      return;
    }

    setBookedIds(prev => [...prev, journeyId]);
    router.refresh();
  };


  const handleCancel = async (journeyId: string) => {
    const res = await fetch("http://localhost:8000/api/cancelReservSeat", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        journeyId,
        seatsBooked: 1,
      }),
    });

    if (!res.ok) {
      alert("Something went wrong");
      return;
    }

    setBookedIds(prev => prev.filter(id => id !== journeyId));
    router.refresh();
  };


  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50/70 to-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            <span className="text-teal-500">{country}</span> رحلات إلى 
          </h1>
          <p className="text-lg text-gray-600">
            اختر رحلتك المفضلة واحجز بسهولة
          </p>
        </div>

        {journeys.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <p className="text-xl text-gray-600">لا توجد رحلات متاحة حالياً إلى {country}</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead>
                  <tr className="bg-teal-700 text-white">
                    <th className="px-6 py-5 text-left font-semibold">الشركة</th>
                    <th className="px-6 py-5 text-left font-semibold">من</th>
                    <th className="px-6 py-5 text-left font-semibold">إلى</th>
                    <th className="px-6 py-5 text-left font-semibold">التاريخ</th>
                    <th className="px-6 py-5 text-left font-semibold">السعر</th>
                    <th className="px-6 py-5 text-left font-semibold">عدد المقاعد المتاحة</th>
                    <th className="px-6 py-5 text-center font-semibold">الحجز</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {journeys.map((f) => (
                    <tr
                      key={f._id}
                      className="hover:bg-teal-50/50 transition-colors duration-150"
                    >
                      <td className="px-6 py-5 font-medium text-gray-900">
                        {f.company.name}
                      </td>
                      <td className="px-6 py-5 text-gray-700">
                        {f.fromCountry.name}
                      </td>
                      <td className="px-6 py-5 text-gray-700">
                        {f.toCountry.name}
                      </td>
                      <td className="px-6 py-5 text-gray-700">
                        {f.date.slice(0, 10)}
                      </td>
                      <td className="px-6 py-5">
                        <span className="font-semibold text-teal-700">
                          {f.price} $
                        </span>
                      </td>
                      <td className="px-6 py-5 text-gray-700">
                        {f.availableSeats}
                      </td>
                      <td className="px-6 py-5 text-center">
                        {bookedIds.includes(f._id) ? (
                          <button
                            onClick={() => handleCancel(f._id)}
                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-lg font-medium transition shadow-sm hover:shadow"
                          >
                            إلغاء الحجز
                          </button>
                        ) : f.availableSeats === 0 ? (
                          <button
                            disabled
                            className="bg-gray-400 text-white px-8 py-2.5 rounded-lg cursor-not-allowed"
                          >
                            لا يوجد مقاعد
                          </button>
                        ) : (
                          <button
                            onClick={() => handleReserve(f._id)}
                            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-2.5 rounded-lg font-medium transition shadow-sm hover:shadow"
                          >
                            حجز
                          </button>
                        )}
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