import Link from "next/link";
import styles from "./ikusei-media.module.css";
import { MEDIA_BRAND, MediaNextNav } from "./ikusei-media";

/*
 * Survey-based articles added 2027-01-01 (content enrichment pass).
 * Every figure traces to the 47-prefecture U12 survey:
 * ~/workspace/proactivity/prefecture-minibasu-survey-2027-01-01/
 * (prefecture_minibasu_survey.csv / SUMMARY.md / CHANGES.md).
 * This file only ADDS components; ikusei-media.tsx and its CSS are untouched.
 * Hub registration notes: see CONTENT_INDEX.md in
 * ~/workspace/proactivity/media-content-enrich-2027-01-01/.
 */

function Disclosure() {
  return (
    <p className={styles.disclosure}>
      開示：この記事は、RBAが運営するメディア「{MEDIA_BRAND}」の記事です。編集方針は「
      <Link href="/ja/media/about">このメディアについて</Link>」に公開しています。
    </p>
  );
}

/*
 * POSITION 03 — U12 registration numbers are published by only 5 of 47
 * prefectures, and no prefecture mentions U12 regional transition.
 */
export function MediaPosition03Article() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            データ記事 / POSITION 03
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            現在地③——U12の土台は、数えられていない
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            47都道府県バスケットボール協会の公式サイトに公開されている情報だけを調べました（2027年1月1日調査）。数値はすべて出典を明記しています。
          </p>
          <Disclosure />
        </header>

        <div className={styles.body}>
          <p>
            第1回で、日本の育成の土台は登録選手約58万人だと書きました。では、その入口であるU12は、県ごとにどれくらいいるのか。47都道府県の協会サイトを全部たどって、答えを探しました。
          </p>
          <p>先に結論を書きます。県別の登録数は、ほとんど表に出ていません。</p>

          <h2>公表しているのは、5県だけ</h2>
          <p>
            U12の登録チーム数か選手数を、協会の公式資料で確認できたのは47県のうち5県でした。神奈川県が541チーム・11,501人（2024年度、U12部会全体会資料）。静岡県が213チーム・4,390人（2025年度、U12部会総会資料）。新潟県が166チーム（2025年度事業報告書、選手数は公表なし）。島根県が計89チーム（大会要項の地区別登録数の合計、選手数は公表なし）。愛知県が112チーム・2,381人（協会公表値、2026年6月21日現在）。
          </p>
          <p>残りの42県は、協会サイトに登録数の公表がありません。大会の出場枠や地区別の内訳は出ていても、県全体で何チーム・何人かは書かれていない。</p>
          <div className={styles.statGrid} role="group" aria-label="この記事の主要な数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>5県 / 47県</p>
              <p className={styles.statLabel}>U12登録数を公表している県</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>11,501人</p>
              <p className={styles.statLabel}>神奈川県のU12登録選手（2024年度）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>4,390人</p>
              <p className={styles.statLabel}>静岡県のU12登録選手（2025年度）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>0県 / 47県</p>
              <p className={styles.statLabel}>U12の地域移行に公式言及がある県</p>
            </div>
          </div>
          <p className={styles.statNote}>出典は記事末尾の出典欄に明記しています。</p>
          <p>
            数字の性質は、県ごとに違います。新潟の166チームは「4月上旬時点の加盟数」です。島根の89チームは、協会が合計を出したのではなく、大会要項に載った地区別の登録数を足したもの。愛知の数字は、協会の公表値を伝える二次転載で確認しました。同じ表に並べても、同じ物差しの数字ではありません。その違いも含めて読む必要があります。
          </p>

          <h2>総数がなくても、分布は読める県がある</h2>
          <p>
            福島県は、登録総数を公表していません。けれど県大会の地区割当が「各地区の登録チーム数から案分」と要項に明記されていて、分布が読み取れます。男子の割当は、県北7・県中6・県南2・会津4・いわき4・相双1。県北と県中に厚く、相双は1枠。総数がなくても、どこに子どもがいて、どこが薄いかは分かる。公表の形はひとつではありません。
          </p>

          <h2>地域移行の言葉が、まだない</h2>
          <p>
            もうひとつ、見つからなかったものがあります。U12に向けた「地域移行」「クラブ移行」の公式な言及です。47県すべてで、確認できませんでした。
          </p>
          <p>
            確認できた「移行」は、組織の話だけでした。沖縄県は旧ミニバスケットボール連盟から県協会U12部会へ組織を一元化した経緯を公表しています。兵庫県は旧連盟が2020年に解散し、協会のU12部会として再出発しました。どちらも運営側の再編で、子どもの受け皿の話ではありません。
          </p>
          <p>
            中学校の部活動の地域移行は、毎日のように報じられます。その入口のU12では、受け皿をどうするかの言葉が、協会の表にまだ出てきていない。議論が始まるのは、言葉が表に出てからです。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>子どもは今日も体育館にいる。ただ、数えられていないだけだ。</p>
          <p>
            数字がないことは、現場がないことではありません。神奈川の11,501人も、公表のない県の子どもたちも、同じように週末の体育館にいます。土台の大きさを語る前に、土台を数える仕組みの方が先に要ります。次回は、試合の形の変化——リーグ化と映像配信の空白——を取り上げます（
            <Link href="/ja/media/position-04">現在地④</Link>）。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              47都道府県調査の方法と全体結果：RBA「育つ現場」編集部調査（2027年1月1日）。入口はJBA公式「都道府県協会・ブロック協会」ページ。各県協会の公式サイトおよび協会からリンクされるU12部会サイトの公開情報のみを使用
            </li>
            <li>
              神奈川県（541チーム／11,501人、2024年度）：神奈川県バスケットボール協会U12部会 全体会資料（2025年4月7日）
              https://kanagawamini.net/wp-content/uploads/2025/04/0_2025年度-神奈川県バスケットボール協会U12部会全体会_一式_20250407.pdf
            </li>
            <li>
              静岡県（213チーム／4,390人、2025年度）：静岡県バスケットボール協会 2025年度県U12部会総会資料
              https://sbba.or.jp/wp-content/uploads/2026/03/2025年度県U12部会総会資料（承認後）.pdf
            </li>
            <li>
              新潟県（166チーム、2025年度・4月上旬加盟数）：新潟県バスケットボール協会 2025年度事業報告書
              https://niigata-basketball.jp/wp/wp-content/themes/nbba/images/about/2025年度_事業報告書.pdf
            </li>
            <li>
              島根県（計89チーム）：第51回島根県ミニバスケットボール大会要項（地区別登録数の合計）
              https://shimane.pba-japanbasketball.jp/wp-content/uploads/2025/11/450759179a6b27a085abeabb3e399e6a.pdf
            </li>
            <li>
              愛知県（112チーム／2,381人、2026年6月21日現在）：愛知県バスケットボール協会の公表値を伝える二次転載で確認（原典ページは愛知県バスケットボール協会公式サイト）
              https://aichibasketball.jp/
            </li>
            <li>
              福島県の地区割当（男子：県北7・県中6・県南2・会津4・いわき4・相双1）：福島県U12サマーカップ選手権大会要項（地区割当は「各地区登録チーム数から案分」と明記）
              https://fukushima.pba-japanbasketball.jp/wp-content/uploads/2026/06/4aa207c717bc088d92f4b80cfb4a9c73.pdf
            </li>
            <li>沖縄県の組織一元化・兵庫県の連盟解散とU12部会化：各県協会の公式公表（調査ノートに記録）</li>
          </ol>
        </div>
      </div>
      <MediaNextNav current="position-03" />
    </article>
  );
}

