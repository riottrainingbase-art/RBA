import Link from "next/link";
import type { Locale } from "./site-frame";
import { kindHref, kindLabels } from "./programme-categories";
import styles from "./programme-brand-chooser.module.css";
const copy={
 ja:{heading:"自分に合った育成の機会を選ぶ。",intro:"日帰り指導と集中キャンプは別のプログラム。目的・日程・参加条件を比べてお選びください。",cards:[["日常のプレーを変える。","テーマ別の技術・判断・ゲーム理解。短時間、半日、1日など。","クリニックを探す"],["新しい環境で、成長する。","複数日で学び、試し、振り返る。通い型・宿泊型は開催ごとに異なります。","キャンプを探す"],["勝負の中で、育つ。","3×3を軸に、見る・選ぶ・挑戦する。個人参加と出場機会を大切に。","BACKBONEを知る"],["世界へ挑戦する。","大会や遠征、交流のために企画ごとにチームを編成。","UNITEDを知る"]],note:"各イベントの開催状態・価格・対象・申込条件は詳細ページを確認してください。支払済みの場合は再決済不要です。"},
 en:{heading:"Choose your basketball experience.",intro:"A focused clinic and a multi-day development camp serve different goals. Compare the format and requirements before joining.",cards:[["Change your everyday game.","Focused skill, decision-making and game understanding. Short sessions, half-days or full days.","Find a clinic"],["Grow in a new environment.","Multi-day practice, games and reflection. Day and residential formats vary by event.","Find a camp"],["The game is the classroom.","3×3 development through reading, choosing and trying. Individual entry and playing opportunities matter.","Explore BACKBONE"],["Challenge yourself abroad.","Time-limited teams for specific competitions, trips or exchanges.","Explore UNITED"]],note:"Check each event's official details, availability, fees and conditions. If already paid, do not pay again."},
 "zh-tw":{heading:"選擇適合你的籃球培育活動。",intro:"單日主題訓練與多日培育營的目的不同。請依照時間、目標與參加條件選擇。",cards:[["改變日常球場表現。","主題式技術、判斷與比賽理解；短時段、半日或全日。","尋找籃球訓練"],["在新環境中成長。","多日訓練、實戰與反思；日間或住宿方案依各活動而定。","尋找培育營"],["球場就是教室。","以3×3練習觀察、選擇與挑戰，重視個人報名及上場機會。","認識 BACKBONE"],["向世界挑戰。","為特定賽事、遠征及交流組成期間限定球隊。","認識 UNITED"]],note:"各活動的招募狀態、費用及條件以官方詳情為準。已付款請勿重複付款。"},
 ko:{heading:"나에게 맞는 농구 성장 기회를 선택하세요.",intro:"주제별 클리닉과 여러 날의 육성 캠프는 서로 다른 프로그램입니다. 목표와 일정, 참가 조건을 비교하세요.",cards:[["일상의 플레이를 바꾸다.","기술·판단·경기 이해를 주제별로 학습하는 짧은 세션, 반일 또는 하루 과정.","클리닉 찾기"],["새로운 환경에서 성장하다.","여러 날 동안 훈련·실전·회고를 경험합니다. 통학형·숙박형은 행사별로 다릅니다.","캠프 찾기"],["경기가 곧 교실입니다.","3×3를 중심으로 관찰·선택·도전하며 개인 참가와 출전 기회를 중시합니다.","BACKBONE 알아보기"],["세계에 도전하다.","특정 대회, 원정 및 교류를 위한 기간 한정 팀을 구성합니다.","UNITED 알아보기"]],note:"행사별 공식 상세 안내에서 모집 상태, 비용 및 참가 조건을 확인하세요. 이미 결제했다면 다시 결제하지 마세요."}
} as const;
export function ProgrammeBrandChooser({locale,compact=false}:{locale:Locale;compact?:boolean}){
 const c=copy[locale],prefix=locale==="en"?"":"/"+locale;
 const items=[{id:"clinic",name:"RBA CLINIC",url:kindHref(locale,"clinic")},{id:"camp",name:"RBA DEVELOPMENT CAMP",url:kindHref(locale,"camp")},{id:"backbone",name:"BACKBONE 3×3",url:"/backbone"},{id:"united",name:"RBA UNITED",url:prefix+"/united"}] as const;
 return <section className={styles.section} data-programme-brands aria-label={c.heading}>
 <div className={styles.head}><p className={styles.kicker}>RBA / CHOOSE YOUR GAME</p><h2>{c.heading}</h2><p>{c.intro}</p></div>
 <div className={styles.grid}>{items.slice(0,compact?2:4).map((item,i)=><article className={styles.card} data-brand={item.id} key={item.id}><span className={styles.index}>0{i+1} / {kindLabels[locale][item.id]}</span><span className={styles.wordmark}>{item.name}<span>.</span></span><h3>{c.cards[i][0]}</h3><p>{c.cards[i][1]}</p><Link className={styles.cta} href={item.url}>{c.cards[i][2]} <span aria-hidden="true">↗</span></Link></article>)}</div>
 <p className={styles.note}>{c.note}</p></section>;
}
