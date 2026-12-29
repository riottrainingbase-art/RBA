import { ClinicEntryGuide } from "@/components/clinic-entry-guide";
import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Handshake,
  MapPinned,
  Repeat2,
  ShieldCheck,
} from "lucide-react";
import { SiteFrame } from "@/components/site-frame";

const enquiryUrl = "https://form.jotform.com/262648437888073";

export const metadata: Metadata = {
  title: "全国出張クリニック｜開催のご相談 | Riot Basketball Academy",
  description:
    "地域にかかわらず子どもたちに学ぶ機会を届けるRBA。全国クリニックの育成理念、保護者の方へ、開催希望・地域開催の無料相談。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/ja/national-clinic-tour",
  },
  openGraph: {
    title: "あなたの街に、RBAを。｜全国クリニック開催相談",
    description: "その日に学んだことを、次の練習や試合へ。チームや地域の指導者の皆さまから開催のご相談を受け付けています。",
    url: "https://riotbasketballacademy.com/ja/national-clinic-tour",
    type: "website",
    locale: "ja_JP",
    images: ["/rba-court-hero.png"],
  },
};

const formats = [
  {
    num: "01",
    kicker: "TEAM VISIT",
    title: "いつものチーム練習に伺います",
    description:
      "相手や味方の動きを見て、自分で判断し、技術を使う。普段の練習に取り入れられる内容を選手と一緒に実践します。ご希望に応じて、指導者の方とも振り返ります。",
    audience: "小学生・中学生・高校生などのチーム向け",
    points: ["普段の体育館を活用", "年代と課題に合わせた内容", "次の練習へつながる振り返り"],
  },
  {
    num: "02",
    kicker: "REGIONAL CLINIC",
    title: "地域のチームと一緒に開催",
    description:
      "一つのチームだけでは開催が難しいときは、近隣のチームと一緒に開催する方法もあります。参加者の募集や当日の運営、費用について、地域の主催者と相談します。",
    audience: "地域クラブ・指導者・主催団体向け",
    points: ["複数チーム合同で開催", "地域の主催者と役割を分担", "対象年代・定員・費用は事前に確認"],
  },
  {
    num: "03",
    kicker: "DEVELOPMENT SERIES",
    title: "何度か訪問し、普段の練習につなげる",
    description:
      "クリニックで学んだことを普段の練習で試し、次に訪問した際に一緒に振り返ります。3〜6か月で3回程度を目安に、無理のない日程をご相談します。",
    audience: "継続して選手の成長を支えたいチーム・主催者向け",
    points: ["初回の課題を確認", "次回に変化を振り返る", "次回の日程はご相談のうえ決定"],
  },
] as const;

const steps = [
  ["01", "開催相談", "開催したい地域や時期、選手の年代、人数などを分かる範囲でお知らせください。ご相談は無料です。"],
  ["02", "開催のご希望を伺う", "体育館の利用条件、参加者の募集方法、担当者、交通・宿泊費、開催回数をご相談します。"],
  ["03", "内容と費用をご案内", "指導内容、担当コーチ、費用の総額、集金方法、安全管理、キャンセル・返金条件を確認し、書面で合意します。"],
  ["04", "参加者を募集して開催", "会場と運営条件が決まってから募集を始めます。参加者の個人情報や写真の取り扱いにも配慮します。"],
  ["05", "振り返りと次の開催", "ご希望に応じて、次の練習で取り組むことや、3か月後・半年後の再開催をご相談します。"],
] as const;

