import type { Metadata } from "next";
import { ChibaStreet } from "./chiba-street";
import "../backbone.css";
import "./chiba-street.css";

export const metadata: Metadata = {
  title: "BACKBONE CHIBA 2027 ROUND 1 | 2月21日（日）",
  description: "勝負の中で、育つ。2027年2月21日（日）、神崎町立神崎中学校体育館。小1〜中3、個人参加、育成クリニックと3×3。",
  alternates: { canonical: "https://riotbasketballacademy.com/backbone/chiba" },
  openGraph: { title:"BACKBONE CHIBA / ROUND 1",description:"THE GAME IS THE CLASSROOM. 2027.02.21 / 千葉・神崎",images:["/rba-logo-original.jpg"] }
};

export default function ChibaChapter() {
  const enabled = process.env.BACKBONE_CHIBA_2027_PAYMENTS_ENABLED === "true" && process.env.BACKBONE_CHIBA_2027_APPROVED_PRICE === "6600" && process.env.BACKBONE_CHIBA_2027_APPROVED_CAPACITY === "60" && Boolean(process.env.BACKBONE_CHIBA_2027_TERMS_VERSION && process.env.BACKBONE_CHIBA_2027_STRIPE_SECRET_KEY && process.env.BACKBONE_CHIBA_2027_STRIPE_WEBHOOK_SECRET && process.env.BACKBONE_CHIBA_2027_SUPABASE_SERVICE_ROLE_KEY && process.env.NEXT_PUBLIC_SUPABASE_URL);
  const media = process.env.BACKBONE_CHIBA_2027_APPROVED_VIDEO_PATH;
  const video = media && /^\/backbone-media\/[a-zA-Z0-9_-]+\.mp4$/.test(media) ? media : undefined;
  return <ChibaStreet paymentsEnabled={enabled} termsVersion={enabled ? process.env.BACKBONE_CHIBA_2027_TERMS_VERSION : undefined} video={video}/>;
}
