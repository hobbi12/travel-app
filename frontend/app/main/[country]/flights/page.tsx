// app/main/[country]/flights/page.tsx

import FlightsClient from "./FlightsClient";
import { cookies } from "next/headers";

interface CountryRef {
  _id: string;
  name: string;
}
interface Fl {
  _id: string;
  company: Cm;
  companyName: string;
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
export default async function FlightsPage({
  params,
}: {
  params: Promise<{ country: string }>;
})
{
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const { country } = await params;

  const res = await fetch("http://localhost:8000/api/getAllJournies", {
    cache: "no-store",
  });

  const data: Fl[] = await res.json();
  const filtered = data.filter(
    f => f.toCountry.name === country
  );

  return (
    <FlightsClient
      token={token}
      journeys={filtered}
      country={country}
    />
  );
}