/*
 * POSITION 04 — U12 leagues now run in roughly 30 prefectures, while the
 * national tournament is fully streamed and prefectural qualifiers are not
 * streamed at all. Streaming of qualifiers is carried by local TV / own
 * channels. All figures from the same 47-prefecture survey.
 */
export function MediaPosition04Article() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            データ記事 / POSITION 04
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            現在地④——試合は増えた。県予選は、映らない
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            47都道府県バスケットボール協会の公式サイト調査（2027年1月1日）に基づきます。数値はすべて出典を明記しています。
          </p>
          <Disclosure />
        </header>

        <div className={styles.body}>
          <p>
            U12の公式戦の形が変わってきています。負けたら終わりのトーナメントだけではなく、リーグ戦で試合数を確保する県が広がりました。47県の調査から、試合の増やし方と、もうひとつの空白——映像——を並べます。
          </p>

          <h2>リーグ化は、約30県</h2>
          <p>
            県レベルのU12リーグを公式に公表しているのは、約30県です。形は県ごとに違います。東京都はA・B・C・Dの4レベル制で、2025年度は前期（5月24日〜7月27日）と後期（8月30日〜11月3日）の総当たりリーグを行いました。宮城県は県内8地区でリーグ戦を開き、交流戦を併用して出場機会の少ない選手や低学年にも試合を用意しています。
          </p>
          <p>
            大会と直結させた県もあります。岐阜県は前期リーグへの参加が夏季大会の条件、後期リーグへの参加が冬季大会の条件という二層構造です。三重県はM1・M2・M3の実力別3層リーグ。佐賀県は3月から9月までの通年リーグを組んでいます。兵庫県は前期・後期リーグにU10リーグを加え、県DC・地区DCと連動させています。
          </p>
          <p>共通しているのは、実力の近い相手と試合をすることと、負けても次の試合があることです。一発勝負の緊張感とは別の育て方を、制度の側が選び始めています。</p>
          <div className={styles.statGrid} role="group" aria-label="この記事の主要な数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>約30県</p>
              <p className={styles.statLabel}>県レベルのU12リーグを公表</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>144試合</p>
              <p className={styles.statLabel}>第57回全国ミニ本大会の配信試合数（男女全試合）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>0件</p>
              <p className={styles.statLabel}>県予選のバスケットLIVE配信告知（47県調査）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>全47県</p>
              <p className={styles.statLabel}>ウインターカップ都道府県予選・決勝の視聴リンク（JBA公式ページ）</p>
            </div>
          </div>
          <p className={styles.statNote}>出典は記事末尾の出典欄に明記しています。</p>

          <h2>本大会は全試合、県予選はゼロ</h2>
          <p>
            映像の話をします。全国ミニバスケットボール大会の本大会は、第57回（2026年3月）で男女全144試合がバスケットLIVEで配信されました。見逃し配信は2027年3月26日まで続きます。
          </p>
          <p>
            その手前の都道府県予選は、バスケットLIVEの配信対象ではありません。47県の協会サイトを全部確認して、県予選の配信告知はゼロでした。高校のウインターカップ都道府県予選では、全47県の決勝にJBA公式ページから視聴リンクが付いています。U18にはある仕組みが、U12にはない。
          </p>

          <h2>映しているのは、地元だ</h2>
          <p>
            県予選がどこにも映っていないわけではありません。担っているのは地元のテレビ局と協会自身です。静岡県は県予選にあたるトヨタユナイテッド静岡カップの決勝を地上波テレビで放送しました。山梨県はAIカメラで県予選の全93試合をVOD配信しています。大分県は協会独自の「OBA Live」（YouTube）でU12の決勝などを配信し、北海道は全道ミニの準決勝・決勝をHTBのYouTubeで生中継しました。
          </p>
          <p>
            青森県は青森朝日放送が県予選の準々決勝以降をインターネットで録画配信し、長崎県はNCC長崎文化放送が決勝リーグをライブ配信しています。神奈川県はテレビ神奈川の放映と朝日新聞社による映像配信です。富山県は、準々決勝以上のライブ配信を「検討中」と協会の公式資料に明記しています。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>県予選は、その県の育成の現在地がいちばん濃く出る場所だ。</p>
          <p>
            全国大会は到達点です。けれど、子どもたちの日常の試合が集まるのは県予選の方で、進路を考える保護者が見たいのも、まずそちらのはずです。そこが全国一律には映らない。記録する側が現地に行く理由は、そこにあります。大会ごとの配信状況は「
            <Link href="/ja/media/competitions">大会デスク</Link>」にまとめています。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              東京都の4レベル制リーグ（2025年度日程）：東京都バスケットボール協会 2025リーグガイド
              https://tokyo.pba-japanbasketball.jp/wp-content/uploads/2025/04/2025league_guide-1.pdf
            </li>
            <li>
              宮城県の8地区リーグ：JBA掲載の宮城県U12部会資料
              https://www.japanbasketball.jp/wp-content/uploads/04_miyagi_PBAU12_4_20260401ver.pdf
            </li>
            <li>
              岐阜県の二層構造：岐阜県バスケットボール協会U12部会資料
              https://gifu.pba-japanbasketball.jp/wp-content/uploads/2026/03/48df517c71c6ae576b4b580ea7ef74d8-1.pdf
            </li>
            <li>
              三重県のM1/M2/M3リーグ：三重県バスケットボール協会U12資料
              https://mie.pba-japanbasketball.jp/wp-content/uploads/2025/12/4f40587560fb8fe41df01e25d2b59a87.pdf
            </li>
            <li>
              佐賀県の通年リーグ（3月〜9月）：佐賀県バスケットボール協会 2025年度競技日程表
              https://saga.pba-japanbasketball.jp/wp-content/uploads/2025/06/6e1c73e1fc43df6d94c5ee0168e8b4a4.pdf
            </li>
            <li>
              第57回全国ミニ本大会の全144試合配信と見逃し期間（2027年3月26日まで）：JBA発信および沖縄県バスケットボール協会の配信告知（調査で確認）
            </li>
            <li>
              ウインターカップ都道府県予選・全47県決勝の視聴リンク：JBA公式 都道府県予選ページ
              https://wintercup2026.japanbasketball.jp/areagames/
            </li>
            <li>
              県予選の映像化（静岡・山梨・大分・北海道・青森・長崎・神奈川・富山）：各県協会の公式サイト告知（2027年1月1日調査で確認。詳細は調査ノートに記録）
            </li>
          </ol>
        </div>
      </div>
      <MediaNextNav current="position-04" />
    </article>
  );
}

