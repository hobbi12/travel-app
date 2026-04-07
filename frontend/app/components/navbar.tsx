import Link from "next/link";
import { cookies } from "next/headers";
import LogoutButton from "./LogoutButton";

export default async function NavBar() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const role = cookieStore.get("role")?.value;

  const isLoggedIn = !!token;
  const isRegularUser = role === 'user';
  const isAdminOrCompanyOwner = role === 'admin' || role === 'company_owner';
  const isSuperAdmin = role === 'superAdmin';

  return (
    <nav className="w-full bg-teal-700 text-white shadow-lg fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold flex items-center gap-2">
          ✈️ TravelApp
        </Link>

        <ul className="hidden md:flex items-center gap-10 font-medium">
          {/* الرئيسية حسب نوع المستخدم */}
          {isRegularUser && (
            <Link href="/" className="hover:text-orange-300 transition">
              الرئيسية
            </Link>
          )}

          {isAdminOrCompanyOwner && (
            <Link href="/admin" className="hover:text-orange-300 transition">
              الرئيسية
            </Link>
          )}

          {isSuperAdmin && (
            <Link href="/superAdmin" className="hover:text-orange-300 transition">
              الرئيسية
            </Link>
          )}

          <Link href="/about" className="hover:text-orange-300 transition">من نحن</Link>
          <Link href="/contact" className="hover:text-orange-300 transition">اتصل بنا</Link>

          {/* رحلاتي: تظهر فقط لليوزر العادي */}
          {isRegularUser && (
            <Link href="/myjournies" className="hover:text-orange-300 transition">
              رحلاتي
            </Link>
          )}
        </ul>

        <div className="flex items-center gap-4">
          {!isLoggedIn ? (
            <>
              <Link 
                href="/auth/login" 
                className="px-5 py-2 bg-white text-teal-700 rounded-full font-medium hover:bg-gray-100 transition"
              >
                تسجيل دخول
              </Link>
              <Link 
                href="/auth/signup" 
                className="px-5 py-2 bg-orange-500 text-white rounded-full font-medium hover:bg-orange-600 transition"
              >
                إنشاء حساب
              </Link>
            </>
          ) : (
            <LogoutButton />
          )}
        </div>
      </div>
    </nav>
  );
}