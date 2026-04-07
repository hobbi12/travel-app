// app/company/dashboard/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";

interface CountryRef {
  _id: string;
  name: string;
}
interface Journey {
  _id:string
  company:Company
  companyName: string;
  fromCountry: CountryRef;
  toCountry: CountryRef;
  date: string;
  time: string;
  totalSeats: number;
  availableSeats: number;
  price: number;
  description?: string;
}
interface Company{
  _id: string;
  name:string;
  logo:string
}
export default async function CompanyDashboard() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    const username = cookieStore.get("username")?.value;
    
    // const companyName = cookieStore.get("username")?.value;
    // const handleCreateJourney=()=>{
    //   fetch(`http://localhost:8000/api/createNewJourney`,{
    //     headers:{
    //         Authorization: `Bearer ${token}`,
    //     },
    //     body:JSON.stringify({
          
    //     })
    //   })
    // }
  // لو ما مسجل دخول → رجعله للـ login
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 bg-white rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4">يرجى تسجيل الدخول</h2>
          <Link
            href="/auth/login"
            className="inline-block bg-teal-600 text-white px-8 py-3 rounded-lg hover:bg-teal-700"
          >
            تسجيل الدخول
          </Link>
        </div>
      </div>
    );
  }
    const res=await fetch(`http://localhost:8000/api/getJourniesByCompanyName`,{
        // cache:'no-store'
        headers:{
            Authorization: `Bearer ${token}`,
        }
    })
    if (!res.ok) {
        return <div className="p-10 text-center text-red-600">حدث خطأ أثناء جلب الرحلات</div>;
    }
    const data=await res.json()
    const companyName=await data.companyName
    const journeys:Journey[]=await data.journeys
  return (
    <div className="min-h-screen py-16 bg-gradient-to-b from-teal-50/50 to-white">
      {/* Header */}
      <div className="bg-teal-700 text-end text-white py-10">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-bold">
            لوحة تحكم الشركة
          </h1>
          <p className="mt-2 text-lg opacity-90">
               <span className="text-2xl text-teal-950 font-bold">{companyName || "شركتك"} </span> في إدارة , <span className="text-2xl text-teal-950 font-bold">{username} </span>مرحباً 
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
            <p className="text-sm text-gray-600">إجمالي الرحلات</p>
            <p className="text-3xl font-bold text-teal-700 mt-2">{journeys.length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
            <p className="text-sm text-gray-600">المقاعد المتاحة</p>
            <p className="text-3xl font-bold text-teal-700 mt-2">
              {journeys.reduce((sum, j) => sum + j.availableSeats, 0)}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
            <p className="text-sm text-gray-600">الإيرادات المتوقعة</p>
            {/* <p className="text-3xl font-bold text-teal-700 mt-2">
              $
              {journeys.reduce((sum, j) => sum + j.price * (j.totalSeats - j.availableSeats), 0)}
            </p> */}
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
            <p className="text-sm text-gray-600">نسبة الحجز</p>
            <p className="text-3xl font-bold text-teal-700 mt-2">
              {journeys.length > 0
                ? Math.round(
                    (journeys.reduce((sum, j) => sum + (j.totalSeats - j.availableSeats), 0) /
                      journeys.reduce((sum, j) => sum + j.totalSeats, 0)) *
                      100
                  )
                : 0}
              %
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-end gap-4 mb-10">
          <Link
            href="/admin/addJourney"
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium shadow transition"
          >
            + إضافة رحلة جديدة
          </Link>
          <Link
            href="/company/edit-profile"
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium shadow transition"
          >
            تعديل بيانات الشركة
          </Link>
        </div>

        {/* Journeys Table */}
        {journeys.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-12 text-center">
            <h3 className="text-2xl font-bold text-gray-700 mb-4">
              لا توجد رحلات بعد
            </h3>
            <p className="text-gray-600 mb-6">
              أضف رحلتك الأولى الآن وبدء بيع التذاكر
            </p>
            <Link
              href="/company/add-journey"
              className="inline-block bg-teal-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-teal-700"
            >
              إضافة رحلة جديدة
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow overflow-hidden border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px]">
                <thead className="bg-teal-700 text-white">
                  <tr>
                    <th className="px-6 py-4 text-right">الرحلة</th>
                    <th className="px-6 py-4 text-right">من</th>
                    <th className="px-6 py-4 text-right">إلى</th>
                    <th className="px-6 py-4 text-right">التاريخ والوقت</th>
                    <th className="px-6 py-4 text-right">السعر</th>
                    <th className="px-6 py-4 text-center">المقاعد</th>
                    <th className="px-6 py-4 text-center">متاح</th>
                    <th className="px-6 py-4 text-center">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {journeys.map((journey) => (
                    <tr key={journey._id} className="hover:bg-teal-50/40">
                      <td className="px-6 py-5 text-right font-medium">
                        {companyName}
                      </td>
                      <td className="px-6 py-5 text-right">
                        {journey.fromCountry.name}
                      </td>
                      <td className="px-6 py-5 text-right">
                        {journey.toCountry.name}
                      </td>
                      <td className="px-6 py-5 text-right">
                        {new Date(journey.date).toLocaleDateString("ar-EG")} • {journey.time}
                      </td>
                      <td className="px-6 py-5 text-right font-semibold text-teal-700">
                        ${journey.price}
                      </td>
                      <td className="px-6 py-5 text-center">{journey.totalSeats}</td>
                      <td className="px-6 py-5 text-center font-medium">
                        <span
                          className={
                            journey.availableSeats > 10
                              ? "text-green-600"
                              : journey.availableSeats > 0
                              ? "text-orange-600"
                              : "text-red-600"
                          }
                        >
                          {journey.availableSeats}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-center">
                        <Link
                          href={`/company/journey/${journey._id}`}
                          className="text-teal-600 hover:text-teal-800 font-medium"
                        >
                          تعديل
                        </Link>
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