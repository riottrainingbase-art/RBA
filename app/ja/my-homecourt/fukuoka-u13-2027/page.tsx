import type { Metadata } from "next";
import { FukuokaU13Landing } from "@/components/fukuoka-u13-recruitment";
import { GrowthClickTracking } from "@/components/growth-click-tracking";

export const metadata: Metadata = {
  title: "福岡U13国際交流2027｜選手・協力者・指導者募集｜MY HOME COURT",
  description: "日比国際バスケットボール交流を福岡で検討中。無料の参加・協力意向登録。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/my-homecourt/fukuoka-u13-2027" },
};
export default function Page() { return <><GrowthClickTracking/><FukuokaU13Landing/></>; }
