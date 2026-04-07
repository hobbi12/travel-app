import { cookies } from "next/headers";
import JourniesClient from "./journiesClient";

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

export default async function MyJournies() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  let reservations: Reservation[] = [];

  try {
    const res = await fetch("http://localhost:8000/api/myReservations", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token || ""}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (res.ok) {
      reservations = await res.json();
    }
  } catch (err) {
    console.error("Failed to fetch reservations:", err);
  }

  return <JourniesClient token={token} reservations={reservations} />;
}