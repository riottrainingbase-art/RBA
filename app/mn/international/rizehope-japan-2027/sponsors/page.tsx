import type { Metadata } from "next";
import { MongolianHub } from "@/components/mongolian-hub";
import { RizehopeSponsors, rizehopeRegistrationOpen } from "@/components/rizehope-sponsors";

export const metadata: Metadata = {
  title: "Ивээн тэтгэлгийн 안내｜RIZEHOPE JAPAN 2027 | RBA",
  description: "2027 оны 2-р сарын 27・28, Мияги, Шибата. U12 олон улсын солилцооны тэмцээн RIZEHOPE JAPAN 2027-ийн ивээн тэтгэлгийн 안내. Хөрөнгийн зарцуулалт(үйл ажиллагааны төсөв ¥466,200 задаргаа), Нэрэмжит түнш ¥500,000(санал)・Main Partner ¥300,000・Official Partner ¥150,000・Community Partner ¥100,000, эрхүүд(нүүр хуудасны баннер, байрны нобори, тэмцээний футболк, хөтөлбөр, SNS, MC танилцуулга, тайлан). Өргөдлийн эцсийн хугацаа 2027 оны 1-р сарын 12.",
  alternates: { canonical: "https://riotbasketballacademy.com/mn/international/rizehope-japan-2027/sponsors" },
};
export const dynamic = "force-dynamic";

export default function Page() {
  const open = rizehopeRegistrationOpen();
  return (
    <MongolianHub bare>
      <RizehopeSponsors locale="mn" open={open} />
    </MongolianHub>
  );
}
