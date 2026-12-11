import { KobeGamesRecruitment } from "@/components/kobe-games-recruitment";
import { rbaBrand } from "@/lib/rba-brand-copy";
import Link from "next/link";
import {ArrowRight, BookOpen, CalendarDays, Check, ClipboardCheck, Clock3, FileText, HeartPulse, History, ShieldCheck, Sparkles, Target, Users} from "lucide-react";
import {SiteFrame} from "@/components/site-frame";
import {memberArticles} from "@/lib/member-articles";

export function HomecourtPlusPage(){
  const counts={
    total:memberArticles.length,
    player:memberArticles.filter(item=>item.role==="player").length,
    parent:memberArticles.filter(item=>item.role==="parent").length,
    coach:memberArticles.filter(item=>item.role==="coach").length,
  };
  return <SiteFrame locale="ja" languagePage="my-homecourt">
    <main className="hc-plus-page">
      <section className="hc-plus-hero section-pad">
        <p className="section-index inverse">MY HOME COURT / PLUS</p>
        <h1>学んだことを、<br/>その週のバスケで使う。</h1>
        <p>{rbaBrand.online} HOMECOURT PLUSは、RBA DEVELOPMENT LIBRARYの教科書・研究整理と、週次・月次の実践ツールを一つにした月額プランです。深く理解するだけで終わらず、今週やることを一つ決め、試し、振り返り、次を決めるところまでつなげます。</p>
        <div className="hc-plus-price"><strong>¥3,300</strong><span>/ 月</span><small>税込・月額</small></div>
        <div className="hc-plus-actions">
          <Link className="button button-member" href="/ja/my-homecourt/app/plus">HOMECOURT PLUSを始める <ArrowRight size={17}/></Link>
          <a className="button button-light" href="#difference">無料版との違いを見る <ArrowRight size={17}/></a>
        </div>
        <p className="hc-plus-small">今のチームに所属したまま使えます。決済にはRBA IDでのログインが必要です。</p>
      </section>

      <KobeGamesRecruitment audience="family" source="homecourt_plus" />
      <section className="hc-plus-tools section-pad" id="development-needs">
        <div className="section-head"><div><p className="section-index">DEVELOPMENT PATH / YOUR NEEDS</p><h2>所属を変えずに、もう一つの育成環境を。</h2></div><p>今のチームで学ぶことを大切にしながら、自分に必要な課題と次の実践機会を選べる場所です。</p></div>
        <div className="hc-plus-tool-grid">
          <article><Target/><span>PLAYERS / 選手</span><h3>練習を試合につなげたい。</h3><p>自分のテーマを一つ選び、相手や仲間を見て判断する練習を試し、できた場面を振り返ります。</p></article>
          <article><Users/><span>FAMILIES / 保護者</span><h3>成長をどう支えたらいい？</h3><p>出場機会、練習量、家庭での関わりや進路の考え方を、保護者向けガイドで整理します。</p></article>
          <article><BookOpen/><span>COACHES / 指導者</span><h3>選手が考える練習を設計したい。</h3><p>練習の意図と観察点を学び、所属チームの現場で一つ試します。必要に応じて別契約のD-HUBも検討できます。</p></article>
        </div>
      </section>

      <section className="hc-plus-method section-pad" id="court-to-court">
        <div className="section-head"><div><p className="section-index">ONLINE → COURT → REVIEW</p><h2>オンラインで学ぶ。コートで試す。</h2></div><p>日々の練習と、全国のクリニックや実戦機会を、自分の課題でつなげます。</p></div>
        <div className="hc-plus-method-grid">
          <article><span>01</span><Target/><h3>課題を決める</h3><p>今週のテーマと、試してみることを記録します。</p></article>
          <article><span>02</span><BookOpen/><h3>普段の練習へ</h3><p>ガイドを読み、今のチームで一つ試します。</p></article>
          <article><span>03</span><CalendarDays/><h3>実践機会を探す</h3><p>クリニック・BACKBONE・大会などから目的に合う機会を検討できます。</p><Link href="/ja/opportunities">活動一覧を見る <ArrowRight size={16}/></Link></article>
          <article><span>04</span><History/><h3>次につなげる</h3><p>気づいたことを月次レビューに残し、次のテーマを選びます。</p></article>
        </div>
        <p className="hc-plus-small">クリニックや大会などは月額会費に含まれない別プログラムです。参加費・対象・選考・開催状況は各案内でご確認ください。PLUSへの加入は一般参加の条件ではありません。個別動画添削・個別面談、出場・進学・海外参加の保証はありません。</p>
      </section>

      <section className="hc-plus-method section-pad">
        <div className="section-head"><div><p className="section-index">WEEKLY LOOP</p><h2>毎週やることは、4つだけ。</h2></div><p>全部の機能を使う必要はありません。1週間に一つテーマを決め、必要な機能から使ってみましょう。</p></div>
        <div className="hc-plus-method-grid">
          <article><span>01</span><Target/><h3>決める</h3><p>今週、試したいことを一つ決めます。</p></article>
          <article><span>02</span><BookOpen/><h3>学ぶ</h3><p>必要な実践ガイドを一つ読みます。</p></article>
          <article><span>03</span><ClipboardCheck/><h3>試す</h3><p>練習や試合で実際にやってみます。</p></article>
          <article><span>04</span><History/><h3>振り返る</h3><p>できたことと次に変えることを残します。</p></article>
        </div>
      </section>

      <section className="hc-plus-library section-pad">
        <div className="section-head"><div><p className="section-index">RBA DEVELOPMENT LIBRARY</p><h2>{counts.total}本の実践ガイド＋教科書。</h2></div><p>無料JOURNALで育成について学び、PLUSでは教科書や詳しい解説、実践ガイドを保存して繰り返し活用できます。</p></div>
        <div className="hc-plus-library-metrics">
          <article><strong>{counts.player}</strong><span>選手向け</span><p>試合の判断、1on1、シュート、守備、振り返り、コンディション。</p></article>
          <article><strong>{counts.parent}</strong><span>保護者向け</span><p>出場時間、移籍、進路、練習量、指導者との対話、家庭での関わり。</p></article>
          <article><strong>{counts.coach}</strong><span>指導者向け</span><p>練習設計、試合運営、フィードバック、保護者面談、S&C・安全。</p></article>
        </div>
      </section>

      <section className="hc-plus-tools section-pad">
        <div className="section-head"><div><p className="section-index">LIBRARY STRUCTURE</p><h2>記事ではなく、育成の資料庫として整理する。</h2></div><p>必要なテーマを探しやすいように、内容をテーマごとに整理しています。内容は追加・更新され、古い制度情報は更新履歴を残します。</p></div>
        <div className="hc-plus-tool-grid">
          <article><BookOpen/><span>YOUTH DEVELOPMENT</span><h3>発達・LTAD・成熟</h3><p>成長、Relative Age、Early / Late Developer、Talent Development。</p></article>
          <article><Target/><span>PRACTICE / GAME</span><h3>練習設計とゲーム理解</h3><p>CLA、SSG、Decision Making、Spacing、Advantage、Feedback。</p></article>
          <article><HeartPulse/><span>S&C / GIRLS</span><h3>身体づくりと女子育成</h3><p>Strength、Load、Recovery、ACL、成長期、女子の競技環境。</p></article>
          <article><Users/><span>PARENT / COACH</span><h3>保護者・指導者</h3><p>チーム選び、移籍、出場時間、対話、観察、コーチ教育。</p></article>
          <article><Sparkles/><span>3x3 / COMPETITION</span><h3>3x3と競技環境</h3><p>3x3 pathway、試合数、出場機会、リーグ・大会設計。</p></article>
          <article><FileText/><span>WORLD MAP / RESEARCH</span><h3>世界の制度と一次資料</h3><p>FIBA・各国協会・研究論文を国・テーマ・年代から参照できます。</p></article>
        </div>
        <div className="hc-plus-library-metrics">
          <article><strong>GUIDE</strong><span>実践ガイド｜5〜10分</span><p>次の練習や会話で一つ使うための短いガイド。</p></article>
          <article><strong>DEEP DIVE</strong><span>深掘り解説｜15〜30分</span><p>研究・一次資料と、現場でどう考えるかまで整理します。</p></article>
          <article><strong>TEXTBOOK</strong><span>保存版教材</span><p>章立て、参考文献、比較表、チェックリストまで含む教科書です。</p></article>
        </div>
      </section>

      <section className="hc-plus-tools section-pad">
        <div className="section-head"><div><p className="section-index">PLUS TOOLS</p><h2>読むだけで終わらないための機能。</h2></div><p>現在MY HOME COURTで利用できる機能をご紹介します。</p></div>
        <div className="hc-plus-tool-grid">
          <article><Target/><span>WEEKLY DEVELOPMENT</span><h3>今週のテーマ</h3><p>テーマ、実際にやること、できたと判断する目印まで一つにまとめます。</p></article>
          <article><HeartPulse/><span>CONDITION</span><h3>7日間のコンディション</h3><p>エネルギー、疲労、睡眠、痛みの記録を一週間単位で見返せます。</p></article>
          <article><CalendarDays/><span>SMART PREP｜試合・遠征の準備</span><h3>大会・遠征の準備</h3><p>予定から逆算して、持ち物、移動、回復、準備項目を整理できます。</p></article>
          <article><BookOpen/><span>LEARN</span><h3>会員向け実践ガイド</h3><p>読む → 一つ試す → 振り返る、までを記事の中で進められます。</p></article>
          <article><History/><span>MONTHLY REVIEW</span><h3>1か月を振り返る</h3><p>今月の変化、続けたいこと、次の一歩を月ごとに残します。</p></article>
          <article><FileText/><span>DEVELOPMENT REPORT</span><h3>成長記録を1枚にする</h3><p>週次テーマ、月次レビュー、参加履歴をまとめ、印刷・PDF保存できます。 得点や順位で子どもを比較するためではなく、本人の目標、試したこと、次の課題を確認する既存の成長記録です。</p></article>
        </div>
        <p className="hc-plus-health"><ShieldCheck size={17}/>コンディション記録は医療診断や能力評価ではありません。痛みや症状がある場合は、医療専門職の判断を優先してください。</p>
      </section>

      <section className="hc-plus-roles section-pad">
        <div className="section-head"><div><p className="section-index">PLAYER / PARENT / COACH</p><h2>立場によって、使い方が変わります。</h2></div></div>
        <div className="hc-plus-role-grid">
          <article><Users/><span>PLAYER</span><h3>選手</h3><p>次の試合で試すことを決める。動画を一場面だけ振り返る。体調と予定も一緒に見る。</p><strong>例：キャッチ前に見る → 試す → 動画で確認 → 次のテーマへ</strong></article>
          <article><Users/><span>PARENT</span><h3>保護者</h3><p>出場時間や進路に迷った時、感情だけで結論を出さず、状況を整理して次に聞くことを決める。</p><strong>例：記事を読む → 家庭で整理 → コーチへ確認 → 月末に振り返る</strong></article>
          <article><Users/><span>COACH</span><h3>指導者</h3><p>練習前に観察項目を一つ決め、現場で見て、試合後に次の修正を残す。</p><strong>例：テーマ設定 → 練習設計 → 観察 → 映像・試合後レビュー</strong></article>
        </div>
      </section>

      <section className="hc-plus-first-month section-pad">
        <div className="section-head"><div><p className="section-index">FIRST MONTH</p><h2>最初の1か月は、これだけで十分です。</h2></div></div>
        <div className="hc-plus-month-grid">
          <article><span>WEEK 01</span><h3>一つ決める</h3><p>今週のテーマを一つ設定します。最初から完璧な目標でなくて構いません。</p></article>
          <article><span>WEEK 02</span><h3>一つ読む</h3><p>今のテーマに近い会員ガイドを一つ選び、実際に試します。</p></article>
          <article><span>WEEK 03</span><h3>予定と状態を見る</h3><p>次の試合や遠征から逆算し、準備とコンディションを確認します。</p></article>
          <article><span>WEEK 04</span><h3>1か月を振り返る</h3><p>変わったこと、まだ難しいこと、次に続けることを月次レビューに残します。</p></article>
        </div>
      </section>

      <section className="hc-plus-compare section-pad" id="difference">
        <div className="section-head"><div><p className="section-index">FREE / PLUS</p><h2>無料版との違い。</h2></div><p>無料版でも活動や記事を探せます。PLUSでは、継続した学びと実践を支える機能をご用意しています。</p></div>
        <div className="hc-plus-compare-grid">
          <article>
            <span>RBA ID / ¥0</span><h3>無料で使う</h3>
            <ul><li><Check/>JOURNALを読む</li><li><Check/>活動を探す</li><li><Check/>参加履歴を残す</li><li><Check/>気になる活動を保存する</li><li><Check/>自分に合った活動を探す</li></ul>
            <Link className="button button-light" href="/ja/my-homecourt">無料版を見る <ArrowRight size={16}/></Link>
          </article>
          <article className="is-plus">
            <span>HOMECOURT PLUS / ¥3,300</span><h3>毎週使う</h3>
            <ul><li><Check/>会員向け実践ガイド {counts.total}本</li><li><Check/>WEEKLY DEVELOPMENT</li><li><Check/>7日間のコンディション推移</li><li><Check/>SMART PREP｜試合・遠征の準備</li><li><Check/>MONTHLY REVIEW</li><li><Check/>DEVELOPMENT REPORT / PDF</li></ul>
            <Link className="button button-member" href="/ja/my-homecourt/app/plus">PLUSを始める <ArrowRight size={16}/></Link>
          </article>
        </div>
      </section>

      <section className="hc-plus-compare section-pad">
        <div className="section-head"><div><p className="section-index">PLUS / D-HUB</p><h2>PLUSで学ぶ。D-HUBで実践する。</h2></div><p>HOMECOURT PLUSは、必要なときに戻れる教科書と育成ツール。D-HUBは、テーマに沿って現場で試し、振り返りを続けるプログラムです。</p></div>
        <div className="hc-plus-compare-grid">
          <article><span>HOMECOURT PLUS</span><h3>調べる・学ぶ・記録する</h3><ul><li><Check/>DEVELOPMENT LIBRARY</li><li><Check/>WEEKLY DEVELOPMENT</li><li><Check/>試合・遠征準備 / CONDITION</li><li><Check/>MONTHLY REVIEW</li></ul></article>
          <article className="is-plus"><span>D-HUB</span><h3>順番に学び、現場で試す</h3><ul><li><Check/>COACH LAB / 指導者</li><li><Check/>PLAYERS / 選手</li><li><Check/>課題 → 実践 → 振り返り</li><li><Check/>順番のある継続育成</li></ul><Link className="button button-member" href="/ja/d-hub">D-HUBを見る <ArrowRight size={16}/></Link><Link className="button button-light" href="/ja/d-hub#free-sample">登録不要の実践例を試す <ArrowRight size={16}/></Link></article>
        </div>
      </section>

      <section className="hc-plus-tools section-pad" id="next-action">
        <div className="section-head"><div><p className="section-index">YOUR NEXT ACTION</p><h2>今の状況から、一つだけ始めよう。</h2></div><p>必要なサービスだけを選べます。すでに契約している方は再購入せず、既存のアカウントからご利用ください。</p></div>
        <div className="hc-plus-tool-grid">
          <article><Users/><h3>初めての方</h3><p>まず無料RBA IDの使い方を確認。カード登録や有料契約は不要です。</p><Link href="/ja/my-homecourt/guide">無料の始め方を見る <ArrowRight size={16}/></Link></article>
          <article><Target/><h3>PLUSを利用中の方</h3><p>いつものアカウントで、今週のテーマと月次レビューを見直しましょう。</p><Link href="/ja/my-homecourt">MY HOME COURTへ <ArrowRight size={16}/></Link></article>
          <article><CalendarDays/><h3>近くに開催がない方</h3><p>地域の開催希望を無料で伝えられます。登録だけでは開催・参加は確定しません。</p><Link href="/ja/clinic-interest">地域の開催希望について <ArrowRight size={16}/></Link></article>
        </div>
        <div className="hc-plus-tool-grid" aria-label="よくある質問">
          <article><h3>チームを移籍する必要は？</h3><p>ありません。今の所属先の予定や参加ルールを確認しながら、必要な学びを取り入れてください。</p></article>
          <article><h3>月額会費だけで遠征に行けますか？</h3><p>いいえ。遠征や大会の費用、選考、参加条件、旅行契約は各企画の正式案内に従います。</p></article>
          <article><h3>上達や進路を約束してもらえますか？</h3><p>結果は保証しません。学習・実践・振り返りを支える教材とツールを提供します。個別指導の契約とは異なります。</p></article>
        </div>
      </section>

      <section className="hc-plus-terms section-pad">
        <div><Clock3/><span>MONTHLY</span><strong>月額3,300円</strong><p>月額制です。契約内容・カード変更・解約手続きはStripeの会員ページから行えます。</p></div>
        <div><ShieldCheck/><span>CANCEL</span><strong>解約後も利用期間までは使えます</strong><p>月途中で解約した場合の日割り返金はありません。反映に少し時間がかかる場合があります。</p></div>
        <div><Sparkles/><span>RBA ID</span><strong>現在の所属はそのまま</strong><p>チームを辞めたり、RBA所属になる必要はありません。今の所属を変えずに、外からの学びを取り入れるための場所です。</p></div>
      </section>

      <section className="hc-plus-final section-pad">
        <p className="section-index inverse">START HOMECOURT PLUS</p>
        <h2>毎週、一つだけ。</h2>
        <p>全部をやる必要はありません。今の自分に必要なものを一つ選び、次の練習へ持っていく。その繰り返しに使ってください。</p>
        <Link className="button button-light" href="/ja/my-homecourt/app/plus">月額3,300円で始める <ArrowRight size={17}/></Link>
      </section>
    </main>
  </SiteFrame>;
}
