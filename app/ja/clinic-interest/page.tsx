import type { Metadata } from "next";
import { DomesticGrowth } from "@/components/domestic-growth";
export const metadata: Metadata = {"title": { absolute: "あなたの地域でRBAクリニック｜公式有料クリニック案内｜RBA" }, "description": "RBAクリニックの公式申込・全額前払い決済をご案内します。", "alternates": {"canonical": "https://riotbasketballacademy.com/ja/clinic-interest"}};
export default function Page(){return <DomesticGrowth mode="interest"/>}