const frequentlyAsked = [
  {
    q: "体育館が決まっていなくても相談できますか？",
    a: "はい。開催したい地域や時期が分かれば大丈夫です。体育館の利用条件や費用を施設管理者に確認し、開催が決まってから参加者を募集します。",
  },
  {
    q: "小さなクラブでも呼べますか？",
    a: "はい、小規模なクラブからもご相談いただけます。少人数のチームへの訪問や、近隣チームとの合同開催、主催者がまとめて費用を負担する方法も検討できます。必要な人数は会場や移動費などに応じてご案内します。",
  },
  {
    q: "開催料金はいくらですか？",
    a: "費用は指導時間や担当コーチの人数、開催地によって異なります。交通費や宿泊費、会場費、安全管理などに必要な費用を含め、お支払いの前に総額と内訳をお伝えします。ご相談と初回のお見積もりは無料です。",
  },
  {
    q: "年に複数回、定期開催できますか？",
    a: "はい。初回の指導内容や運営を振り返り、ご希望に応じて約3か月後の訪問や3回の継続指導をご相談します。次回開催は自動更新や強制継続にはなりません。",
  },
  {
    q: "全国すべての地域ですぐ開催できますか？",
    a: "47都道府県から開催相談を受け付けています。ただし、日程や体育館、担当コーチの都合によっては、ご希望に沿えない場合もあります。未確定の開催予定は、確定した日程と区別してご案内します。",
  },
  {
    q: "相談フォームを送ると料金や予約金が発生しますか？",
    a: "いいえ。ご相談の時点では料金も予約金もかかりません。成人のご担当者と日程、会場、費用、役割分担、支払期日、キャンセル条件を書面で合意した後に、お支払い方法をご案内します。",
  },
] as const;

