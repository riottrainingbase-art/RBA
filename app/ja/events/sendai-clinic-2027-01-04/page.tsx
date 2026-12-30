import { registrationRequestTime } from "@/lib/rba-registration-directory";
import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "仙台クリニック（1月4日）｜FIBA WABCの育成基準で学ぶ、止まる技術と守備を読む判断",
  description: "2027年1月4日、仙台市太白区で小学生・中学生の1日クリニック。FIBA WABC（世界バスケットボールコーチ協会）の育成基準・ガイドラインに沿って設計。各部15名、年内早割3,850円（12月31日まで）／通常4,400円、全3部通し早割11,000円／通常13,200円（税込）。会場名は申込後に個別案内。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/events/sendai-clinic-2027-01-04" }
};
const slots = [
  {
    "label": "全3部通し",
    "price": "13,200",
    "ebPrice": "11,000",
    "capacity": 15,
    "time": "10:00〜17:00",
    "grades": "小学・中学生",
    "start": "2027-01-04T10:00:00+09:00",
    "focus": "止まる技術、守備を読む判断、ゲームでの実践までを一日で。FIBA WABCの育成基準に沿って、第1・2部で学んだことを第3部のゲームで試します。昼食をご用意ください。",
    "href": "https://buy.stripe.com/bJeaEZ7ef4fi0Il1NZ7ER0o",
    "ebHref": "https://buy.stripe.com/6oUeVfcyzh248aN0JV7ER0s"
  },
  {
    "time": "10:00〜12:00",
    "grades": "小学生",
    "focus": "止まれる選手は、速くなれる｜WABCミニバスケットボール（U12育成）の考え方に沿い、ゲーム形式の練習の中でストップ動作とピボット、バランスと判断を身につけます。",
    "href": "https://buy.stripe.com/28EcN7dCD7ru4YBdwH7ER0l",
    "ebHref": "https://buy.stripe.com/aFa8wRdCDdPS76Jboz7ER0p",
    "start": "2027-01-04T10:00:00+09:00",
    "label": "第1部",
    "price": "4,400",
    "ebPrice": "3,850",
    "capacity": 15
  },
  {
    "time": "12:30〜14:30",
    "grades": "中学生",
    "focus": "ドライブは、守備を読んで決める｜WABC Level 1（U16のファンダメンタル）の基準に沿い、クローズアウトを読む力と、攻める・止まる・パスの選択、フィニッシュの種類を磨きます。",
    "href": "https://buy.stripe.com/4gM00lgOP4fi1Mp3W77ER0m",
    "ebHref": "https://buy.stripe.com/3cI8wR0PRcLO8aN2S37ER0q",
    "start": "2027-01-04T12:30:00+09:00",
    "label": "第2部",
    "price": "4,400",
    "ebPrice": "3,850",
    "capacity": 15
  },
  {
    "time": "15:00〜17:00",
    "grades": "小学・中学生",
    "focus": "パスを出した後が、プレーをつくる｜WABCが推奨する少人数ゲーム（3対3・4対4）で、スペーシングとカッティングを年代混合で試します。",
    "href": "https://buy.stripe.com/14A3cxaqrh242Qt2S37ER0n",
    "ebHref": "https://buy.stripe.com/5kQdRbcyz3be1Mpakv7ER0r",
    "start": "2027-01-04T15:00:00+09:00",
    "label": "第3部",
    "price": "4,400",
    "ebPrice": "3,850",
    "capacity": 15
  }
] as const;
export default function Page(){
  const now = registrationRequestTime();
  const open = slots.some(s => now < Date.parse(s.start));
  const ebOpen = now < Date.parse("2027-01-01T00:00:00+09:00");
  return <SiteFrame locale="ja" languagePage="schedule">
    <article className={styles.wrap}>
      <header className={styles.hero}>
        <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={48} height={67} />
        <p>2027.01.04 MON　仙台クリニック｜FIBA WABC 育成基準プログラム</p>
        <h1>止まる技術と、<br/>守備を読む判断</h1>
        <strong>世界基準で学ぶ、新年最初の2時間をどう使うか。</strong>
      </header>
      <figure className={styles.heroPhoto}>
        <Image src="/media/support/court-community.jpg" alt="RBAクリニックで練習する選手たち" width={1536} height={1152} />
      </figure>
      <div className={styles.lead}>
        <b>速く走れる選手は多い。止まれる選手は、少ない。</b>
        <p>しっかり止まれるから、相手を見て選べる。ドライブで寄ってきた守備を見て、攻めるのか、パスを出すのか。止まる技術と状況判断を、学年別の練習とゲームで身につけます。</p>
        <b>なぜ、FIBA WABCの基準なのか</b>
        <p>WABC（World Association of Basketball Coaches／世界バスケットボールコーチ協会）は、FIBA（国際バスケットボール連盟）のコーチ組織で、世界の指導基準を公開しています。その公式マニュアルは年代別の育成を体系化しており、小学生年代は「ミニバスケットボール」（ゲーム形式で学ぶこと、バランスと判断を育てること）、中学生年代は「Level 1」（U16のファンダメンタル）として整理されています。本クリニックは、この基準とガイドラインに沿ってRBAが設計したプログラムです（WABCの公式認定・公認を受けたプログラムではありません）。世界の基準で「止まる・読む・選ぶ」を早い年代で身につけることが、その先の進学先での活躍、選抜、そして海外へ挑戦する土台になります。</p>
      </div>
      <section id="entry" className={styles.entry} aria-labelledby="choose">
        <p><b>2027年1月4日（月）｜仙台市太白区の体育館</b><br/>会場名・住所は安全のため、お申し込み後に個別にご案内します。各部2時間・各15名</p>
        <h2 id="choose">{open ? "単発または全3部通しを選ぶ" : "新規受付は終了しました"}</h2>
        {ebOpen ?
          <p><b>年内早割：単発3,850円、全3部通し11,000円</b>（2026年12月31日までに決済が完了した方が対象）。通常価格は単発4,400円、全3部通し13,200円（いずれも1人分・税込）。各部15名の中に全通しの選手も含みます。保護者の方が、当日の学年に合う部を選び、Stripeで登録とカード決済をしてください。別の申込フォームはありません。</p> :
          <p><b>単発4,400円、全3部通し13,200円</b>（いずれも1人分・税込）。各部15名の中に全通しの選手も含みます。保護者の方が、当日の学年に合う部を選び、Stripeで登録とカード決済をしてください。別の申込フォームはありません。</p>}
        <p className={styles.note}>選手1人につき単発1枠または全通し1枠のみ。全通しは1回の決済で3部すべてに参加できます。すでにお支払い済みの方は追加で決済しないでください。変更やお支払い状況の確認は下記の窓口へご連絡ください。</p>
        <div className={styles.grid}>
          {slots.map((s) => <section key={s.label} className={styles.card}>
            <span>{s.label}　{s.time}</span>
            <h3>{s.grades}</h3>
            <p>{s.focus}</p>
            {ebOpen ?
              <p><b>年内早割 {s.ebPrice}円（税込）</b>／通常 {s.price}円　定員{s.capacity}名</p> :
              <p><b>{s.price}円（税込）</b>　定員{s.capacity}名</p>}
            {now < Date.parse(s.start) ?
              (ebOpen ?
                <>
                  <a href={s.ebHref} aria-label={`${s.label} ${s.grades} 年内早割${s.ebPrice}円で申込・決済へ`}>{s.label}　年内早割で申込・決済へ →</a>
                  <a href={s.href} aria-label={`${s.label} ${s.grades} 通常${s.price}円で申込・決済へ`}>{s.label}　通常価格で申込・決済へ →</a>
                </> :
                <a href={s.href} aria-label={`${s.label} ${s.grades} ${s.price}円で申込・決済へ`}>{s.label}　申込・決済へ →</a>) :
              <strong>受付終了</strong>}
          </section>)}
        </div>
        <p>表示人数は残席数ではありません。受付状況は決済画面でご確認ください。決済と登録内容をRBAが確認後、参加案内をメールでお送りします。</p>
        {open && <aside className={styles.wait}>
          <h3>ご希望の枠が満員の場合</h3>
          <p>別の枠を購入せず、保護者の方が「その他」を選び、本文に「1/4 仙台・空き待ち」、学年、希望の部（または全通し）、代わりに参加できる部があればその番号をお書きください。空き待ちは無料です。受付だけで参加は確定しません。</p>
          <a href="https://form.jotform.com/262590542634055">空き待ちを相談する（支払いなし） →</a>
        </aside>}
      </section>
      <section className={styles.info}>
        <h2>保護者の方へ</h2>
        <p><b>お車でお越しの方へ（必ずお読みください）</b><br/>会場校のルールで、入校する車両は前日までに学校へ情報を提出する必要があります。お車でお越しの方は、申込後にご案内する方法で、運転者名・電話番号・用途（送り迎え／駐車）・車両番号を<b>1月2日まで</b>にご回答ください。未回答の車両は当日入校できません。</p>
        <p>室内シューズ、飲み物、着替えをお持ちください。休憩中の防寒もご用意ください。写真・動画の公開に関する同意は別途任意です。</p>
        <p>キャンセル・返金（標準条件）：12月27日まで全額返金／12月28〜31日は50%返金／1月1日以降は原則返金なし。返金額はお支払いいただいた金額（年内早割でお支払いの場合は早割価格）を基準に計算します。主催者都合や不可抗力による開催前の全中止は全額、開始後の一部中止は未提供分を返金します。</p>
        <nav aria-label="お申し込み前に"><a href="/ja/policies">参加規約・安全</a>　<a href="/ja/cancellation">キャンセル・返金</a>　<a href="/ja/privacy">個人情報の取扱い</a>　<a href="/ja/legal">特定商取引法に基づく表記</a></nav>
        <p>お問い合わせ　<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
        <strong>育成に、品格を。可能性に、自由を。</strong><br/>MORE THAN BASKETBALL.
      </section>
    </article>
  </SiteFrame>;
}
