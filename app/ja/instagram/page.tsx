import { QuickActions } from "@/components/quick-actions";
import { ClinicEntryList } from "@/components/clinic-entry-list";
import { GrowthClickTracking } from "@/components/growth-click-tracking";
import { miyagiPath } from "@/components/united-miyagi";
import { getMiyagiPayment } from "@/lib/miyagi-united-payments";
import { OkinawaEarlyBird } from "@/components/okinawa-early-bird";
import { OkinawaCampPartnerNotice } from "@/components/okinawa-camp-partner";
import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, Users } from "lucide-react";
import Image from "next/image";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Instagramから参加する・学ぶ",
  description:
    "仙台U12・U15スクールの無料体験相談、全国クリニック、オンライン指導者講習、国際交流、D-HUBへ。選手・保護者・指導者のためのRBA公式入口。",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://riotbasketballacademy.com/ja/instagram" },
  openGraph: {
    title: "次のコートは、ここから。｜RBA",
    description: "クリニックに参加する。指導を学ぶ。世界とつながる。RBAの公式入口。",
    url: "https://riotbasketballacademy.com/ja/instagram",
    images: ["/rba-court-hero.png"],
    type: "website",
    locale: "ja_JP",
  },
};

const track = (path: string, content: string, campaign = "rba_instagram_profile_202610") => {
  const url = new URL(path, "https://riotbasketballacademy.com");
  const params = new URLSearchParams({
    utm_source: "instagram",
    utm_medium: "bio",
    utm_campaign: campaign,
    utm_content: content,
  });
  for (const [key, value] of params) url.searchParams.set(key, value);
  return `${url.pathname}${url.search}${url.hash}`;
};

// Resolve time in a server utility; avoid sampling a clock in React render code.
function currentPromotions() {
  const now = Date.now();
  return {
    shizugawa: now < Date.parse("2026-11-07T09:00:00+09:00"),
    kobe: now < Date.parse("2026-11-23T16:00:00+09:00"),
    torsten: now < Date.parse("2026-11-25T20:00:00+09:00"),
    okinawa: now < Date.parse("2026-12-24T12:00:00+09:00"),
    miyagi: now < Date.parse("2027-02-27T00:00:00+09:00"),
    miyagiCamp: now < Date.parse("2027-02-06T00:00:00+09:00"),
    miyagiEarly: now < Date.parse("2026-12-07T00:00:00+09:00"),
  };
}

