"use client";

import { useState } from "react";
import { coachCampOptions, estimateCoachCamp, shizugawaCoachCamp, type CoachCampOption } from "@/lib/camp-coach-learning";
import styles from "./united-miyagi.module.css";

export function CampCoachLearning() {
  const [option, setOption] = useState<CoachCampOption>("coach_stay");
  const [count, setCount] = useState(1);
  const [day, setDay] = useState("2/6");
  const estimate = estimateCoachCamp(option, count);
  const mail = [
    shizugawaCoachCamp.event + "｜指導者研修参加希望",
    "希望区分：" + (estimate?.plan.label ?? ""),
    "人数：" + count + "名",
    "希望日：" + (option === "coach_day" ? day : "2/6・2/7"),
    "代表者氏名・所属：",
    "希望する学習テーマ：",
    "※参加意向のみ。予約・決済・参加確定ではありません。",
  ].join("\n");
  const href = "mailto:" + shizugawaCoachCamp.email + "?subject=" + encodeURIComponent("志津川育成合宿2027｜指導者研修の相談") + "&body=" + encodeURIComponent(mail);
  const money = (n: number) => n.toLocaleString("ja-JP") + "円";
  return <section id="coach-development" className={styles.section} aria-labelledby="coach-development-title">
    <div className={styles.bridge}>
      <p className={styles.kicker}>RBA UNITED × D-HUB / COACH DEVELOPMENT</p>
      <h2 id="coach-development-title">指導者も、学ぶ側へ。</h2>
      <p>2027年2月6日〜7日。選手の練習をただ見学するだけでなく、練習設計の背景やコーチングの意図を学ぶ指導者向け研修を計画しています。</p>
      <h3>研修テーマ（予定）</h3>
      <ul><li>育成年代の原理原則とゲームにつながる練習設計</li><li>選手の判断・スペーシング・コーチング介入の観察</li><li>振り返り、質疑応答、自チームでの実践への落とし込み</li><li>宿泊参加時の夜間ディスカッション（施設日程に従う）</li></ul>
      <p>対象は成人の指導者です。保護者向けの同行宿泊商品は設けません。研修参加者は見学・学習者として参加し、未成年者の指導・引率・夜間見守りの責任者には自動的になりません。</p>
      <h3>希望プラン・参考価格</h3>
      <p className={styles.notice}>下記は検討中の税込参考価格です。研修の実施・定員・宿泊枠・食事・料金・取消条件の確定後に正式案内します。現時点では指導者向け決済を受け付けていません。</p>
      <div className={styles.application}>
        <label>希望する指導者研修<select value={option} onChange={e=>setOption(e.target.value as CoachCampOption)}>{coachCampOptions.map(p=><option key={p.key} value={p.key}>{p.label}｜{money(p.amount)}</option>)}</select></label>
        {option === "coach_day" && <label>希望日<select value={day} onChange={e=>setDay(e.target.value)}><option value="2/6">2月6日（土）</option><option value="2/7">2月7日（日）</option></select></label>}
        <label>指導者人数<select value={count} onChange={e=>setCount(Number(e.target.value))}>{Array.from({length:10},(_,i)=>i+1).map(n=><option key={n} value={n}>{n}名</option>)}</select></label>
      </div>
      {estimate && <p>参考合計：<strong>{money(estimate.total)}</strong>（交通費・日帰りプランの食事別途。枠の確保を保証しません。）</p>}
      <a className={styles.button} href={href}>指導者研修についてメールで相談 →</a>
      <p>メール相談は任意・無料です。選手の申込とは別の手続きです。既に選手参加費をお支払い済みの場合、再決済は不要です。</p>
      <p>日常の指導者教育：<a href="/ja/d-hub/coaches">D-HUB COACH LAB</a>（別サービス・入会は任意）。</p>
    </div>
  </section>;
}
