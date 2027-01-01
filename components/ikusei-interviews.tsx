import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND } from "./ikusei-media";

/*
 * Coach interview series — per-instalment ARTICLE TEMPLATES (Japanese).
 * Sources of truth (media pack):
 *   INTERVIEWS.md (series design, per-type question sets, selection criteria)
 *   INTERVIEW_01_READY.md (article skeleton, #1 question set with follow-ups,
 *   reader-question slots, pre-publication check flow)
 * These pages are TEMPLATES staged before any interview takes place.
 * No interviewee is named and no answer exists yet: candidate selection is
 * the user's decision (pack DECISIONS.md #3). Every content slot is marked
 * （取材後に掲載）and the routes are noindex. After an interview is conducted
 * and the interviewee has checked their own quotes (GOVERNANCE rule 4), the
 * template is replaced by the real article.
 */

export const CLOSING_QUESTION = "育成で、いちばん変えたい大人の習慣は何ですか";

export interface InterviewQuestion {
  q: string;
  followUp?: string;
  kind: "main" | "reader" | "closing";
}

export interface InterviewTemplate {
  slug: string;
  no: string;
  who: string;
  why: string;
  candidateType: string;
  profileFields: readonly string[];
  questions: readonly InterviewQuestion[];
}

const readerSlot = (n: number): InterviewQuestion => ({
  q: `（読者からの質問${n === 1 ? "①" : "②"}）読者募集で選んだ質問をここに入れる`,
  kind: "reader",
});
const closingSlot: InterviewQuestion = { q: CLOSING_QUESTION, kind: "closing" };
const main = (q: string, followUp?: string): InterviewQuestion => ({ q, followUp, kind: "main" });

