import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { effectiveBylaws, proposedBylaws, sourceDetails, type GovernanceChapter } from "@/components/rba-governance-content";
import styles from "./governance.module.css";

export const metadata: Metadata = {
  title: "団体概要・現行会則・規約改訂案｜Riot Basketball Academy",
  description: "RBAの運営方針、2026年7月7日施行の現行会則全文、及び運営体制を整備するための未施行の会則改訂案を掲載しています。参加費、非営利性、運営責任、利益相反及び会計に関する考え方をご確認いただけます。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/about/governance", languages: { en: "https://riotbasketballacademy.com/about/governance", ja: "https://riotbasketballacademy.com/ja/about/governance", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/about/governance", ko: "https://riotbasketballacademy.com/ko/about/governance" } },
  openGraph: { title: "団体概要・会則｜Riot Basketball Academy", description: "非営利を目的とする運営方針、現行会則の原文及び未施行の改訂案を区別して掲載しています。", url: "https://riotbasketballacademy.com/ja/about/governance", type: "website" },
};

function Articles({ chapters }: { chapters: readonly GovernanceChapter[] }) {
  return <div className={styles.chapters}>{chapters.map((chapter, i) =>
    <section className={styles.chapter} key={chapter.section} aria-labelledby={"chapter-" + i + "-" + (chapters===effectiveBylaws?"active":"proposal")}>
      <h3 id={"chapter-" + i + "-" + (chapters===effectiveBylaws?"active":"proposal")}>{chapter.section}</h3>
      {chapter.items.map(article => <article className={styles.article} key={article.title}>
        <h4>{article.title}</h4>
        {article.text.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </article>)}
    </section>)}</div>;
}

export default function GovernancePage() {
  return <SiteFrame locale="ja" languagePage="about/governance">
    <div className={styles.page}>
      <header className={styles.hero}>
        <a className={styles.back} href="/ja/about">← RBAについて</a>
        <p className={styles.kicker}>団体運営・情報公開</p>
        <h1>団体概要・会則</h1>
        <p className={styles.lead}>子どもたちに継続して育成の機会を提供するため、RBAの活動目的、資金の使途、意思決定の仕組み及び運営上の責任を公開しています。</p>
        <div className={styles.heroMeta}><span>Riot Basketball Academy</span><span>拠点：宮城県仙台市</span><span>代表：西尾 優人</span></div>
      </header>

      <div className={styles.body}>
        <nav className={styles.index} aria-label="団体概要ページの目次">
          <a href="#overview">01　運営の基本</a>
          <a href="#effective">02　現行会則全文</a>
          <a href="#draft">03　会則改訂案（定款相当）</a>
          <a href="#legal-notes">04　法的な位置付けと確認事項</a>
        </nav>

        <section className={styles.section} id="overview" aria-labelledby="overview-heading">
          <p className={styles.sectionNo}>01 / 活動目的と運営方針</p>
          <h2 id="overview-heading">育成を目的とする非営利の活動</h2>
          <p>RBAは、バスケットボールを通じて子どもたちの健全な成長を支え、指導者や保護者の学びを深めるとともに、地域スポーツの振興と国内外の交流に取り組んでいます。活動を継続するための財源として、参加費、会費、協賛金、寄付金及び事業収入を受け入れています。</p>
          <p><strong>非営利を目的とすることは、すべての活動を無償で行うことを意味するものではありません。</strong>指導、安全管理、運営に必要な適正な報酬や費用を支払った後に生じた剰余金は、構成員に分配せず、団体の目的を達成するためにのみ使用することを現行会則で定めています。</p>
          <div className={styles.principles}>
            <div><span>01 / 活動財源</span><strong>参加費は活動を支える財源</strong><p>指導、会場、保険、安全対策などを支えるための料金です。</p></div>
            <div><span>02 / 剰余金</span><strong>剰余金は分配しない</strong><p>剰余金を構成員に分配せず、団体の目的を達成するために使用します。</p></div>
            <div><span>03 / 説明責任</span><strong>費用と責任の所在を明確に</strong><p>参加条件、費用負担、契約の当事者及び施設の利用条件を区別して明示します。</p></div>
          </div>
          <p className={styles.note}>団体が非営利を目的とすることと、法人格の有無、税制上の資格、公共施設の利用可否は、それぞれ別の問題です。取引や施設利用に当たっては、個別に必要な法的確認を行います。</p>
        </section>

        <section className={styles.section} id="effective" aria-labelledby="effective-heading">
          <div className={styles.sectionTop}>
            <div><p className={styles.sectionNo}>02 / 現行会則</p><h2 id="effective-heading">現行会則</h2></div>
            <span className={styles.effectiveBadge}>2026年7月7日施行</span>
          </div>
          <p>以下は、保存されている「{sourceDetails.title}」に基づく現行会則の全文です。現行会則と未施行の改訂案を区別するため、施行日を明記しています。</p>
          <p className={styles.source}>原典：{sourceDetails.source} ／ 理念「世界基準の育成環境を、すべての子どもたちへ。」</p>
          <details className={styles.disclosure} open>
            <summary>現行会則・全17条を読む <span>11章</span></summary>
            <div className={styles.disclosureBody}>
              <Articles chapters={effectiveBylaws} />
              <p className={styles.enactment}>附則　本会則は2026年7月7日より施行する。</p>
            </div>
          </details>
        </section>

        <section className={styles.section} id="draft" aria-labelledby="draft-heading">
          <div className={styles.sectionTop}>
            <div><p className={styles.sectionNo}>03 / 会則改訂案</p><h2 id="draft-heading">会則改訂案（定款相当）</h2></div>
            <span className={styles.draftBadge}>草案・未施行</span>
          </div>
          <p>以下は、非営利を目的とする団体としての運営体制と責任を明確にするために作成した<strong>全29条の会則改訂案</strong>です。正会員の定義、総会と議決、代表者の役割、報酬及び利益相反、事業別の会計管理、子どもの安全、施設利用並びに解散時の残余財産の取扱いを定めています。</p>
          <p className={styles.warning}><strong>重要：</strong>本案は検討段階にあり、現行会則の改正について正式な決議や施行を行ったものではありません。将来法人化する場合には、選択する法人制度に応じて定款を別途作成し、必要な認証や登記等の手続を行います。「定款相当」とは、定款の内容を検討するための規約案を指し、登記済みの定款ではありません。</p>
          <details className={styles.disclosure}>
            <summary>会則改訂案（全29条）を読む <span>6章</span></summary>
            <div className={styles.disclosureBody}>
              <Articles chapters={proposedBylaws} />
              <p className={styles.enactment}>附則（案）　本改訂案の施行日及び経過措置は、必要な構成員及び役職者の確認を行い、所定の承認手続を経た上で、別途決定する。</p>
            </div>
          </details>
        </section>

        <section className={styles.section} id="legal-notes" aria-labelledby="legal-heading">
          <p className={styles.sectionNo}>04 / 法的な位置付け</p>
          <h2 id="legal-heading">法的な位置付けと確認事項</h2>
          <p>現行会則の存在は、法人登記、税法上の非営利型法人への該当又は公益認定等を証明するものではありません。法的主体、議決権を持つ構成員の確定、会計と契約名義の区分及び監査体制については、現時点で公開できる確証がないため、未確認事項として扱っています。</p>
          <div className={styles.checks}>
            <p><strong>構成員・機関</strong>　正会員名簿、意思決定記録、代表・監査担当者の正式な選任と権限</p>
            <p><strong>資金・契約</strong>　RBAと他の事業主体の収支区分、資産管理、寄付と広告対価の区別、適正報酬</p>
            <p><strong>施設・遠征</strong>　各施設の予約名義・目的・許可、輸送・宿泊の手配主体と安全責任</p>
            <p><strong>法制度</strong>　法人格の選択、税務上の取扱い、必要な認証・登記、制度ごとの定款要件</p>
          </div>
          <h3 className={styles.sourceHeading}>確認に用いた主な公的情報</h3>
          <ul className={styles.sources}>
            <li><a href="https://www.pref.okinawa.jp/kurashikankyo/katsudo/1004889/1004905.html" target="_blank" rel="noopener noreferrer">沖縄県｜NPO法人設立に関するQ&amp;A（非営利と有償事業） ↗</a></li>
            <li><a href="https://www.cao.go.jp/others/koeki_npo/koeki_npo_seido.html" target="_blank" rel="noopener noreferrer">内閣府｜公益法人制度とNPO法人制度の比較 ↗</a></li>
            <li><a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/hojin/5100_besshi.htm" target="_blank" rel="noopener noreferrer">国税庁｜非営利型法人の要件 ↗</a></li>
            <li><a href="https://www1.g-reiki.net/city.tatsuno/reiki_honbun/r397RG00000680.html" target="_blank" rel="noopener noreferrer">たつの市｜体育施設条例 ↗</a></li>
          </ul>
          <p className={styles.note}>本ページは、団体の活動原則、現行会則及び改訂案の検討状況を公開するものです。特定の法的資格や税制上の優遇を主張するものではありません。施設利用許可、契約、法人化については、個別に施設管理者や専門家への確認を優先します。</p>
          <a className={styles.contact} href="mailto:riot.training.base@gmail.com?subject=RBA%E5%9B%A3%E4%BD%93%E4%BC%9A%E5%89%87%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E7%85%A7%E4%BC%9A">団体会則について問い合わせる ↗</a>
        </section>
        <section><h2>運営・情報公開基準</h2><p>最終改定日：2026年11月28日。料金、日程及び参加条件は公開前に照合し、未確定の事項はその旨を明示します。未成年者の安全確保、保護者の同意、決済・返金の記録及び関係者への報告を運営の基本とします。</p><p><a href="/ja/legal">特定商取引法に基づく表記</a>　<a href="/ja/privacy">プライバシーポリシー</a></p></section><div className={styles.bottomNav}><a href="/ja/about">← 団体紹介へ戻る</a><a href="/ja/policies">参加規約・安全方針を見る →</a></div>
      </div>
    </div>
  </SiteFrame>;
}
