"use client";

import { useState } from "react";
import styles from "./development-pathway.module.css";

const pathways = [
  { id: "player", label: "選手・保護者", need: "普段の練習で、もっと自分で考えてプレーしたい", first: "無料の育成ガイドからテーマを一つ選ぶ", action: "育成ガイドを見る", href: "/ja/development", next: "MY HOME COURTで目標・振り返りを続ける", nextHref: "/ja/my-homecourt", proof: "本人が選んだテーマ、試した場面、次の一歩。得点だけで評価しない。", fee: "無料の入口あり。月額プラン・イベントは別契約。" },
  { id: "coach", label: "指導者", need: "練習の意図と試合へのつながりを改善したい", first: "D-HUBで練習設計の考え方を確認する", action: "D-HUBの内容を見る", href: "/ja/d-hub", next: "個別の指導者支援について相談する", nextHref: "/ja/services/advanced#mentoring", proof: "練習のねらい、選手が判断する場面、実践後の修正点。", fee: "COACH LABの月額・利用条件は公式案内をご確認ください。個別支援は別見積。" },
  { id: "team", label: "クラブ・学校", need: "単発指導を普段のチーム練習につなげたい", first: "チームの継続支援モデルを確認する", action: "継続支援の内容を見る", href: "/ja/team-development", next: "チーム訪問・継続指導の条件を相談する", nextHref: "/ja/clinic-request", proof: "対象年代・課題、練習設計、担当者への引継ぎ、再確認日。", fee: "訪問指導の参考価格は公式案内へ。継続契約は個別見積。" },
  { id: "region", label: "自治体・地域主催者", need: "地域の指導者と子どもに継続的な育成機会を届けたい", first: "地域事業の目的・対象・安全体制から相談する", action: "地域の開催を相談する", href: "/ja/clinic-request", next: "育成プロジェクトの設計例を見る", nextHref: "/ja/development-projects", proof: "活動回数、参加機会、指導者研修、費用と責任分担、活動報告。", fee: "事業内容・施設・人員・調達条件を確認して個別見積。" },
  { id: "global", label: "海外クラブ・国際交流", need: "日本で育成交流・合同指導を計画したい", first: "来日スポーツ指導のサービス範囲を確認する", action: "JAPAN COURT EXCHANGEを見る", href: "/ja/international/japan-court-exchange", next: "国際交流の全体案内を確認する", nextHref: "/ja/international", proof: "交流目的、参加条件、指導時間、受入・安全体制、事後共有。", fee: "指導サービスは正式見積。航空券・宿泊等の旅行契約は別。" },
  { id: "partner", label: "企業・協賛", need: "地域の子どもを支え、活動の成果を確認したい", first: "広告と企画協賛を区別して検討する", action: "企業広告の正式条件を見る", href: "/ja/support", next: "企画協賛・地域連携を相談する", nextHref: "/ja/partners", proof: "合意した掲出内容、活動報告、実施範囲。観客数や広告成果は保証しない。", fee: "月額広告の料金は公式案内へ。企画協賛は別契約。" }
] as const;

type PathwayId = typeof pathways[number]["id"];

export function DevelopmentPathway() {
  const [selected, setSelected] = useState<PathwayId>("player");
  const current = pathways.find(item => item.id === selected) ?? pathways[0];
  return (
    <section className={styles.section} id="development-pathway" aria-labelledby="development-pathway-heading">
      <div className={styles.wrap}>
        <p className={styles.kicker}>DEVELOPMENT WITHOUT BORDERS / RBA</p>
        <h2 id="development-pathway-heading">いまの環境から、次の成長へ。</h2>
        <p className={styles.lead}>所属を変えることや有料会員になることが前提ではありません。目的を選ぶと、既存の公式サービスと相談先が分かります。</p>
        <fieldset className={styles.selector}>
          <legend>あなたの立場・目的</legend>
          {pathways.map(item => (
            <label key={item.id} className={styles.option} data-selected={selected === item.id}>
              <input type="radio" name="rba-development-role" value={item.id} checked={selected === item.id} onChange={() => setSelected(item.id)} />
              <span>{item.label}</span>
            </label>
          ))}
        </fieldset>
        <div className={styles.result} aria-live="polite">
          <div><p className={styles.kicker}>YOUR NEXT STEP</p><h3>{current.need}</h3><p>{current.first}</p>
            <a className={styles.primary} href={current.href} data-growth-id={`pathway-${current.id}-first`}>{current.action} →</a>
            <a className={styles.secondary} href={current.nextHref} data-growth-id={`pathway-${current.id}-next`}>{current.next} →</a>
          </div>
          <aside className={styles.evidence}><h4>何を振り返るか</h4><p>{current.proof}</p><h4>費用・契約</h4><p>{current.fee}</p></aside>
        </div>
        <p className={styles.note}>選択するだけでは内容を保存・送信しません。リンクのクリックは既存の固定CTA識別子による計測対象です。リンク先では正式な利用条件をご確認ください。相談やページ閲覧だけで、契約・課金・参加枠の確保は発生しません。</p>
      </div>
    </section>
  );
}
