import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "UNITEDユニフォーム SEASON 01（候補案） | RBA MY HOME COURT",
  description:
    "RBA UNITEDの公式ユニフォーム「SEASON 01」候補3案を公開中。リバーシブル仕様（オレンジ／ホワイト）、移籍なし・選抜なしのチームの顔として製作を進めています。個人購入は上下セット¥14,800（税込・送料込み・ネームプリント込み）。",
};

const ORANGE = "#FF6712";
const INK = "#111111";
const PAPER = "#F6F5F1";
const GOLD = "#B08D3C";
const UNIFORM_PRICE = "¥14,800";
const UNIFORM_SHOP_URL = "https://buy.stripe.com/6oUfZj423dPSfDfeAL7ER0S";

const concepts = [
  {
    id: "A",
    name: "RULES",
    jp: "白バンド＋黒ルール",
    body: "UNITEDポスターの文法そのまま。胴の白バンドと黒いルールが、UNITEDの「顔」になります。王道で、どの世代にも似合う案です。",
    img: "/media/united-uniform/concept_A_rules.png",
    alt: "候補A RULESのユニフォーム前面・背面・ショーツのモックアップ",
  },
  {
    id: "B",
    name: "GEO",
    jp: "幾何学パネル柄",
    body: "斜めの幾何学パネルを印刷で表現。スピード感とトーナメントの強さが出ます。柄はサイドと裾に寄せ、番号まわりは無地で視認性を確保しています。",
    img: "/media/united-uniform/concept_B_geo.png",
    alt: "候補B GEOのユニフォーム前面・背面・ショーツのモックアップ",
  },
  {
    id: "C",
    name: "FADE",
    jp: "グラデーション＋トーナル柄",
    body: "縦のグラデーションと、番号の裏に潜ませたトーナルドット柄。今のトレンドのど真ん中で、写真では最も柔らかく映ります。",
    img: "/media/united-uniform/concept_C_fade.png",
    alt: "候補C FADEのユニフォーム前面・背面・ショーツのモックアップ",
  },
] as const;

