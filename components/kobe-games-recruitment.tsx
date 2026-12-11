"use client";

import { useEffect, useState } from "react";

type Audience = "coach" | "player" | "family";
export function KobeGamesRecruitment({ audience, locale = "ja", source }: { audience: Audience; locale?: "ja" | "en"; source: "dhub_coach" | "dhub_player" | "my_homecourt" | "homecourt_plus" }) {
  // Hide expired recruitment even on a cached landing page; no payment or booking action.
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const check = () => setVisible(Date.now() < Date.parse("2027-01-06T00:00:00+09:00"));
    check();
    const id = window.setInterval(check, 60000);
    return () => window.clearInterval(id);
  }, []);
  if (!visible) return null;
  const en = locale === "en";
  const coach = audience === "coach";
  const query = "?utm_source=" + source + "&utm_medium=member_notice&utm_campaign=kobe_games_2027";
  const domestic = "https://form.jotform.com/263188088558069" + query;
  const helpers = "https://form.jotform.com/263188782905066" + query;
  return <aside aria-label={en ? "Kobe Games provisional recruitment" : "関西国際交流・参加意向募集"} style={{margin:"20px auto",maxWidth:1040,padding:20,border:"1px solid #a9bbc9",borderLeft:"5px solid #c85820",borderRadius:10,background:"#fff",color:"#172638",overflowWrap:"anywhere"}}>
    <p style={{fontSize:12,fontWeight:800,letterSpacing:".09em"}}>KOBE / KANSAI GAMES 2027 · {en ? "EXPRESSION OF INTEREST" : "参加意向受付"}</p>
    <h2 style={{fontSize:24,lineHeight:1.4,margin:"8px 0"}}>{coach ? (en ? "Help create a meaningful international exchange." : "指導者の力で、子どもたちに国際交流の機会を。") : (en ? "Your next court: an international exchange." : "今の所属のまま、世界と同じコートへ。")}</h2>
    <p>{en ? "6–8 January 2027, Kansai (proposed). Priority: Japanese boys U14 and Guam exchange on 6 January. The venue, opponents, dates, costs and eligibility are not final. Australia U11/U13 is separately under discussion, not part of this U14 intake." : "2027年1月6〜8日、関西で調整中。まず1月6日のグアム男子U14との交流を優先します。会場・日程・対戦・料金・年齢資格は未確定です。豪州U11/U13は別途調整しており、このU14受付の対象外です。"}</p>
    <p>{coach ? (en ? "We welcome club introductions, refereeing, table support, translation and supervision proposals. Please do not share minors' personal details at this stage." : "近隣U14チームとの橋渡し、審判・TO、通訳、運営協力のご意向をお寄せください。現段階では未成年の個人情報を共有しないでください。") : (en ? "Boys U14 team or individual interest; please discuss participation with a parent or guardian and your club. No transfer or membership purchase is required." : "男子U14のチーム・個人参加意向を受付。保護者・所属チームと相談のうえご登録ください。移籍・月額会員への加入は不要です。")}</p>
    <div style={{display:"flex",flexWrap:"wrap",gap:10,marginTop:14}}>
      <a className="button button-dark" style={{whiteSpace:"normal"}} href={coach ? helpers : domestic} target="_blank" rel="noopener noreferrer">{coach ? (en ? "Coach / helper interest" : "指導者・運営協力の意向登録") : (en ? "Free U14 interest form" : "男子U14・無料参加意向登録")} ↗</a>
      {coach && <a className="button button-light" style={{whiteSpace:"normal"}} href={domestic} target="_blank" rel="noopener noreferrer">{en ? "Register club interest" : "チームの参加意向を登録"} ↗</a>}
    </div>
    <p style={{fontSize:13,lineHeight:1.7,marginTop:12}}>{en ? "Free and non-binding. No reserved spot, payment, selection or confirmed playing time. If you already registered, do not resubmit; contact RBA to update details. Final participation needs guardian/team agreement and confirmed safety, terms and fees." : "無料・非拘束の意向登録です。参加枠・選考・出場時間を確約せず、決済は行いません。登録済みの方は再登録せず、変更時はRBAへご連絡ください。最終参加は保護者・所属団体の同意、安全管理・条件・料金確定後です。"}</p>
    <a style={{fontSize:13,textDecoration:"underline"}} href="mailto:riot.training.base@gmail.com">{en ? "Contact RBA to update existing interest" : "登録済みの方・変更についてのご連絡"}</a>
  </aside>;
}
