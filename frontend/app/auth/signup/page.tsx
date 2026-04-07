"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, User, Mail, Lock } from "lucide-react";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignUp = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "حدث خطأ أثناء التسجيل");
        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setError("مشكلة في الاتصال بالخادم");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 flex items-center justify-center py-16">
      <div className="w-full max-w-md my-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-teal-100">
          <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-10 text-center">
            <MapPin className="w-12 h-12 text-white mx-auto mb-4 drop-shadow-md" />
            <h1 className="text-4xl font-bold text-white">Explorer</h1>
            <p className="text-teal-100 mt-2">انضم إلينا واكتشف العالم</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleSignUp(); }} className="p-8 space-y-5">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-teal-500" />
              <input
                className="w-full pl-12 pr-4 py-3.5 bg-teal-50/40 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition"
                type="text"
                placeholder="اسم المستخدم"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-teal-500" />
              <input
                className="w-full pl-12 pr-4 py-3.5 bg-teal-50/40 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition"
                type="email"
                placeholder="البريد الإلكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-teal-500" />
              <input
                className="w-full pl-12 pr-4 py-3.5 bg-teal-50/40 border border-teal-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition"
                type="password"
                placeholder="كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold py-3.5 rounded-xl hover:brightness-110 hover:shadow-lg transition mt-2"
            >
              إنشاء حساب
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}