export const INTERVIEW_TEMPLATES: readonly InterviewTemplate[] = [
  {
    slug: "01-junior-high-advisor",
    no: "第1回",
    who: "公立中学校の部活動顧問（教師コーチ）",
    why: "日本の育成の本体（U18登録の99.5%が学校側）でありながら、メディアに声がいちばん届いていない立場。地域移行の当事者でもあります。",
    candidateType:
      "公立中学校で部活顧問を務める現職教師。バスケ専門とは限りません（むしろ専門外から入った教師の声に価値があります）。候補者の選定は未決定です。",
    profileFields: ["立場（公立中学校・部活動顧問）", "担当教科", "顧問歴", "部の規模"],
    questions: [
      main("今週の練習日程を教えてください。授業・校務との兼ね合いはどう回していますか", "1週間の中で、バスケに使える時間は実際どれくらいですか"),
      main("顧問になった経緯を聞かせてください。バスケ経験と、引き受けたときの気持ちは", "断る選択肢はありましたか"),
      main("40人規模の部員を1人で見る難しさは、具体的にどこに出ますか", "練習の中で「見切れない」と感じる場面は、どんなときですか"),
      main("「勝たせたい」と「育てたい」がぶつかる場面は、どんなときですか", "直近の試合で、実際に悩んだ判断はありますか"),
      main("マンツーマンのルール（U15）は、現場の指導をどう変えましたか", "ルールがなかった頃と比べて、練習の組み立てはどう変わりましたか"),
      main("保護者との関係で、いちばん気を遣うのは何ですか", "逆に、保護者に助けられた場面はありますか"),
      main("地域移行の話は、学校にどう届いていますか。自分の部はどうなると見ていますか", "保護者や生徒から、移行について聞かれることはありますか"),
      main("移行後、教師は育成の現場にどう関わるべきだと思いますか", "自分自身は、移行後も指導に関わりたいですか"),
      main("外部の指導者やアカデミーに、正直、助けてほしいことはありますか", "逆に、外部には入ってほしくない領域はありますか"),
      readerSlot(1),
      readerSlot(2),
      closingSlot,
    ],
  },
  {
    slug: "02-b-youth-head-coach",
    no: "第2回",
    who: "Bユース ヘッドコーチ",
    why: "655人しかいない「細い高速路」の内側にいる人。選抜する側の論理と責任は、この立場からしか聞けません。",
    candidateType:
      "BリーグクラブのU15またはU18ヘッドコーチ。候補者の選定は未決定です。",
    profileFields: ["立場（Bユース ヘッドコーチ）", "担当カテゴリー（U15／U18）", "指導歴", "チームの規模"],
    questions: [
      main("セレクションで見ているのは何ですか。「今の上手さ」と「伸びる兆し」をどう区別しますか"),
      main("落選した子に、何を伝えますか。その後の進路を追うことはありますか"),
      main("週3回以上の練習で、学校の部活と決定的に違うのはどこですか"),
      main("学校側の指導者と、選手の情報や起用で連携することはありますか"),
      main("特別指定選手の制度は、ユースの現場からどう見えますか"),
      main("「655人」という細さについて。日本のクラブの路は、もっと太くなるべきだと思いますか"),
      main("トップチームに上げられなかった選手の「その後」を、クラブはどこまで担うべきですか"),
      main("保護者の期待値との向き合い方を聞かせてください"),
      main("学校の先生コーチに、ひとつだけ伝えたいことがあるとしたら"),
      readerSlot(1),
      readerSlot(2),
      closingSlot,
    ],
  },
  {
    slug: "03-regional-club",
    no: "第3回",
    who: "地域クラブ代表（地域移行の受け皿側）",
    why: "改革が成るかどうかは、この立場が続けられるかで決まります。お金と人の、いちばん生々しい話が出る回です。",
    candidateType:
      "地域移行の受け皿として実際に中学生を受け入れている（または受け入れ準備中の）地域クラブの代表・運営者。候補者の選定は未決定です。",
    profileFields: ["立場（地域クラブ代表）", "クラブの所在地・規模", "受け入れ年代", "運営体制"],
    questions: [
      main("クラブの立ち上げ（または受け入れ開始）の経緯を聞かせてください"),
      main("運営費の内訳で、いちばん重いのは何ですか。保護者の分担はどう設計しましたか"),
      main("指導者の確保はどうしていますか。資格や研修の負担は誰が持ちますか"),
      main("体育館の確保はどうしていますか。それが活動量の上限になっていませんか"),
      main("学校・教育委員会との役割分担で、うまくいっていることと、詰まっていることは"),
      main("「無料の部活」から「費用のかかるクラブ」へ。保護者の反応はどうでしたか"),
      main("払えない家庭の子を、どう受け止めますか。制度として何が必要ですか"),
      main("事故やケガのときの責任と保険は、どう設計していますか"),
      main("3年後、この地域の育成はどうなっていたいですか。そのために足りないものは"),
      readerSlot(1),
      readerSlot(2),
      closingSlot,
    ],
  },
  {
    slug: "04-high-school-coach",
    no: "第4回",
    who: "高校の指導者",
    why: "進路の最終判断の現場にいる人。特別指定・大学・その先への接続を、送り出す側の言葉で聞きます。",
    candidateType:
      "高校バスケ部の指導者。強豪校に限らず、「大学進学と両立させる指導」を実践する学校も候補です。候補者の選定は未決定です。",
    profileFields: ["立場（高校の指導者）", "学校種別", "指導歴", "部の規模"],
    questions: [
      main("選手の進路相談で、最初に聞くことは何ですか"),
      main("「強くすること」と「進学させること」は、両立しますか。ぶつかる場面は"),
      main("中学時代の育ち方で、高校に入ってから差が出るのはどんな部分ですか"),
      main("Bユース出身者と部活出身者、預かる側から見て違いはありますか"),
      main("特別指定選手の制度を、送り出す側としてどう見ていますか"),
      main("週6日と言われる練習頻度について。量と回復のバランスをどう設計していますか"),
      main("ケガや燃え尽きで辞めていく選手を、どう減らせると思いますか"),
      main("大学の指導者に、高校側から求めたいことはありますか"),
      main("中学の先生コーチに、ひとつだけ伝えたいことがあるとしたら"),
      readerSlot(1),
      readerSlot(2),
      closingSlot,
    ],
  },
];

export function interviewTemplateBySlug(slug: string): InterviewTemplate | undefined {
  return INTERVIEW_TEMPLATES.find((t) => t.slug === slug);
}

