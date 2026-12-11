import { KobeGamesRecruitment } from "@/components/kobe-games-recruitment";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { summarizeDhubActivity, type DhubActivity } from "@/lib/dhub-activity-summary";
type Props = {
  program: "coach_lab" | "players";
  activity: DhubActivity[] | null;
  referenceTime: number;
  next: { title: string; href: string };
  locale?: "ja" | "en";
};

export function DhubMemberMomentum({ program, activity, next, referenceTime, locale = "ja" }: Props) {
  const coach = program === "coach_lab";
  const en = locale === "en";
  const {incompleteData,hasRecord,recent,month,previous,completed}=summarizeDhubActivity(activity,referenceTime);
  const heading = incompleteData
    ? (en ? "Choose one next action." : "今できることを、一つ選ぶ。")
    : !hasRecord
      ? (en ? "Start with one small step." : "最初の一歩は、小さくていい。")
      : recent === 0
        ? (en ? "Welcome back. Start where you are." : "久しぶりでも、ここから再開できる。")
        : (en ? "Turn learning into your next practice." : "学んだことを、次の練習へ。");
  const base = en ? "/d-hub" : "/ja/d-hub";
  const root = base + (coach ? "/coaches" : "/players");
  const short = coach
    ? { href: root + "/member/toolkit#practice-builder", title: "次の練習を組み立てる", label: "3分 / 準備" }
    : en
      ? { href: root + "/articles/game-theme-one-only", title: "Choose one game theme", label: "3 MIN / PREPARE" }
      : { href: root + "/articles/game-theme-one-only", title: "試合前のテーマを一つ決める", label: "3分 / 準備" };
  const review = coach
    ? { href: root + "/member/toolkit", title: "指導後のレビューシート", label: "5分 / 振り返り" }
    : en
      ? { href: root + "/articles/postgame-three-lines", title: "Three-line reflection", label: "5 MIN / REVIEW" }
      : { href: root + "/member/diary", title: "MY DIARYに一場面を残す", label: "5分 / 振り返り" };
  const cards = [short, { ...next, label: en ? "10–15 MIN / LEARN & TRY" : "10〜15分 / 学びと実践" }, review];
  return (
    <section className={coach ? "dhub-member-section section-pad" : "dhub-player-toolkit section-pad"} aria-labelledby="dhub-momentum-heading">
      <KobeGamesRecruitment audience={coach ? "coach" : "player"} locale={locale} source={coach ? "dhub_coach" : "dhub_player"} />
      <div className="section-head">
        <div><p className="section-index">MY NEXT STEP / D-HUB</p><h2 id="dhub-momentum-heading">{heading}</h2></div>
        <p>{en ? "No catch-up requirement. Pick one task that fits your time and energy; rest when you need to." : "未消化の教材を取り戻す必要はありません。今の生活や体調に合う課題を一つ。休む日も大切にします。"}</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,220px),1fr))",gap:16,marginTop:20}}>
        {cards.map((card, i) => <article key={i} style={{border:"1px solid #c9d3df",borderRadius:12,padding:18,background:"#fff",color:"#132238",minWidth:0}}>
          <p style={{fontSize:12,fontWeight:700,letterSpacing:".05em",color:"#405b73"}}>{card.label}</p>
          <h3 style={{fontSize:20,lineHeight:1.4,overflowWrap:"anywhere"}}>{card.title}</h3>
          <Link className="button button-light" href={card.href} style={{display:"inline-flex",alignItems:"center",gap:8,maxWidth:"100%",whiteSpace:"normal"}}>{en?"Open":"取り組む"} <ArrowRight size={16}/></Link>
        </article>)}
      </div>
      <div style={{marginTop:20,padding:18,borderRadius:12,border:"1px solid #c9d3df",background:"#f5f8fb",color:"#132238"}}>
        <h3>{en?"Your own learning record":"自分の学びの記録"}</h3>
        {incompleteData ? <p>{en?"Activity records are not available right now. You can still use the learning materials.":"記録を確認できない状態です。教材は引き続き利用できます。"}</p> : <p>{en?"Progress records last updated":"最終更新が直近の進捗記録"}：<strong>{recent}</strong>{en?" in 7 days":"件／7日"} · <strong>{month}</strong>{en?" in 30 days":"件／30日"}</p>}
        {!incompleteData&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:10,margin:"14px 0"}}>{[{label:en?"Previous 30 days":"その前の30日",value:previous},{label:en?"Latest status: completed":"現在の完了記録",value:completed}].map(x=><div key={x.label} style={{background:"#fff",padding:12,borderRadius:8,border:"1px solid #d1dbe4"}}><small>{x.label}</small><br/><strong style={{fontSize:24}}>{x.value}</strong></div>)}</div>}
        <details style={{margin:"16px 0"}}><summary style={{fontWeight:700,cursor:"pointer"}}>{en?"Monthly review: choose your next step":"月末の振り返り：次の課題を決める"}</summary><ol style={{paddingLeft:22}}>{(coach?["選手の行動で変わったことは？","自分の介入や練習設計で減らしたいことは？","次の4週間、どの課題を一つ試す？"]:en?["What did I notice on court?","What did I try, and what happened?","What is one next action?"]:["コートで新しく気づいたことは？","試したことと、その結果は？","次に取り組むことを一つ選ぶとしたら？"]).map(q=><li key={q}>{q}</li>)}</ol><Link href={review.href}>{review.title} <ArrowRight size={15}/></Link></details>
        <p style={{fontSize:13}}>{en?"Counts use each record’s latest update, not historical activity, improvement, visits, practice time, or a measure of ability. There are no streak penalties or rankings.":"カリキュラムの進捗記録の更新件数です。各記録の最終更新日時による集計で、過去の更新履歴や成長量を表すものではありません。ログイン回数・練習時間・能力評価ではありません。連続記録の罰則や順位付けはありません。"}</p>
        <p><strong>{en?"A four-week learning cycle":"4週間で一つの変化を試す"}</strong><br/>{en?"Week 1: observe → Week 2: try → Week 3: review → Week 4: choose the next step. Move at your own pace.":"1週目：観察 → 2週目：実践 → 3週目：振り返り → 4週目：次の課題。順番やペースは自由です。"}</p>
        <p style={{fontSize:14}}>{en?"Need help with your access, renewal, or cancellation?":"使い方・会費・更新・解約の相談はいつでもできます。"} <Link href={en?"/contact":"/ja/contact"}>{en?"Contact RBA":"RBAへのお問い合わせ"}</Link>{!en&&"。相談は解約の条件ではありません。契約時の案内に従って手続きできます。"}</p>
      </div>
    </section>
  );
}