/*
 * PREFECTURE 01 — Shizuoka. The survey's most transparent prefecture:
 * registration counts published every year, by sex, with the previous
 * year's figures alongside.
 */
export function MediaPrefecture01Article() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            県別ミニバス事情 / PREFECTURE 01
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            静岡県——登録数を、毎年出す県
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            県協会の公式資料に基づきます。数値はすべて出典を明記しています。
          </p>
          <Disclosure />
        </header>

        <div className={styles.body}>
          <p>
            県別のU12事情を追う連載の最初は、静岡県です。理由は単純で、数字がいちばん出ている県だからです。
          </p>
          <p>
            静岡県のU12登録は、2025年度で213チーム・4,390人。男子104チーム・2,302人、女子109チーム・2,088人。U12部会の総会資料に、男女別で載っています。前年度は217チーム・4,481人。微減です。減った年の数字も、同じ表に出てきます。
          </p>
          <div className={styles.statGrid} role="group" aria-label="この記事の主要な数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>213チーム</p>
              <p className={styles.statLabel}>静岡県のU12登録チーム（2025年度）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>4,390人</p>
              <p className={styles.statLabel}>静岡県のU12登録選手（2025年度）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>217チーム</p>
              <p className={styles.statLabel}>前年度（2024年度）の登録チーム</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>3支部</p>
              <p className={styles.statLabel}>東部・中部・西部の支部制</p>
            </div>
          </div>
          <p className={styles.statNote}>出典は記事末尾の出典欄に明記しています。</p>

          <h2>仕組みは、支部とリーグ</h2>
          <p>
            県内は東部・中部・西部の3支部制です。支部リーグがあり、各支部の上位8チームは県リーグ支部対抗戦（2026年7月11日・12日、北里アリーナ富士）に集まります。県大会は年2回の運営で、U12選手権（トヨタユナイテッド静岡カップ）は支部予選を経て県予選（11月22日）、決勝は12月6日に浜松アリーナでした。
          </p>

          <h2>映像も、協会が設計している</h2>
          <p>
            静岡は映像の面でも際立っています。U12選手権の決勝は地上波テレビで放送されました。高校のウインターカップ県予選では、男女決勝をバスケットLIVEで配信し、最終2日間はケーブルテレビで全試合を生中継、男子決勝には静岡朝日テレビの録画中継も付いています。子どもの試合を「見られるもの」にする設計が、協会の側にあります。
          </p>
          <p className={`${styles.pullQuote} ${styles.serif}`}>数字を出す県は、減ったときも隠さない。</p>
          <p>
            217から213へ。4チームの減少は、隠そうと思えば隠せる大きさです。それを前年度の数字と並べて表に出す。この姿勢が、静岡の数字を「使える数字」にしています。次回は、数字の読み方がいちばん難しい県——新潟県です（
            <Link href="/ja/media/prefecture-02">県別ミニバス事情②</Link>）。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              登録数（2025年度 213チーム／4,390人、前年度 217チーム／4,481人）：静岡県バスケットボール協会 2025年度県U12部会総会資料
              https://sbba.or.jp/wp-content/uploads/2026/03/2025年度県U12部会総会資料（承認後）.pdf
            </li>
            <li>
              大会日程・支部対抗戦：同総会資料および静岡県バスケットボール協会公式サイト
              https://sbba.or.jp/
            </li>
            <li>
              ウインターカップ県予選の配信（バスケットLIVE／ケーブルテレビ全試合生中継／静岡朝日テレビ録画中継）：静岡県バスケットボール協会の大会展望資料
              https://sbba.or.jp/wp-content/uploads/2026/09/WC2026男女大会展望【ダイジェスト版】.pdf
            </li>
            <li>U12選手権決勝の地上波放送：静岡県バスケットボール協会公式サイトの告知（2026年12月23日記事、2027年1月1日調査で確認）</li>
          </ol>
        </div>
      </div>
      <MediaNextNav current="prefecture-01" />
    </article>
  );
}

