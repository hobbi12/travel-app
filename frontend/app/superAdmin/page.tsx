import { cookies } from "next/headers";
import SuperAdminClient from "./superAdminClient";

interface User {
  _id: string;
  username: string;
  email: string;
  role: "user" | "admin" | "company_owner" | "superAdmin";
  company?: { name: string };
  createdAt: string;
}

export default async function SuperAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  let users: User[] = [];

  try {
    const res = await fetch("http://localhost:8000/api/getAllUsers", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token || ""}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",        // SSR حقيقي
    });

    if (res.ok) {
      users = await res.json();
    }
  } catch (error) {
    console.error("Failed to fetch users from server:", error);
  }

  return <SuperAdminClient initialUsers={users} token={token} />;
}