export default function NationalClinicTourPage() {
  return (
    <SiteFrame locale="ja">
      <div className="bg-[#f6f5f2] text-[#151719]">
        <section className="relative overflow-hidden bg-[#111214] text-white" aria-labelledby="tour-headline">
          <div className="absolute inset-y-0 right-0 hidden w-[49%] lg:block">
            <Image src="/rba-court-hero.png" alt="" fill priority sizes="(min-width: 1024px) 49vw, 100vw" className="object-cover opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111214] via-[#111214]/35 to-[#111214]/25" />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-9 sm:pb-24 sm:pt-24 lg:py-28">
            <div className="max-w-[720px]">
              <p className="text-[11px] font-black tracking-[.22em] text-[#f3a567]">RBA NATIONAL CLINIC NETWORK</p>
              <h1 id="tour-headline" className="mt-5 text-[clamp(36px,6vw,78px)] font-black leading-[1.13] tracking-[-.06em]">
                あなたの街に、<br />RBAを。
              </h1>
              <p className="mt-6 max-w-[610px] text-[16px] font-semibold leading-8 text-white/90 sm:text-lg">
                住んでいる地域や所属するチームによって、子どもたちの学ぶ機会が決まらないように。自分で考え、試し、普段の練習につなげるために、RBAは全国の体育館へ伺います。
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={enquiryUrl}
                  className="inline-flex min-h-14 items-center justify-between gap-5 bg-[#ff791f] px-6 py-4 text-[15px] font-black text-[#151719] transition-colors hover:bg-[#ff974d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff791f]"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="national-tour-hero-host-enquiry"
                >
                  開催について無料で相談する <ArrowUpRight size={19} aria-hidden="true" />
                </a>
                <a href="#why-clinic" data-cta="national-tour-why-clinic" className="inline-flex min-h-14 items-center justify-between gap-4 border border-white/50 px-6 py-4 text-sm font-bold text-white hover:bg-white/10">
                  保護者の皆さまへ｜開催の目的 <ArrowDown size={19} aria-hidden="true" />
                </a>
              </div>
              <p className="mt-4 text-xs leading-6 text-white/65">ご相談と初回のお見積もりは無料です。フォームを送っただけで予約や料金が発生することはありません。</p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-px border-x border-b border-[#dedbd5] bg-[#dedbd5] sm:grid-cols-3" aria-label="開催方針">
          {[
            ["全国", "47都道府県から開催相談を受付"],
            ["3つ", "地域の事情に合わせた開催方式"],
            ["継続", "次の練習・次の開催を見据えた設計"],
          ].map(([top, bottom]) => (
            <div className="bg-white px-6 py-7 sm:px-8" key={top}>
              <p className="text-3xl font-black tracking-[-.05em]">{top}</p>
              <p className="mt-2 text-[13px] leading-6 text-neutral-600">{bottom}</p>
            </div>
          ))}
        </section>

        <section id="why-clinic" className="bg-[#f6f5f2]" aria-labelledby="why-clinic-title">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-9 sm:py-24">
            <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
              <div>
                <p className="text-xs font-black tracking-[.16em] text-[#a14c16]">FOR PLAYERS &amp; FAMILIES</p>
                <h2 id="why-clinic-title" className="mt-3 text-[clamp(32px,5vw,58px)] font-black leading-[1.18] tracking-[-.05em]">なぜRBAは、<br />全国でクリニックをするのか。</h2>
                <p className="mt-6 text-lg font-bold leading-9">住んでいる場所や、所属するチームだけで、子どもたちの学ぶ機会が決まってほしくないからです。</p>
                <p className="mt-5 text-sm leading-8 text-neutral-700">RBAが届けたいのは、特別な技を覚えるだけの時間ではありません。相手や味方を見て、自分で考え、選び、試す。失敗したら、何が起きたかを考えてもう一度挑戦する。その経験を、どの地域の子どもたちにも届けたいと考えています。</p>
                <p className="mt-4 text-sm leading-8 text-neutral-700">クリニックは選手を選抜する場でも、所属チームを変えてもらうための場でもありません。日頃指導してくださる地域の指導者を尊重し、普段の練習をより豊かにする、もう一つの学びの機会をつくります。</p>
                <p className="mt-6 border-l-4 border-[#ff791f] pl-5 text-lg font-black leading-8">評価のためではなく、成長につながる経験のために。</p>
              </div>
              <figure className="m-0">
                <div className="overflow-hidden bg-[#dedbd5]">
                  <Image src="/images/journal/saga-winter-2026/IMG_7009.webp" width={900} height={1200} sizes="(min-width: 1024px) 36vw, 100vw" className="h-auto w-full object-contain" alt="2026年12月、佐賀WINTER CLINICに参加した選手たちと指導者の集合写真" />
                </div>
                <figcaption className="mt-3 text-xs leading-6 text-neutral-600">佐賀WINTER CLINIC 2026の開催記録。写真の協賛表示は当該開催のものです。<a className="ml-1 font-bold underline underline-offset-4" href="/ja/journal/saga-winter-clinic-2026-report">開催報告を見る</a></figcaption>
              </figure>
            </div>
            <div className="mt-11 grid gap-px border border-neutral-300 bg-neutral-300 md:grid-cols-3">
              {[
                ["機会を広げる", "身近な会場で、新しい指導や違う仲間に触れる。現在の所属・競技経験にかかわらず、年代と内容が合えば参加を検討できます。"],
                ["自分で判断する", "基礎技術や身体の動きを、相手・味方・空間との関係の中で使う。正解を教えるだけでなく、自分で選んだプレーを振り返ります。"],
                ["日常につなげる", "一日で全てが変わるとは約束しません。次の練習で試したいことを一つ持ち帰り、いつものチームで続けていくことを大切にします。"],
              ].map(([title,body])=><article key={title} className="bg-white p-6 sm:p-7"><h3 className="text-xl font-black tracking-[-.025em]">{title}</h3><p className="mt-3 text-sm leading-7 text-neutral-700">{body}</p></article>)}
            </div>
            <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12" id="parents">
              <div>
                <h3 className="text-[clamp(26px,4vw,38px)] font-black leading-tight tracking-[-.04em]">保護者の皆さまへ。<br />子どもの学びを、一緒に支える。</h3>
                <p className="mt-4 text-sm leading-8 text-neutral-700">うまくできたかどうかだけでなく、何を見て、何を考えて、何を試したかに耳を傾けてください。成長の速度は一人ひとり違います。RBAも保護者の皆さまと同じ方向を向き、一緒に学ぶ環境をつくりたいと思っています。</p>
              </div>
              <div className="grid gap-3">
                {[
                  ["参加前", "子ども自身が「何を試してみたいか」を聞いてみてください。体調や経験も尊重し、無理に参加を促さないでください。"],
                  ["参加中", "成功だけでなく挑戦も見守ってください。見学できる場合は、コートの外からの細かな指示や他の選手との比較を控えることも支援です。"],
                  ["参加後", "「何ができた？」だけでなく「何に気づいた？」「次の練習で何を試す？」と聞いてみてください。子どもの言葉を待ち、普段の練習につなげます。"],
                ].map(([title,body])=><article key={title} className="border border-neutral-300 bg-white p-5"><h4 className="font-black">{title}</h4><p className="mt-2 text-sm leading-7 text-neutral-700">{body}</p></article>)}
              </div>
            </div>
            <div className="mt-9 border border-neutral-300 bg-white p-6 sm:p-7">
              <h3 className="text-xl font-black">参加を検討する前に確認できること</h3>
              <div className="mt-4 divide-y divide-neutral-200">
                {[
                  ["技術に自信がなくても参加できますか？", "対象年代・対象レベルをご確認ください。参加条件に合えば経験年数や試合での結果だけで判断しません。練習内容・人数は会場や参加者に応じて調整します。"],
                  ["今のチームを辞めたり、別のスクールに入ったりする必要はありますか？", "ありません。所属チームを続けながら学ぶ機会です。チームの予定やルールがある場合は、ご家庭で確認してご参加ください。"],
                  ["参加すると必ず上達しますか？", "上達の度合いや進路・選抜・勝利を保証する企画ではありません。学ぶきっかけをつくり、本人の理解や普段の練習につなげることを目指します。"],
                  ["料金や安全面、見学はどのように決まりますか？", "対象・定員・指導内容・総額・キャンセル条件・緊急対応・保険の取扱い・見学可否は、開催ごとの正式募集前に整理してお知らせします。撮影・掲載への同意を参加条件にはしません。"],
                ].map(([q,a])=><details key={q} className="py-4"><summary className="cursor-pointer font-bold leading-7">{q}</summary><p className="mt-3 text-sm leading-7 text-neutral-700">{a}</p></details>)}
              </div>
            </div>
            <div className="mt-8 grid items-center gap-5 border-t-4 border-[#ff791f] bg-[#151719] p-6 text-white sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div><h3 className="text-xl font-black">あなたの地域でも、学ぶ機会を。</h3><p className="mt-3 text-sm leading-7 text-white/80">開催希望を無料でお聞かせください。参加の約束やお支払いは不要です。正式な日程・会場・料金をご確認いただいたうえで参加を判断できます。</p></div>
              <a href="/ja/clinic-interest" data-cta="clinic-purpose-parent-interest" className="inline-flex min-h-14 items-center justify-between gap-4 bg-[#ff791f] px-5 py-4 text-sm font-black text-[#151719] hover:bg-[#ff974d]">開催希望を無料で登録する <ArrowRight size={19} aria-hidden="true"/></a>
            </div>
          </div>
        </section>

        <section id="chugoku-shikoku" className="border-y border-neutral-300 bg-white" aria-labelledby="chugoku-shikoku-title">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-9 sm:py-20">
            <div className="grid gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <p className="text-xs font-black tracking-[.16em] text-[#a14c16]">RBA / CHUGOKU &amp; SHIKOKU</p>
                <h2 id="chugoku-shikoku-title" className="mt-3 text-[clamp(30px,4vw,48px)] font-black leading-tight tracking-[-.05em]">中国・四国へ。<br />地域から、次の育成機会を。</h2>
                <p className="mt-5 max-w-2xl text-sm leading-8 text-neutral-700">2027年、中国・四国地方での育成クリニックを検討しています。広島と愛媛を先行候補に、皆さまの希望と会場の条件を確認しながら、近隣地域へ広げていきます。</p>
              </div>
              <div className="border-l-4 border-[#ff791f] bg-[#f6f5f2] p-5">
                <p className="text-sm font-black">現在は開催希望・地域協力の受付段階です。</p>
                <p className="mt-2 text-sm leading-7 text-neutral-700">日程・会場・料金は未確定です。希望登録は無料で、参加申込・予約・決済は発生しません。</p>
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="border border-neutral-300 bg-[#f6f5f2] p-6">
                <h3 className="text-xl font-black">中国地方</h3>
                <p className="mt-2 font-semibold text-[#a14c16]">広島を先行候補に</p>
                <p className="mt-3 text-sm leading-7 text-neutral-700">広島・岡山・山口・鳥取・島根。選手の年代、開催エリア、参加希望をお知らせください。</p>
              </article>
              <article className="border border-neutral-300 bg-[#f6f5f2] p-6">
                <h3 className="text-xl font-black">四国地方</h3>
                <p className="mt-2 font-semibold text-[#a14c16]">愛媛（四国中央市・新居浜市周辺）を先行候補に</p>
                <p className="mt-3 text-sm leading-7 text-neutral-700">愛媛・香川・徳島・高知。できるだけ通いやすい地域での開催を検討します。</p>
              </article>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="text-lg font-black">選手・保護者の方へ</h3>
                <p className="mt-2 text-sm leading-7 text-neutral-700">小学生・中学生などの年代と経験に合わせ、自分で考え、試合で試す力を育む機会をつくります。所属チームを続けながら参加を検討できます。<a href="#why-clinic" className="ml-1 font-bold underline underline-offset-4">なぜクリニックをするのか</a></p>
                <a href="/ja/clinic-interest" data-cta="chugoku-shikoku-interest" className="mt-4 inline-flex min-h-12 items-center gap-3 bg-[#ff791f] px-5 py-3 text-sm font-black text-[#151719] hover:bg-[#ff974d]">開催希望を無料で登録する <ArrowRight size={18} aria-hidden="true" /></a>
              </div>
              <div>
                <h3 className="text-lg font-black">地域の指導者・団体の方へ</h3>
                <p className="mt-2 text-sm leading-7 text-neutral-700">チーム訪問・地域合同開催・継続指導をご相談ください。会場や費用が未定でも大丈夫です。RBAと役割・費用・運営条件を確認してから決定します。</p>
                <a href="/ja/clinic-request" data-cta="chugoku-shikoku-host" className="mt-4 inline-flex min-h-12 items-center gap-3 border border-[#151719] px-5 py-3 text-sm font-black hover:bg-neutral-100">地域開催を相談する <ArrowUpRight size={18} aria-hidden="true" /></a>
              </div>
            </div>
            <p className="mt-6 text-sm leading-7 text-neutral-600">地域の育成活動を支える企業・団体は <a href="/ja/partners" className="font-bold underline underline-offset-4">協賛・協力の相談</a> からお知らせください。</p>
          </div>
        </section>

        <ClinicEntryGuide />

        <section id="formats" className="mx-auto max-w-6xl px-5 py-16 sm:px-9 sm:py-24" aria-labelledby="formats-title">
          <p className="text-xs font-black tracking-[.16em] text-neutral-600">3 WAYS TO HOST</p>
          <div className="mt-2 grid items-end gap-4 lg:grid-cols-[1fr_0.7fr]">
            <h2 id="formats-title" className="text-[clamp(28px,4vw,49px)] font-black leading-[1.18] tracking-[-.05em]">チームや地域に合った形で、<br />始められます。</h2>
            <p className="text-sm leading-7 text-neutral-600">選手の年代や普段の練習、会場、ご予算に合わせて、無理のない開催方法を一緒に考えます。</p>
          </div>
          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {formats.map((f) => (
              <article key={f.num} className="flex flex-col border border-neutral-300 bg-white p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-black">{f.num}</span>
                  <ArrowUpRight size={22} aria-hidden="true" className="text-neutral-500" />
                </div>
                <p className="mt-8 text-[11px] font-black tracking-[.12em] text-[#a14c16]">{f.kicker}</p>
                <h3 className="mt-2 text-[24px] font-black leading-8 tracking-[-.04em]">{f.title}</h3>
                <p className="mt-3 text-sm font-semibold text-neutral-600">{f.audience}</p>
                <p className="mt-5 flex-1 text-sm leading-7 text-neutral-700">{f.description}</p>
                <ul className="mt-6 space-y-3 border-t border-neutral-200 pt-5">
                  {f.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[13px] font-semibold text-neutral-700">
                      <CheckCircle2 size={17} className="mt-[2px] shrink-0" aria-hidden="true" /> {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#eae8e2]">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-9 lg:grid-cols-2 lg:gap-16 lg:py-24">
            <div>
              <p className="text-xs font-black tracking-[.16em] text-neutral-600">LOCAL HOST × RBA</p>
              <h2 className="mt-3 text-[clamp(30px,4vw,46px)] font-black leading-tight tracking-[-.05em]">地域の皆さまと一緒に、<br />育成の機会をつくる。</h2>
              <p className="mt-5 text-sm leading-8 text-neutral-700">
                RBAだけで全国の会場を押さえるのではなく、地域で活動するチーム・指導者・団体と連携します。主催者の立場に応じて、誰が何を担うかを開催前に書面で決めます。
              </p>
              <a href="/ja/regional-host" className="mt-6 inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4">
                地域で開催に協力するには <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="grid gap-3">
              <div className="border border-neutral-300 bg-white p-6">
                <div className="flex items-center gap-3"><MapPinned size={23} aria-hidden="true" /><h3 className="text-lg font-black">地域の主催者</h3></div>
                <p className="mt-3 text-sm leading-7 text-neutral-600">体育館の候補や利用条件の確認、地域へのご案内、参加者の募集、当日の責任者・スタッフの調整をお願いします。</p>
              </div>
              <div className="border border-neutral-300 bg-white p-6">
                <div className="flex items-center gap-3"><Handshake size={23} aria-hidden="true" /><h3 className="text-lg font-black">RBA</h3></div>
                <p className="mt-3 text-sm leading-7 text-neutral-600">練習内容の準備、担当コーチの調整と指導、見積もりや募集用の案内文を担当します。安全管理の役割分担も相談し、開催後は振り返りを行います。</p>
              </div>
              <p className="px-1 text-xs leading-6 text-neutral-600">地域ホストは開催への協力者です。契約前にRBAの支部・公認指導者・独占エリアになるものではありません。</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-9 sm:py-24" aria-labelledby="workflow-title">
          <div className="flex items-center gap-3 text-neutral-600"><ClipboardList size={20} aria-hidden="true" /><p className="text-xs font-black tracking-[.16em]">HOW WE WORK</p></div>
          <h2 id="workflow-title" className="mt-3 text-[clamp(30px,4vw,46px)] font-black tracking-[-.05em]">相談から、次の開催まで。</h2>
          <ol className="mt-8 grid gap-3 md:grid-cols-5">
            {steps.map(([n, title, desc]) => (
              <li key={n} className="border-t-2 border-neutral-900 bg-white p-5">
                <p className="text-[28px] font-black tracking-[-.08em] text-neutral-500">{n}</p>
                <h3 className="mt-5 text-[16px] font-black">{title}</h3>
                <p className="mt-3 text-[13px] leading-7 text-neutral-600">{desc}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex items-start gap-3 border border-neutral-300 bg-white p-5">
            <ShieldCheck className="mt-1 shrink-0" size={22} aria-hidden="true" />
            <p className="text-sm leading-7 text-neutral-700">
              <strong>募集開始の条件：</strong>日程・会場の有料利用可否、費用、集金主体、保険と安全管理、責任者、変更・キャンセル規定を確認してから一般向けに募集します。
            </p>
          </div>
        </section>

        <section className="bg-[#141516] text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-9 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-black tracking-[.16em] text-[#f3a567]">REPEAT / DEVELOP</p>
              <h2 className="mt-3 text-[clamp(30px,4vw,48px)] font-black leading-tight tracking-[-.05em]">学んだことを、<br />次の練習につなげる。</h2>
              <p className="mt-5 max-w-xl text-sm leading-8 text-white/75">
                初回で気づいた課題を普段の練習で試し、次回に変化を確かめる。ご希望に応じて年間2〜4回や3回シリーズの開催を相談できます。
              </p>
              <a href={enquiryUrl} target="_blank" rel="noopener noreferrer" data-cta="national-tour-repeat-host-enquiry"
                 className="mt-7 inline-flex min-h-14 items-center justify-between gap-5 bg-white px-6 py-4 text-sm font-black text-[#141516] hover:bg-neutral-200">
                継続開催を相談する <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {[
                ["1回目", "技術・判断の現状を確認"],
                ["2回目", "練習で試した変化を振り返る"],
                ["3回目", "ゲームへのつながりを再確認"],
              ].map(([heading, caption]) => (
                <div key={heading} className="flex items-center gap-5 border border-white/25 p-5">
                  <Repeat2 aria-hidden="true" className="shrink-0" size={23} />
                  <div><p className="font-black">{heading}</p><p className="mt-1 text-sm text-white/70">{caption}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-9 sm:py-24">
          <p className="text-xs font-black tracking-[.16em] text-neutral-600">COMMON QUESTIONS</p>
          <h2 className="mt-3 text-[clamp(29px,4vw,44px)] font-black tracking-[-.05em]">開催前によくある質問</h2>
          <div className="mt-7 divide-y divide-neutral-300 border-y border-neutral-300">
            {frequentlyAsked.map((entry) => (
              <details key={entry.q} className="group py-4">
                <summary className="cursor-pointer list-none py-2 text-[15px] font-black leading-7 marker:hidden">
                  <span className="flex items-center justify-between gap-4">{entry.q}<ArrowDown size={19} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" /></span>
                </summary>
                <p className="max-w-3xl pb-3 pt-2 text-sm leading-8 text-neutral-700">{entry.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="border-t border-neutral-300 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-9 sm:py-20">
            <div className="mx-auto flex h-12 w-12 items-center justify-center bg-neutral-100"><CalendarDays size={24} aria-hidden="true" /></div>
            <p className="mt-5 text-xs font-black tracking-[.16em] text-neutral-600">YOUR COURT, NEXT.</p>
            <h2 className="mt-3 text-[clamp(32px,5vw,58px)] font-black leading-tight tracking-[-.05em]">次は、あなたの地域へ。</h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-neutral-700">開催したい地域や選手の年代など、分かることからお聞かせください。体育館や日程、費用が決まっていなくてもご相談いただけます。</p>
            <a href={enquiryUrl} target="_blank" rel="noopener noreferrer" data-cta="national-tour-footer-host-enquiry"
              className="mx-auto mt-8 inline-flex min-h-14 w-full max-w-md items-center justify-between bg-[#ff791f] px-6 py-4 text-sm font-black hover:bg-[#ff974d]">
              無料で開催について相談する <ArrowUpRight size={21} aria-hidden="true" />
            </a>
            <p className="mt-4 text-xs leading-6 text-neutral-500">フォームを確認した後、RBAからメールでご連絡します。送信だけで予約や開催が決まったり、費用が発生したりすることはありません。</p>
            <a href="/ja/clinic-request" className="mt-6 inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4">
              開催までの詳細を見る <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </SiteFrame>
  );
}