/*
 * PREFECTURE 02 — Niigata. Registered teams fell from 256 to 166 in the
 * association's own business report — but both figures are early-April
 * counts, and the article is built around that caveat.
 */
export function MediaPrefecture02Article() {
  return (
    <article>
      <div className={styles.wrap}>
        <header className={styles.articleHero}>
          <p className={styles.kicker} style={{ color: "var(--orange-text)" }}>
            県別ミニバス事情 / PREFECTURE 02
          </p>
          <h1 className={`${styles.articleTitle} ${styles.serif}`}>
            新潟県——「1年で90チーム減った」という数字
          </h1>
          <p className={styles.articleMeta}>
            発行：{MEDIA_BRAND}（運営：Riot Basketball Academy）／ 2027年1月
            <br />
            県協会の公式資料に基づきます。数値はすべて出典を明記しています。
          </p>
          <Disclosure />
        </header>

        <div className={styles.body}>
          <p>
            新潟県バスケットボール協会の事業報告書には、目を引く数字があります。U12の登録チーム数が、2024年度の256チームから、2025年度は166チームへ。男子は136から92へ、女子は120から74へ。1年で90チームの減少です。
          </p>
          <p>
            ただし、この数字には留保があります。166も256も「4月上旬時点の加盟数」の比較です。年度途中で加盟するチームをどこまで含むのか、通年の確定値なのかは、事業報告書だけでは判断できません。減ったのがチームなのか、数える時点の違いなのか。そこを確かめるのが先で、騒ぐのはその後です。この記事は、その留保を付けたまま数字を紹介します。
          </p>
          <div className={styles.statGrid} role="group" aria-label="この記事の主要な数字">
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>256チーム</p>
              <p className={styles.statLabel}>新潟県のU12登録（2024年度・4月上旬時点）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>166チーム</p>
              <p className={styles.statLabel}>新潟県のU12登録（2025年度・4月上旬時点）</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>5支部</p>
              <p className={styles.statLabel}>上越・中越・下越・新潟・佐渡</p>
            </div>
            <div className={styles.statCell}>
              <p className={`${styles.statNum} ${styles.serif}`}>男女各16チーム</p>
              <p className={styles.statLabel}>県U12選手権の出場規模</p>
            </div>
          </div>
          <p className={styles.statNote}>出典は記事末尾の出典欄に明記しています。</p>

          <h2>構造は、明確な県</h2>
          <p>
            新潟の大会の組み立ては明快です。上越・中越・下越・新潟・佐渡の5支部で予選を行い、県大会へ。支部ごとの出場枠の配分は要項に明記されています。県U12選手権（Honda Cars長岡カップ第48回）は男女各16チーム。県U12リーグ戦（前期）もあり、トーナメントとリーグの両方を持っています。
          </p>

          <h2>入口と、その先</h2>
          <p>
            新潟には、もうひとつ対照的な数字があります。RBAが2027年1月に行った全国クリニック市場調査では、新潟県のU15クラブ登録は2,027人で全国2位でした。中学年代で「外で習う」土壌は、全国でも厚い方です。
          </p>
          <p>
            入口のU12で登録が細って見えて、その先のU15クラブが厚い。もし本当にU12の入口が細っているなら、数年後にU15の土壌にも影響が出ます。逆に、166が時点の取り方の問題なら、話は変わる。どちらなのかは、来年度の事業報告書で同じ時点の数字が出れば見えてきます。新潟の数字は、1年だけでは読めません。続けて見る価値のある県です。
          </p>
        </div>

        <div className={styles.sources}>
          <h2 className={styles.serif}>出典</h2>
          <ol>
            <li>
              登録チーム数（2024年度256チーム／2025年度166チーム、いずれも4月上旬加盟数）：新潟県バスケットボール協会 2025年度事業報告書
              https://niigata-basketball.jp/wp/wp-content/themes/nbba/images/about/2025年度_事業報告書.pdf
            </li>
            <li>
              県U12選手権の規模（男女各16チーム）：第48回新潟県U12選手権大会要項
              https://niigata-basketball.jp/wp/wp-content/uploads/2025/11/9c205bbb78c51ed87f0e69bdda68766b.pdf
            </li>
            <li>
              県U12リーグ戦・支部枠配分：新潟県バスケットボール協会 県U12リーグ戦要項
              https://niigata-basketball.jp/wp/wp-content/uploads/2026/06/936839236bdc0bfd7b8e152abe35117a.pdf
            </li>
            <li>
              U15クラブ登録2,027人（全国2位）：RBA 全国クリニック市場調査（2027年1月1日）。RBA自身の調査であり、協会公表値ではありません
            </li>
          </ol>
        </div>
      </div>
      <MediaNextNav current="prefecture-02" />
    </article>
  );
}
