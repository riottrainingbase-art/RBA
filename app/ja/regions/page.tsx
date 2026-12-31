import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, ListChecks, Map, MapPinned, ShieldCheck, UserRoundCog, UsersRound } from "lucide-react";
import { SiteFrame } from "@/components/site-frame";
import { NetworkMaps } from "@/components/network-maps";
import { japanLocationProfiles, japanPoints, plannedJapanPoints } from "@/components/network-data";
import { namedRecords } from "@/components/regions-records-data";
import { RegionsRecords } from "@/components/regions-records";
import regionsStyles from "@/components/regions-records.module.css";

export const metadata: Metadata = {
  title: { absolute: "RBA全国活動マップ｜バスケットボール育成クリニック・キャンプ・地域拠点" },
  description:
    "Riot Basketball Academy（RBA）の全国活動マップ。国土地理院の地理院タイルを背景に、これまでの活動地域、今後の開催予定、地域ごとの詳細ページ、確認済みの地域責任者情報を一つの地図から確認できます。",
  keywords: [
    "RBA 全国",
    "バスケットボール クリニック 全国",
    "ミニバス クリニック",
    "U12 バスケ クリニック",
    "U15 バスケ クリニック",
    "バスケットボール キャンプ",
    "Riot Basketball Academy",
  ],
  alternates: { canonical: "https://riotbasketballacademy.com/ja/regions" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "RBA全国活動マップ｜地域から育成機会を探す",
    description: "活動実績、開催予定、地域ごとの詳細情報を全国地図から確認できるRBAの地域ネットワーク。",
    url: "https://riotbasketballacademy.com/ja/regions",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "website",
    images: ["https://riotbasketballacademy.com/rba-court-hero.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RBA全国活動マップ",
    description: "地域からRBAの育成機会を探す。",
    images: ["https://riotbasketballacademy.com/rba-court-hero.png"],
  },
};

const steps = [
  ["01", "地図から探す", "番号または地域名を選ぶと、その場所の活動内容、都道府県・市区町村などの地域情報、地図上の代表地点を確認できます。"],
  ["02", "地域ごとのページで詳しく見る", "継続して開催している地域から、順次専用ページを整備します。これまでの活動、次回の予定、その地域で大切にする育成方針を一つにまとめます。"],
  ["03", "地域責任者を明確にする", "地域責任者が正式に決まった拠点から、氏名と役割を掲載します。役割が確認できていない段階では、推測で名前を載せません。"],
  ["04", "地域から次の機会へ", "地域のクリニックだけで終わらず、Development Camp、RBA UNITED、指導者向けの学び、Japan × Asiaの交流へと選択肢を広げます。"],
] as const;

export default function RegionsPage() {
  const prefectures = new Set<string>();
  for (const point of japanPoints) {
    const profile = japanLocationProfiles[point.id];
    if (profile) prefectures.add(profile.prefecture[1]);
  }
  for (const record of namedRecords) prefectures.add(record.prefecture);

  const stats = {
    activity: japanPoints.length,
    planned: plannedJapanPoints.length,
    prefectures: prefectures.size,
    named: namedRecords.length,
  };

  const pageJson = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "RBA全国活動マップ",
    url: "https://riotbasketballacademy.com/ja/regions",
    inLanguage: "ja",
    dateModified: "2026-12-31",
    isPartOf: {
      "@type": "WebSite",
      name: "Riot Basketball Academy",
      url: "https://riotbasketballacademy.com/",
    },
    about: ["日本 バスケットボール クリニック", "ミニバス", "U12", "U15", "育成キャンプ", "地域育成"],
  };

  const breadcrumbJson = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "RBA", item: "https://riotbasketballacademy.com/ja" },
      { "@type": "ListItem", position: 2, name: "全国活動マップ", item: "https://riotbasketballacademy.com/ja/regions" },
    ],
  };

  return (
    <SiteFrame locale="ja">
      <div className="journal-hub journal-cms regions-hub">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJson) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }} />

        <section className="journal-cms-hero section-pad">
          <p className="section-index">RBA JAPAN / NATIONAL NETWORK</p>
          <h1>
            全国の活動を、<br />
            一枚の地図から。
          </h1>
          <p>
            「どこで活動しているのか」「次はどこで参加できるのか」「その地域の詳しい情報はどこで見られるのか」を、
            一つの地図から探せるようにしました。背景地図には国土地理院の地理院タイルを使用し、
            地図上の位置は各地域の代表地点をもとに表示しています。
          </p>
          <div className="homecourt-launch-actions">
            <Link className="button button-dark" href="#network">
              全国地図を見る <MapPinned size={17} />
            </Link>
            <Link className="button button-light" href="/ja/opportunities">
              募集中の活動を見る <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className="homecourt-product-preview section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">CURRENT NETWORK</p>
              <h2>活動実績と開催予定を分けて表示。</h2>
            </div>
            <p>
              これまでに開催した地域と、これから開催を予定している地域は明確に分けて表示します。
              どこまでが実績で、どこからが予定なのかが一目で分かるようにしています。
            </p>
          </div>
          <div className={`homecourt-preview-grid ${regionsStyles.statsGrid}`}>
            <article><MapPinned /><span>ACTIVITY RECORD</span><h3>{stats.activity}</h3><p>現在、活動実績として掲載している地域・地点です。</p></article>
            <article><Map /><span>PREFECTURES</span><h3>{stats.prefectures}</h3><p>活動実績のある都道府県です。地図の地点と、実名で掲載する活動記録から集計しています。</p></article>
            <article><ListChecks /><span>NAMED RECORDS</span><h3>{stats.named}</h3><p>相手先やプログラムの名前とともに掲載する活動記録です。掲載の根拠を確認できた記録のみを載せています。</p></article>
            <article><Compass /><span>PLANNED</span><h3>{stats.planned}</h3><p>今後の開催予定として、活動実績とは分けて掲載している地域・地点です。</p></article>
            <article><UsersRound /><span>REGIONAL PAGE</span><h3>EXPANDING</h3><p>佐賀を最初の専用地域ページとして整備し、継続して開催している地域へ順次広げます。</p></article>
            <article><UserRoundCog /><span>REGIONAL LEAD</span><h3>READY</h3><p>地域責任者が正式に決まった地域から、確認済みの氏名と役割を掲載します。</p></article>
          </div>
          <p className={regionsStyles.asof}>掲載数は2026年12月31日時点のものです。実施記録と公式発表に基づき集計しており、開催予定は活動実績に含めていません。</p>
        </section>

        <section className="section-pad"><h2>福岡・佐賀で、育成の次の一歩を。</h2><p>福岡をアジアとの育成・交流の重点地域へ。継続的な活動と、地域で協力する仲間づくりを進めます。</p><div className="homecourt-launch-actions"><Link className="button button-dark" href="/ja/fukuoka">RBA福岡・協力の相談 →</Link><Link className="button button-light" href="/ja/saga">RBA佐賀・参加と開催の相談 →</Link></div></section>
        <section className="access-promise section-pad"><p className="section-index">RBA OKINAWA / INFORMATION</p><div><h2>沖縄の活動と、会員・保護者の相談先。</h2><p>参加できる活動、参加中の活動に関する相談、コーチ募集を目的別にまとめています。</p><Link className="button button-dark" href="/ja/okinawa">沖縄の活動・相談案内を見る →</Link></div></section>
        <NetworkMaps locale="ja" japanOnly />

        <RegionsRecords />

        <section className="journal-evidence-standard section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">HOW THE NETWORK GROWS</p>
              <h2>
                全国に広がっても、<br />
                情報の基準をそろえる。
              </h2>
            </div>
            <p>
              拠点数だけを増やすのではなく、場所、活動実績、次回の予定、地域責任者、詳細ページを同じ基準で整理して公開します。
            </p>
          </div>
          <div className="journal-evidence-grid">
            {steps.map(([n, title, body]) => (
              <article key={n}>
                <span>{n} / NETWORK STANDARD</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="homecourt-plan-separation section-pad">
          <div className="homecourt-plan-intro">
            <p className="section-index">REGIONAL LEAD / FUTURE READY</p>
            <h2>
              地域責任者の情報は、<br />
              確認できたものだけを掲載する。
            </h2>
            <p>
              各拠点には「地域責任者」の情報欄を用意しています。
              氏名と役割が正式に確認できるまでは「確認後に掲載」とし、候補者や未確認の名前は公開しません。
            </p>
          </div>
          <div className="homecourt-plan-grid">
            <article className="homecourt-plan-card">
              <UserRoundCog />
              <span>WHEN CONFIRMED</span>
              <h3>確認済みの氏名・役割を掲載</h3>
              <p>地域責任者や開催コーディネーターなど、正式な役割が確認できた時点で掲載します。</p>
            </article>
            <article className="homecourt-plan-card">
              <ShieldCheck />
              <span>BEFORE CONFIRMATION</span>
              <h3>未確認の名前は載せない</h3>
              <p>本人の同意や役割の確認が取れていない段階では、名前を公開せず「確認後に掲載」とします。</p>
            </article>
          </div>
        </section>

        <section className="access-promise section-pad">
          <p className="section-index">RBA OKINAWA / COACH RECRUITMENT</p>
          <div>
            <h2>沖縄で、日常の育成環境を一緒につくるコーチを募集しています。</h2>
            <p>
              県外からコーチが来る日だけではなく、沖縄の子どもたちが継続して学べる環境をつくるため、
              現地で指導に関わっていただける方を探しています。まずは月2〜4回程度から相談できます。
            </p>
            <Link className="text-link" href="/ja/okinawa-coach">
              沖縄コーチ募集を見る <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <section className="access-promise section-pad"><p className="section-index">LOCAL DEVELOPMENT</p><div><h2>近くで参加したい。地域で指導に関わりたい。</h2><p>お近くで参加したい方や、指導・運営に協力したい方のご希望を伺っています。会場や指導者の準備が整った地域から、体験会と継続開催を検討します。</p><Link className="button button-dark" href="/ja/regional-program">地域スクールについて相談する</Link></div></section><section className="network-release section-pad">
          <MapPinned />
          <div>
            <p className="section-index">BUILD A REGIONAL HUB</p>
            <h2>
              あなたの地域にも、<br />
              継続できる育成機会を。
            </h2>
            <p>
              体育館、地域のチーム、指導者、企業・団体などと連携し、一度きりで終わらない開催の形をつくります。
              開催候補地は活動実績と分けて扱い、確定した情報から順に公開します。
            </p>
          </div>
          <div>
            <Link className="button button-member" href="/ja/regional-host">
              地域開催について見る <ArrowRight size={16} />
            </Link>
            <Link className="text-link" href="/ja/contact">
              RBAに相談する <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </SiteFrame>
  );
}

