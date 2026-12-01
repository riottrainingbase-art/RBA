import type { Metadata } from "next";
import { ChibaStreet } from "./chiba-street";
import { chibaPaymentsEnabled, CHIBA_TERMS } from "@/lib/backbone-chiba-2027";
export const dynamic = "force-dynamic";
import "../backbone.css";
import "./chiba-street.css";

export const metadata: Metadata = {
  title: "BACKBONE CHIBA 2027 ROUND 1 | 2月21日（日）",
  description: "勝負の中で、育つ。2027年2月21日（日）、神崎町立神崎中学校体育館。小1〜中3、個人参加、育成クリニックと3×3。",
  alternates: { canonical: "https://riotbasketballacademy.com/backbone/chiba" },
  openGraph: { title:"BACKBONE CHIBA / ROUND 1",description:"THE GAME IS THE CLASSROOM. 2027.02.21 / 千葉・神崎",images:["/rba-logo-original.jpg"] }
};

export default function ChibaChapter() {
  const enabled = chibaPaymentsEnabled();
  const media = process.env.BACKBONE_CHIBA_2027_APPROVED_VIDEO_PATH;
  const video = media && /^\/backbone-media\/[a-zA-Z0-9_-]+\.mp4$/.test(media) ? media : undefined;
  return <ChibaStreet paymentsEnabled={enabled} termsVersion={enabled ? CHIBA_TERMS() : undefined} video={video}/>;
}
