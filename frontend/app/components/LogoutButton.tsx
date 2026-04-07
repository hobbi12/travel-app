"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // مهم جدًا  
      });

      if (!res.ok) {
        alert("Logout failed");
        return;
      }

      router.replace("/auth/login");
      router.refresh(); // مهم لتحديث الـ Navbar
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-blue-600 p-2 rounded-3xl mx-2 text-white"
    >
      Logout
    </button>
  );
}