export function InterviewTemplateArticle({ template: t }: { template: InterviewTemplate }) {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            指導者インタビュー / {t.no}（テンプレート）
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            {t.no} {t.who}——（タイトルの引用は、取材後に本人の言葉から取ります）
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 状態：取材準備中（候補者選定中）
          </p>
          <p className={styles.disclosure}>
            このページは、取材前の記事テンプレートです。登場する指導者はまだ決まっておらず、回答は存在しません。取材の実施後、本人の発言部分を本人に確認してもらった原稿（編集方針ルール4）に差し替えます。空欄はすべて「取材後に掲載」と明示しています。
          </p>
        </header>

        <div className={styles.body}>
          <h2>なぜ、この立場に聞くのか</h2>
          <p>{t.why}</p>
          <p>候補タイプ：{t.candidateType}</p>

          <h2>記事の骨格</h2>
          <table>
            <tbody>
              <tr>
                <th>タイトル</th>
                <td>「{t.no} {t.who}——（一言の引用）」。引用は取材後に本人の言葉から取るため、現時点では作りません</td>
              </tr>
              <tr>
                <th>リード</th>
                <td>経歴の紹介ではなく、「今週の練習」の具体から入ります（約300字／取材後に執筆）</td>
              </tr>
              <tr>
                <th>プロフィール欄</th>
                <td>
                  {t.profileFields.map((f) => `${f}：（取材後に記入）`).join("／")}。学校名・実名の出し方は、本人の確認範囲に従います
                </td>
              </tr>
              <tr>
                <th>本文</th>
                <td>下記の質問セットの順で問答形式に編集します（3,000–4,000字）。編集は「判断と制約」が出た部分を前に出し、発言の趣旨は変えません</td>
              </tr>
              <tr>
                <th>読者からの質問</th>
                <td>読者募集で集めた質問から2問を、本人の回答とセットで置きます（質問10・11）</td>
              </tr>
              <tr>
                <th>締め</th>
                <td>全回共通の質問「{CLOSING_QUESTION}」への回答で閉じます</td>
              </tr>
            </tbody>
          </table>

          <h2>質問セット（確定済み・12問）</h2>
          <p>
            冒頭は経歴ではなく「今週の練習」から。質問は「正解」を聞かず、「判断と制約」を聞く形に統一しています。数字（人数、頻度、費用感）は可能な範囲で聞き、記事では本人の発言として出典を明記します。
          </p>
          {t.questions.map((item, i) => (
            <div key={i}>
              <h2>
                Q{i + 1}
                {item.kind === "reader" ? "（読者からの質問）" : item.kind === "closing" ? "（共通の締め）" : ""}：
                {item.q}
              </h2>
              {item.followUp ? <p>掘り下げ：{item.followUp}</p> : null}
              <p>
                {item.kind === "reader"
                  ? "質問：（読者募集のうえ選定します。質問者のアカウント名は出しません）／回答：（取材後に掲載）"
                  : "回答：（取材後に掲載）"}
              </p>
            </div>
          ))}

          <h2>掲載までの確認</h2>
          <p>
            取材日：（未定）。掲載前に、本人の発言部分を本人に示して確認してもらいます（編集方針ルール4）。事実誤認は正しますが、発言の趣旨を変える修正は受けません。タイトルの引用は、本人確認済みの発言からのみ取ります。
          </p>
          <p>
            選定の基準は
            <Link href="/ja/media/interviews">シリーズのページ</Link>
            で先に公開しています。候補者の選定は、既存の接点（クリニック、交流試合、指導者講習）の延長で進めます。
          </p>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <p className={styles.sectionIndex}>SERIES 01</p>
          <h2 className={`${styles.sectionTitle} ${styles.serif}`}>他の回を見る</h2>
          <ul className={styles.list}>
            <li className={styles.item}>
              <span className={styles.itemCat}>シリーズ</span>
              <div>
                <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                  <Link href="/ja/media/interviews">指導者インタビュー——第1弾の顔ぶれと、選ぶ基準</Link>
                </h3>
                <p className={styles.itemSummary}>全4回の構成と、選定基準を先に公開しているページです。</p>
              </div>
            </li>
            {INTERVIEW_TEMPLATES.filter((x) => x.slug !== t.slug).map((x) => (
              <li key={x.slug} className={styles.item}>
                <span className={styles.itemCat}>{x.no}</span>
                <div>
                  <h3 className={`${styles.itemTitle} ${styles.serif}`}>
                    <Link href={`/ja/media/interviews/${x.slug}`}>{x.who}</Link>
                  </h3>
                  <p className={styles.itemSummary}>{x.why}</p>
                </div>
                <span className={styles.itemState}>取材準備中</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
