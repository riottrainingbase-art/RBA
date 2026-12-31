import type { Metadata } from "next";
import { JapanYouthHoops } from "@/components/japan-youth-hoops";

export const metadata: Metadata = {
  title: "Japan Youth Hoops — Membership for Overseas Coaches | Riot Basketball Academy",
  description:
    "A membership for coaches, academies and parents outside Japan: the free Japan Youth Development Blueprint, the weekly Japan Youth Hoops Insider letter, the full hosting handbook, and an eight-module coaching curriculum from Riot Basketball Academy, Sendai.",
  alternates: { canonical: "https://riotbasketballacademy.com/international/japan-youth-hoops" },
  openGraph: {
    title: "Japan Youth Hoops — Membership for Overseas Coaches",
    description:
      "How Japan develops young players, in your inbox every week. Free guide, handbook series and coaching curriculum from Riot Basketball Academy, Sendai.",
    url: "https://riotbasketballacademy.com/international/japan-youth-hoops",
    type: "website",
  },
};

export default function Page() {
  return <JapanYouthHoops />;
}