export default function InstagramEntryPage() {
  // 11/25 (JST)以降は新規販促カードを表示しない。200名達成時は別途早期停止。
  const { torsten: showTorsten, okinawa: showOkinawa, kobe: showKobe, shizugawa: showShizugawa, miyagi: showMiyagi, miyagiCamp, miyagiEarly } = currentPromotions();
  const miyagiChoices=[{id:"shizugawa",label:"志津川合宿",date:"2/6–7｜小4〜中3｜30名",early:29800,regular:33000}, {id:"rizehope",label:"RIZEHOPE個人参加",date:"2/27–28｜東北小6｜12名",early:22000,regular:24800}].filter(x=>x.id!=="shizugawa"||miyagiCamp);

  return (
    <main className="min-h-screen bg-[#f4f4f1] text-[#151719]">
      <GrowthClickTracking />
      <div className="mx-auto max-w-[860px]">
        <header className="flex items-center justify-between border-b border-neutral-300 px-5 py-4 sm:px-9">
          <a href="/ja" className="flex items-center gap-3" aria-label="RBA公式サイトのトップへ">
            <Image
              src="/rba-logo-original.jpg"
              alt="RBA公式ロゴ"
              width={39}
              height={48}
              className="h-12 w-[39px] border border-neutral-300 bg-white object-contain"
            />
            <span className="text-[11px] font-black leading-[1.25] tracking-[.09em]">
              RIOT BASKETBALL<br />ACADEMY
            </span>
          </a>
          <span className="text-[10px] font-bold tracking-[.12em] text-neutral-600">OFFICIAL / JAPAN</span>
        </header>
        <QuickActions locale="ja"/>

        <section className="px-5 pb-7 pt-10 sm:px-9 sm:pt-14" aria-labelledby="instagram-title">
          <p className="text-[11px] font-bold tracking-[.2em] text-neutral-600">FROM INSTAGRAM</p>
          <h1 id="instagram-title" className="mt-3 text-[clamp(30px,6vw,48px)] font-black leading-[1.12] tracking-[-.045em]">
            RBA公式サイト<br />参加・申込・ショップ
          </h1>
          <p className="mt-3 text-sm leading-6 text-neutral-700">Instagramで見た企画を選んで、公式の詳細ページへ。</p>
          <nav aria-label="よく使う入口" className="mt-5 grid grid-cols-2 gap-2">
            {[{label:"全国クリニック・申込",path:"/ja/opportunities?program=clinic#opportunity-list",id:"schedule"},{label:"RBA UNITED・国際交流",path:"/ja/united",id:"united"},{label:"MY HOME COURT",path:"/ja/my-homecourt",id:"homecourt"},{label:"公式オンラインストア",path:"/ja/store",id:"store"},{label:"指導者向け講習",path:"/ja/d-hub",id:"coach"},{label:"仙台スクール",path:"/ja/sendai-school",id:"sendai"}].map(item=><a key={item.id} href={track(item.path,`quick_${item.id}`)} data-growth-id={`instagram-quick-${item.id}`} className="flex min-h-[50px] items-center justify-between gap-2 border border-neutral-300 bg-white px-3 py-3 text-xs font-black leading-5 hover:border-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900">{item.label}<ArrowUpRight size={16} className="shrink-0" aria-hidden="true"/></a>)}
          </nav>
        </section>

        <section className="mx-5 mb-6 border border-neutral-300 bg-white p-5 sm:mx-9 sm:p-7" aria-labelledby="instagram-clinic-learning-title">
          <h2 id="instagram-clinic-learning-title" className="text-xl font-black leading-tight">RBAクリニックで大切にしていること</h2>
          <p className="mt-2 text-sm leading-7 text-neutral-700">練習した技術を試合で使うために。選手・保護者・地域の指導者のための育成ガイドです。</p>
          <a href={track("/ja/clinic-guide","clinic_learning_guide","rba_clinic_evergreen")} data-growth-id="instagram-clinic-learning-guide" className="mt-4 flex min-h-12 items-center justify-between gap-3 border border-neutral-900 px-4 py-3 text-sm font-black hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2">
            育成ガイド・主催者向け開催相談 <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </section>
        <div className="mx-5 mb-6 sm:mx-9"><ClinicEntryList source="instagram"/></div>
        {showMiyagi&&<section className="mx-5 mb-6 overflow-hidden border-2 border-[#151719] bg-[#ff7900] text-[#151719] sm:mx-9" aria-labelledby="miyagi-instagram-title">
          <div className="p-5 sm:p-7"><p className="text-xs font-black tracking-widest">RBA UNITED / MIYAGI 2027</p><h2 id="miyagi-instagram-title" className="mt-2 text-[28px] font-black leading-tight">合宿から、国際試合へ。</h2><p className="mt-2 text-sm font-bold">どちらか一方からでも参加できます。会員登録は不要です。</p></div>
          <div className="grid gap-px bg-black sm:grid-cols-2">
            {miyagiChoices.map(item=>{const ready=getMiyagiPayment(item.id)?.payable;return <a key={item.id} href={track(miyagiPath+`#${item.id}`,item.id,"miyagi_united_202702")} data-growth-id={`instagram-miyagi-${item.id}`} className="bg-white p-4 text-sm font-black focus-visible:outline-2 focus-visible:outline-offset-[-3px] outline-black"><span className="block text-xs font-bold text-neutral-600">{item.date}</span><span className="mt-1 flex justify-between gap-2">{item.label}<ArrowUpRight size={18} aria-hidden="true"/></span><span className="mt-1 block text-xs">{miyagiEarly?"早期":"通常"}{(miyagiEarly?item.early:item.regular).toLocaleString("ja-JP")}円（税込） · {ready?"受付中":"受付準備中"}</span></a>})}
          </div><a href={track(miyagiPath,"miyagi_overview","miyagi_united_202702")} data-growth-id="instagram-miyagi-overview" className="flex min-h-12 items-center justify-between bg-[#151719] px-4 py-3 text-sm font-black text-white" style={{color:"#fff"}}>開催内容・受付状況を確認する <ArrowUpRight size={18} aria-hidden="true"/></a>
        </section>}

        <section className="mx-5 mb-6 border-2 border-[#10233f] bg-white px-5 py-6 text-[#10233f] sm:mx-9 sm:px-7" aria-labelledby="instagram-sendai-school-title">
          <p className="text-[11px] font-black tracking-[.12em] text-[#735c48]">SENDAI / TAIHAKU · SCHOOL TRIAL</p>
          <h2 id="instagram-sendai-school-title" className="mt-3 text-[27px] font-black leading-[1.3] tracking-[-.04em] sm:text-[34px]">仙台の小学生・中学生へ。<br />チームはそのまま、もっと学ぼう。</h2>
          <p className="mt-3 text-[14px] leading-7 text-[#42556d]">U12は金曜、U15 SKILL UPは木曜が基本。所属チームを変えずに、技術・判断・少人数ゲームを学ぶスクールです。会場・体験日・費用は受付後に個別に確認できます。</p>
          <a href={track("/ja/sendai-school","sendai_school_trial","sendai_school_202611")} data-growth-id="instagram-sendai-school-trial" className="mt-5 flex min-h-[54px] items-center justify-between gap-3 bg-[#10233f] px-5 py-4 text-[14px] font-black text-white" style={{color:"#fff"}}>
            U12・U15の体験を無料相談する <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <p className="mt-3 text-[11px] leading-5 text-[#52627a]">※相談送信は無料。体験参加・入会・決済は自動で確定しません。GREAM U15クラブへの入団とは別です。</p>
        </section>

        {showTorsten && (
          <section className="mx-5 overflow-hidden bg-[#17191b] text-white sm:mx-9" aria-labelledby="featured-title">
            <div className="border-b border-white/20 px-5 py-4 sm:px-7">
              <p className="text-[11px] font-bold tracking-[.18em] text-neutral-300">FEATURED / 11.25 ONLINE</p>
            </div>
            <div className="px-5 py-7 sm:px-7 sm:py-9">
              <p className="text-[12px] font-bold text-neutral-200">練習では入る。試合では打てない。</p>
              <h2 id="featured-title" className="mt-3 text-[30px] font-black leading-[1.12] tracking-[-.045em] sm:text-[43px]">
                シュートを、<br />試合の判断につなげる。
              </h2>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                TORSTEN LOIBL ONLINE CLINIC Vol.2。シュート技術、スペーシング、練習設計、試合での判断を90分で考えます。
              </p>
              <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-white/20 pt-5 text-[12px]">
                <div><span className="block text-neutral-400">開催</span><strong className="mt-1 block text-sm">11/25（水）20:00〜21:30</strong></div>
                <div><span className="block text-neutral-400">形式</span><strong className="mt-1 block text-sm">Zoom・日本語逐次通訳</strong></div>
                <div><span className="block text-neutral-400">LIVE（税込）</span><strong className="mt-1 block text-lg">¥3,300</strong></div>
                <div><span className="block text-neutral-400">録画（税込）</span><strong className="mt-1 block text-lg">¥4,400</strong><span className="block text-[10px] text-neutral-400">配信開始後30日間</span></div>
              </div>
              <a
                className="mt-6 flex min-h-14 items-center justify-between gap-3 bg-white px-5 py-3 font-black text-[#17191b] transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                href={track("/ja/events/torsten-loibl-online-clinic", "featured_torsten", "torsten_vol2_20261125")}
                data-cta="torsten_vol2" data-growth-id="instagram-featured-torsten"
              >
                講習の内容・申込方法を見る <ArrowUpRight size={20} aria-hidden="true" />
              </a>
              <p className="mt-3 text-[11px] leading-5 text-neutral-400">公式案内 → 専用Googleフォーム → フォーム送信後、選択プランの決済へ。</p>
            </div>
          </section>
        )}

        {showShizugawa && <section className="mx-5 mt-5 border border-[#0b3542] bg-[#e6ece6] p-5 text-[#0b3542] sm:mx-9 sm:p-7" aria-labelledby="shizugawa-feature-title">
          <p className="text-xs font-black tracking-widest">11.7–8 / 宮城・南三陸</p>
          <h2 id="shizugawa-feature-title" className="mt-3 text-3xl font-black leading-tight">海と森の志津川で、<br/>次のプレーへ。</h2>
          <p className="mt-4 text-sm leading-7">攻守が変わった瞬間に、見て、選んで、動き出す。<br/>小4〜中3｜宿泊25,000円・日帰り1日6,600円（食事代別）。</p>
          <a data-growth-id="instagram-shizugawa-details" href={track("/ja/events/shizugawa-development-camp-2026", "shizugawa_feature", "shizugawa_20261107")} className="mt-5 flex min-h-14 items-center justify-between bg-[#0b3542] px-4 py-3 text-sm font-black" style={{color:"#fff"}}>志津川キャンプの詳細・お申し込み <ArrowUpRight size={18}/></a>
          <p className="mt-3 text-xs leading-6">ホームページからお申し込みいただけます。参加条件は受付後にRBAからご案内します。</p>
        </section>}
        {showKobe && <section className="mx-5 mt-5 border-2 border-black bg-[#ff7900] p-5 sm:mx-9 sm:p-7" aria-labelledby="kobe-feature-title">
          <p className="text-xs font-black tracking-widest">11.21–23 / 兵庫・たつの</p>
          <h2 id="kobe-feature-title" className="mt-3 text-3xl font-black leading-tight">練習した技術を、<br/>試合で使える力へ。</h2>
          <p className="mt-4 text-sm font-bold leading-7">小5〜中3。半日6,600円・日帰り11,000円。<br/>宿泊せずに通える育成キャンプです。</p>
          <a href={track("/ja/events/kobe-development-camp-2026","kobe_feature","kobe_20261121")} data-cta="kobe-camp-details" data-growth-id="instagram-kobe-details" className="mt-5 flex min-h-14 items-center justify-between bg-black px-4 py-3 text-sm font-black text-white" style={{color:"#fff"}}>内容・参加プランを相談する <ArrowUpRight size={18}/></a>
          <p className="mt-3 text-xs leading-6">会場・宿泊条件は最終調整中。決済前にご相談ください。</p>
        </section>}
        {showOkinawa && (
          <section className="mx-5 mt-5 border border-[#d95100] bg-[#ff761b] p-5 text-[#151719] sm:mx-9 sm:mt-7 sm:p-7" aria-labelledby="okinawa-feature-title">
            <p className="text-[11px] font-black tracking-[.12em]">PICK UP / OKINAWA INTERNATIONAL CAMP</p>
            <h2 id="okinawa-feature-title" className="mt-3 text-[32px] font-black leading-[1.2] tracking-[-.04em] sm:text-[44px]">沖縄で、<br />世界の仲間とバスケ。</h2>
            <p className="mt-4 text-[18px] font-black leading-7 sm:text-xl">2026年12月22日（火）〜24日（木）</p>
            <p className="mt-1 text-sm font-bold">7〜18歳対象 · 国際ユースキャンプ · 2泊3日</p>
            <p className="mt-4 text-sm leading-6">海外の選手と練習・ゲーム・交流。<br />お友達と一緒の参加も、ご相談ください。</p>
            <OkinawaEarlyBird compact/>
            <OkinawaCampPartnerNotice locale="ja"/>
            <a className="mt-5 flex min-h-14 items-center justify-between gap-3 bg-[#151719] px-5 py-4 text-sm font-black text-white transition-colors hover:bg-[#333] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151719] sm:text-base"
              href={track("/ja/events/okinawa-international-camp-2026", "featured_okinawa_details", "okinawa_camp_20261222")}
              style={{ color: "#fff" }} data-cta="okinawa_camp_details" data-growth-id="instagram-okinawa-details">沖縄キャンプの詳細・参加案内 <ArrowUpRight size={20} className="shrink-0" aria-hidden="true" /></a>
            <a className="mt-3 flex min-h-12 items-center justify-between gap-3 border border-[#151719] bg-white px-4 py-3 text-sm font-black transition-colors hover:bg-[#fff5eb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151719]"
              href={track("/ja/events/okinawa-international-camp-2026/apply", "featured_okinawa_japan", "okinawa_camp_20261222")}
              data-cta="okinawa_camp_japan" data-growth-id="instagram-okinawa-japan">国内参加プランと料金を確認 <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" /></a>
            <p className="mt-3 text-xs font-medium leading-5">国内参加はRBAが窓口です。沖縄県民割引：通い27,500円／宿泊39,600円（税込・1名）。詳細ページで適用条件をご確認ください。</p>
          </section>
        )}

        <div className="px-5 py-7 sm:px-9"><a href={track("/ja/opportunities","all_opportunities")} data-growth-id="instagram-all-opportunities" className="flex min-h-12 items-center justify-between border border-neutral-300 bg-white px-4 py-3 text-sm font-bold">すべての開催予定・料金を見る <ArrowUpRight size={18} aria-hidden="true"/></a></div>

        <section className="mx-5 mb-9 border border-[#313336] bg-[#191b1d] px-5 py-7 text-white sm:mx-9 sm:px-7" aria-labelledby="national-host-heading">
          <p className="text-[11px] font-black tracking-[.16em] text-[#ffa66b]">FOR TEAMS & LOCAL ORGANISERS</p>
          <h2 id="national-host-heading" className="mt-3 text-[25px] font-black leading-tight tracking-[-.04em]">
            あなたの地域に、RBAを。
          </h2>
          <p className="mt-3 text-sm leading-7 text-neutral-300">
            チーム訪問・地域合同・3回の継続開催。全国から地域ホスト・クラブの開催相談を受け付けています。
          </p>
          <a href={track("/ja/national-clinic-tour", "national_host_feature")} data-cta="instagram-national-tour" data-growth-id="instagram-national-tour"
             className="mt-5 flex min-h-12 items-center justify-between gap-3 bg-white px-4 py-3 text-sm font-black text-[#191b1d] hover:bg-neutral-200">
            開催の仕組み・無料相談を見る <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="mt-3 text-[11px] leading-5 text-neutral-400">開催確約・料金発生はありません。会場・内容・費用は事前に確認します。</p>
        </section>

        <section className="border-y border-neutral-300 bg-white px-5 py-10 sm:px-9" aria-labelledby="first-time-heading">
          <p className="text-[11px] font-bold tracking-[.18em] text-neutral-500">FIRST TIME HERE?</p>
          <h2 id="first-time-heading" className="mt-2 text-[25px] font-black tracking-[-.03em]">はじめてRBAを知った方へ。</h2>
          <p className="mt-3 text-sm leading-7 text-neutral-700">
            RBAは、育成年代のバスケットボールを中心に、全国クリニック、指導者教育、国際交流を行っています。単発の参加で終わらせず、次の挑戦につなげることを大切にしています。
          </p>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            <a className="flex items-center justify-between border border-neutral-300 px-4 py-3 text-sm font-bold hover:bg-neutral-100" href={track("/ja/players", "for_players")}>選手の方 <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="flex items-center justify-between border border-neutral-300 px-4 py-3 text-sm font-bold hover:bg-neutral-100" href={track("/ja/families", "for_families")}>保護者の方 <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="flex items-center justify-between border border-neutral-300 px-4 py-3 text-sm font-bold hover:bg-neutral-100" href={track("/ja/coaches", "for_coaches")}>指導者の方 <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="mt-6 flex flex-wrap gap-5 text-[13px] font-bold">
            <a className="inline-flex items-center gap-2 underline underline-offset-4" href={track("/ja/journal", "free_journal")}><BookOpen size={17} aria-hidden="true" /> 無料JOURNALで学ぶ</a>
            <a className="inline-flex items-center gap-2 underline underline-offset-4" href={track("/ja/national-clinic-tour", "national_clinic_host_inquiry")}><Users size={17} aria-hidden="true" /> チーム開催を相談する</a>
          </div>
        </section>

        <footer className="px-5 pb-12 pt-8 sm:px-9">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-bold text-neutral-600">
            <span>RIOT BASKETBALL ACADEMY / JAPAN</span>
            <a href="/ja" className="inline-flex items-center gap-1 underline underline-offset-4">公式サイトへ <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
          <p className="mt-5 text-[11px] leading-5 text-neutral-500">
            申し込み・決済は各企画の公式案内をご確認ください。RBA IDの登録だけで有料会員になることはありません。
          </p>
        </footer>
      </div>
    </main>
  );
}

