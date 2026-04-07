"use client";

import { useState } from "react";

interface User {
  _id: string;
  username: string;
  email: string;
  role: "user" | "admin" | "company_owner" | "superAdmin";
  company?: { name: string };
  createdAt: string;
}

interface Props {
  initialUsers: User[];
  token?: string | null;
}

export default function SuperAdminClient({ initialUsers, token }: Props) {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [showAddForm, setShowAddForm] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user" as "user" | "admin" | "company_owner",
    company: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return alert("يرجى تسجيل الدخول");

    try {
      const res = await fetch("http://localhost:8000/api/addUserBySuperVisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("تم إضافة المستخدم بنجاح");
        setShowAddForm(false);
        setFormData({ username: "", email: "", password: "", role: "user", company: "" });
        window.location.reload();
      } else {
        const data = await res.json();
        alert(data.message || "فشل في الإضافة");
      }
    } catch (err) {
      alert("حدث خطأ أثناء الإضافة");
    }
  };

  const handleDelete = async (userId: string, username: string) => {
    if (!confirm(`هل أنت متأكد من حذف ${username}؟`)) return;
    if (!token) return alert("يرجى تسجيل الدخول");

    try {
      const res = await fetch("http://localhost:8000/api/deleteUserBySuperAdmin", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ userId }),
      });

      if (res.ok) {
        alert(`تم حذف ${username} بنجاح`);
        setUsers(users.filter(u => u._id !== userId));
      } else {
        const data = await res.json();
        alert(data.message || "فشل في الحذف");
      }
    } catch (err) {
      alert("حدث خطأ أثناء الحذف");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-teal-800">
            لوحة تحكم <span className="text-blue-600">السوبر أدمن</span>
          </h1>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="w-full sm:w-auto bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-xl font-medium transition flex items-center justify-center gap-2"
          >
            {showAddForm ? "إغلاق النموذج" : "+ إضافة مستخدم جديد"}
          </button>
        </div>

        {/* نموذج الإضافة */}
        {showAddForm && (
          <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 mb-10">
            <h2 className="text-2xl font-semibold mb-6 text-center sm:text-right">إضافة مستخدم جديد</h2>
            <form onSubmit={handleAddUser} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="text"
                name="username"
                placeholder="اسم المستخدم"
                value={formData.username}
                onChange={handleInputChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500"
              />
              <input
                type="email"
                name="email"
                placeholder="البريد الإلكتروني"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500"
              />
              <input
                type="password"
                name="password"
                placeholder="كلمة المرور"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500"
              />
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500"
              >
                <option value="user">مستخدم عادي</option>
                <option value="admin">أدمن</option>
                <option value="company_owner">صاحب شركة</option>
              </select>

              {(formData.role === "admin" || formData.role === "company_owner") && (
                <input
                  type="text"
                  name="company"
                  placeholder="اسم الشركة"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-teal-500 md:col-span-2"
                />
              )}

              <button
                type="submit"
                className="md:col-span-2 bg-teal-700 hover:bg-teal-800 text-white font-bold py-4 rounded-2xl transition text-lg"
              >
                إضافة المستخدم
              </button>
            </form>
          </div>
        )}

        {/* الجدول - Responsive */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-teal-700 text-white">
                <tr>
                  <th className="px-4 sm:px-6 py-5 text-right font-semibold">اسم المستخدم</th>
                  <th className="px-4 sm:px-6 py-5 text-right font-semibold hidden sm:table-cell">الإيميل</th>
                  <th className="px-4 sm:px-6 py-5 text-right font-semibold">الدور</th>
                  <th className="px-4 sm:px-6 py-5 text-right font-semibold hidden md:table-cell">الشركة</th>
                  <th className="px-4 sm:px-6 py-5 text-right font-semibold hidden lg:table-cell">تاريخ الإنشاء</th>
                  <th className="px-4 sm:px-6 py-5 text-center font-semibold">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-teal-50 transition-colors">
                    <td className="px-4 sm:px-6 py-5 font-medium">{user.username}</td>
                    <td className="px-4 sm:px-6 py-5 text-gray-600 hidden sm:table-cell">{user.email}</td>
                    <td className="px-4 sm:px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                        user.role === "superAdmin" ? "bg-purple-100 text-purple-700" :
                        user.role === "admin" ? "bg-blue-100 text-blue-700" :
                        user.role === "company_owner" ? "bg-orange-100 text-orange-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {user.role === "superAdmin" ? "سوبر أدمن" :
                         user.role === "admin" ? "أدمن" :
                         user.role === "company_owner" ? "صاحب شركة" : "مستخدم"}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-5 text-gray-600 hidden md:table-cell">
                      {user.company?.name || "-"}
                    </td>
                    <td className="px-4 sm:px-6 py-5 text-gray-500 text-sm hidden lg:table-cell">
                      {new Date(user.createdAt).toLocaleDateString("ar-EG")}
                    </td>
                    <td className="px-4 sm:px-6 py-5 text-center">
                      <button
                        onClick={() => handleDelete(user._id, user.username)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition w-full sm:w-auto"
                      >
                        حذف
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}