export default function UnitedUniformPage() {
  return (
    <main className="min-h-screen text-[#111211]" style={{ background: PAPER }}>
      <header className="border-b border-black/15 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/ja/my-homecourt" className="flex items-center gap-3">
            <Image src="/rba-logo-original.jpg" width={44} height={56} alt="RBA公式ロゴ" className="h-14 w-11 object-contain" />
            <span className="text-xs font-black">RBA<br />MY HOME COURT</span>
          </Link>
          <Link href="/ja/my-homecourt" className="text-sm font-bold underline">MY HOME COURTへ</Link>
        </div>
      </header>

      <section className="px-5 py-10 text-white sm:py-16" style={{ background: ORANGE }}>
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-black tracking-widest">RBA UNITED / UNIFORM — SEASON 01</p>
          <h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">UNITEDの<br />ユニフォームが、<br />できました。</h1>
          <p className="mt-5 max-w-2xl leading-8">
            所属チームはそのまま。移籍なし、選抜なし。希望者はみんなで大会に出るUNITEDに、チームの顔となるユニフォームを作ります。
            SEASON 01の候補3案を公開します。
          </p>
          <p className="mt-4 inline-block rounded bg-white px-4 py-2 text-sm font-bold" style={{ color: INK }}>
            候補案を公開中 ／ 個人購入 {UNIFORM_PRICE}（税込・送料込み）
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-8 px-5 py-8 sm:py-12">
        <section className="rounded-lg border border-black/15 bg-white p-5 sm:p-7">
          <h2 className="text-2xl font-black">全案共通の仕様</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-xs font-bold" style={{ color: ORANGE }}>仕様</dt><dd className="mt-1 font-bold">リバーシブル上下セット（フル昇華プリント）</dd></div>
            <div><dt className="text-xs font-bold" style={{ color: ORANGE }}>カラー</dt><dd className="mt-1 font-bold">A面＝ビビッドオレンジ ／ B面＝ホワイト</dd></div>
            <div><dt className="text-xs font-bold" style={{ color: ORANGE }}>ロゴ</dt><dd className="mt-1 font-bold">公式ロゴをシルバープレートに配置（右胸・ショーツ）</dd></div>
            <div><dt className="text-xs font-bold" style={{ color: ORANGE }}>シーズン表示</dt><dd className="mt-1 font-bold">裾に「SEASON 01」。核は固定、柄だけ毎年更新</dd></div>
          </dl>
          <p className="mt-4 text-sm leading-7">
            1着でオレンジとホワイトに着替えられるリバーシブル仕様です。遠征の荷物は半分に、対戦相手のユニフォームの色に合わせて裏返すだけ。
            背面の番号下には、将来のスポンサー枠を1枠用意しています（現在は空欄です）。
            画像はデザイン検討用のモックアップで、実物の色味は生地で最終確認します。
          </p>
        </section>

        {concepts.map((c) => (
          <section key={c.id} className="rounded-lg border border-black/15 bg-white p-5 sm:p-7">
            <p className="text-xs font-black tracking-widest" style={{ color: ORANGE }}>CANDIDATE {c.id}</p>
            <h2 className="mt-2 text-3xl font-black">{c.name}<span className="ml-3 text-base font-bold text-black/60">{c.jp}</span></h2>
            <p className="mt-3 text-sm leading-7">{c.body}</p>
            <div className="mt-5 overflow-hidden rounded-lg border border-black/10">
              <Image src={c.img} width={2080} height={1300} alt={c.alt} className="h-auto w-full" />
            </div>
          </section>
        ))}

        <section className="rounded-lg p-6 text-white" style={{ background: INK }}>
          <h2 className="text-xl font-black">UNITEDが大切にすること</h2>
          <p className="mt-3 leading-7">
            UNITEDは選抜チームではありません。今の所属チームのまま、希望する選手みんなで大会に出ます。
            だからユニフォームは、選ばれた子の証ではなく「一緒に戦う仲間の証」です。
            基本はチームで用意して貸し出し、希望する方には同じデザインを個人購入いただけます。
          </p>
        </section>

        <section className="rounded-lg border border-black/15 bg-white p-5 sm:p-7">
          <p className="text-xs font-black tracking-widest" style={{ color: ORANGE }}>PERSONAL PURCHASE</p>
          <h2 className="mt-2 text-2xl font-black">個人購入のご案内</h2>
          <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2">
            <p className="text-4xl font-black">{UNIFORM_PRICE}<span className="ml-2 text-sm font-bold text-black/60">税込・送料込み</span></p>
            <p className="text-sm font-bold">リバーシブル上下セット／背面ネームプリント・背番号プリント込み</p>
          </div>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-7">
            <li>受注生産です。ご注文の確定後、製作に約1か月いただきます</li>
            <li>サイズ：130／140／150／160／170／S／M／L／XL（ジュニア・男女共用）</li>
            <li>決済画面でサイズ・背番号・背面ネーム（ローマ字）をご入力ください</li>
            <li>デザインは候補3案から決定した SEASON 01 の版下で製作します</li>
          </ul>
          <a
            href={UNIFORM_SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 items-center rounded px-5 py-3 text-sm font-bold text-white"
            style={{ background: ORANGE }}
          >
            ユニフォームを購入する →
          </a>
          <p className="mt-3 text-xs leading-6 text-black/60">
            貸与が基本です。購入は希望される方のみで、参加条件ではありません。
          </p>
        </section>

        <section className="rounded-lg p-5 text-white sm:p-7" style={{ background: INK }}>
          <p className="text-xs font-black tracking-widest" style={{ color: GOLD }}>UNIFORM PARTNER</p>
          <h2 className="mt-2 text-2xl font-black">ユニフォームパートナー募集</h2>
          <p className="mt-3 leading-7">
            SEASON 01 のユニフォーム背面には、スポンサープレートを1枠だけ設けています。
            この背中を支えてくださる企業を、単独1社で募集します。協賛金はユニフォームの製作費に充てます。
          </p>
          <div className="mt-5 overflow-hidden rounded border border-white/20">
            <table className="w-full text-left text-sm leading-6">
              <tbody>
                <tr className="border-b border-white/15">
                  <th className="px-4 py-3 font-black">ユニフォームパートナー（単独1社）</th>
                  <td className="px-4 py-3 font-bold whitespace-nowrap">¥300,000（案）</td>
                  <td className="px-4 py-3">SEASON 01／背面プレート掲出（全キット・両面）、本ページ等でのロゴ掲出、SNSご紹介、写真付き実施報告</td>
                </tr>
                <tr className="border-b border-white/15">
                  <th className="px-4 py-3 font-black">キットサポーター</th>
                  <td className="px-4 py-3 font-bold whitespace-nowrap">¥100,000（案）</td>
                  <td className="px-4 py-3">本ページ・パートナーページへの社名掲載、SNSご紹介、実施報告</td>
                </tr>
                <tr>
                  <th className="px-4 py-3 font-black">現物協賛</th>
                  <td className="px-4 py-3 font-bold whitespace-nowrap">応相談</td>
                  <td className="px-4 py-3">製作・生地・付属品等の現物提供</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-6 text-white/70">
            金額はすべて（案）です。掲出・呼称の条件は書面で確認のうえ確定します。来場者数・SNSの表示回数はお約束するものではありません。
          </p>
          <p className="mt-3 text-sm leading-7">
            ロゴは版下に組み込むため、協賛の確定とロゴデータのご入稿は <strong>2027年1月20日頃まで</strong>（製作スケジュールに連動）にお願いしています。
            締切後はキットサポーター枠でのご案内となります。
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="/media/united-uniform/uniform-sponsor-pamphlet.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded border px-5 py-3 text-sm font-bold text-white"
              style={{ borderColor: GOLD }}
            >
              協賛パンフレット（PDF）
            </a>
            <a
              href="mailto:riot.training.base@gmail.com?subject=UNITED%E3%83%A6%E3%83%8B%E3%83%95%E3%82%A9%E3%83%BC%E3%83%A0%E5%8D%94%E8%B3%9B%E3%81%AE%E3%81%94%E7%9B%B8%E8%AB%87"
              className="inline-flex min-h-12 items-center rounded px-5 py-3 text-sm font-bold text-white"
              style={{ background: ORANGE }}
            >
              協賛の相談をする →
            </a>
          </div>
        </section>

        <section className="rounded-lg border border-black/15 bg-white p-5">
          <h2 className="text-xl font-black">今後の流れ</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7">
            <li>候補3案からSEASON 01のデザインを決定</li>
            <li>製作先・生地で色味を確認し、試作を製作</li>
            <li>デビュー戦は2027年2月27〜28日のRIZEHOPE（柴田町）を目標に準備</li>
            <li>個人購入はオンラインショップで受け付けます（受注生産・約1か月）</li>
          </ol>
          <p className="mt-4 text-xs leading-6">
            決定事項はこのページとMY HOME COURTのお知らせで順次更新します。
          </p>
          <Link href="/ja/my-homecourt" className="mt-5 inline-flex min-h-12 items-center rounded px-5 py-3 text-sm font-bold text-white" style={{ background: ORANGE }}>
            MY HOME COURTへ戻る →
          </Link>
        </section>
      </div>
    </main>
  );
}
