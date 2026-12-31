import {ChinaCalendar} from "./china-calendar";
import { ChineseAnnualDevelopmentOutlook, SimplifiedChineseAnnualDevelopmentOutlook } from "./annual-development-outlook";
import { AichiClinicNotice } from "./aichi-clinic-notice";
import { RizehopeTeamEnquiry } from "./rizehope-team-enquiry";
import { ui } from "./ui-copy";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Locale, SiteFrame, localePath } from "@/components/site-frame";
import { isProgrammeActive, programmes } from "@/components/programme-data";

// Japan-resident programmes (domestic clinics/camps and the Sendai U15 school,
// whose card carried the superseded domestic fee) are not shown on non-Japanese
// locales; their fees and entry live on the Japanese pages only.
const japanResidentProgrammeIds=new Set(["sendai-u15","miyako","kagoshima-nov29","okinawa-nov14","yaima","kawasaki","saga-fukuoka","backbone-chiba","yamagata","shizugawa","kobe"]);
import { tr } from "@/components/network-data";
import { isTaipeiClinicUpcoming, taipeiClinicCopy, taipeiClinicPath, taipeiClinicSessions } from "./taipei-clinic-data";


const copy={
  en:{kicker:"PROGRAMME CALENDAR",title:["Find the next","RBA programme."],intro:"Upcoming clinics, camps and development projects. Select an event to open its official information or application page.",list:"Upcoming programmes",desc:"Final details, availability, fees and eligibility are always confirmed on the linked official information or registration page.",target:"For",payment:"Payment",apply:"Official application",pay:"Payment after applying",notice:"Receive programme updates",noticeCopy:"Add RBA on LINE to receive new programme announcements and application information.",line:"Open RBA on LINE",back:"Return to RBA"},
  ja:{kicker:"クリニック・イベント日程",title:["クリニック・キャンプの","開催日程"],intro:"クリニック、キャンプ、育成プログラムの開催予定をまとめています。各イベントの公式案内で、日程、対象年代、参加費、申込方法をご確認ください。",list:"開催予定",desc:"募集状況、参加費に含まれる内容、キャンセル条件は、リンク先の公式案内でご確認ください。",target:"対象",payment:"決済方法",apply:"公式申込ページへ",pay:"申込後の決済へ",notice:"新しい開催情報を受け取る",noticeCopy:"RBA公式LINEでは、新しいクリニックの開催情報や募集開始のお知らせを受け取れます。",line:"公式LINEを開く",back:"RBAトップへ"},
  "zh-tw":{kicker:"活動日程",title:["找到下一場","RBA活動。"],intro:"以下為近期訓練營與青少年培育活動。選擇活動即可前往官方資訊或報名頁面。",list:"近期活動",desc:"活動內容、剩餘名額、費用與參加資格，請以連結中的官方公告為準。",target:"對象",payment:"付款",apply:"官方報名頁",pay:"報名後付款",notice:"接收活動通知",noticeCopy:"加入RBA官方LINE，取得新活動與開放報名資訊。",line:"前往RBA官方LINE",back:"返回RBA首頁"},
  "zh-cn":{kicker:"活动日程",title:["找到下一场","RBA活动。"],intro:"以下为近期训练营与青少年培育活动。选择活动即可前往官方信息或报名页面。",list:"近期活动",desc:"活动内容、剩余名额、费用与参加资格，请以链接中的官方公告为准。",target:"对象",payment:"付款",apply:"官方报名页",pay:"报名后付款",notice:"接收活动通知",noticeCopy:"加入RBA官方LINE，取得新活动与开放报名信息。",line:"前往RBA官方LINE",back:"返回RBA首页"},
  ko:{kicker:"프로그램 일정",title:["다음 RBA 프로그램을","확인하세요."],intro:"RBA의 클리닉, 캠프 및 유소년 육성 프로그램 일정입니다. 프로그램을 선택하면 공식 정보 또는 신청 페이지로 이동합니다.",list:"예정 프로그램",desc:"최종 내용, 잔여 인원, 참가비 및 조건은 연결된 공식 안내를 확인해 주세요.",target:"대상",payment:"결제",apply:"공식 신청 페이지",pay:"신청 후 결제",notice:"프로그램 소식 받기",noticeCopy:"RBA 공식 LINE에서 새로운 프로그램 및 신청 소식을 확인할 수 있습니다.",line:"RBA 공식 LINE 열기",back:"RBA 홈으로"}
} as const;


export function LocalizedSchedule({locale}:{locale:Locale}){
  const c=copy[locale];
  const clinic=taipeiClinicCopy[locale];
  return <div lang={locale==="zh-tw"?"zh-Hant-TW":locale}><SiteFrame locale={locale} languagePage="schedule">
    <section className="inner-hero section-pad"><a className="back-link" href={localePath(locale)}>← RBA</a><p className="section-index">{c.kicker}</p><h1>{c.title[0]}<br/>{c.title[1]}</h1><p>{c.intro}</p></section>
    {locale==="zh-tw"&&<div className="mx-auto max-w-6xl px-5"><ChineseAnnualDevelopmentOutlook/></div>}
    {locale==="zh-cn"&&<div className="mx-auto max-w-6xl px-5"><ChinaCalendar/><SimplifiedChineseAnnualDevelopmentOutlook/></div>}
    {locale==="ja"?<section className="homecourt-bridge section-pad"><div><p className="section-index inverse">RBA ID / ONE ID</p><h2>参加前の準備から、参加後の振り返りまで。</h2><p>RBA IDを作ると、気になる活動の保存、参加履歴、Basketball Passport、次のおすすめをMY HOME COURTでまとめて確認できます。以前RBAに参加した方も、同じRBA IDから利用できます。</p></div><a className="button button-light" href="/ja/my-homecourt/login?next=%2Fja%2Fopportunities">無料でRBA IDをつくる →</a></section>:null}
    {locale==="ja"?<section className="registration-flow section-pad">
      <div><p className="section-index inverse">BEFORE YOU JOIN</p><h2>参加する前に、ひとつ準備しておく。</h2><p>当日を迎える前に、「どんなプレーを試したいか」「何を持ち帰りたいか」を一つ決めておくと、学びがより明確になります。</p></div>
      <div className="registration-flow-steps">
        <article><span>01</span><strong>CHOOSE</strong><p>参加してみたい活動を選ぶ。</p></article>
        <article><span>02</span><strong>IMAGINE</strong><p>当日やってみたいプレーを一つ決める。</p></article>
        <article><span>03</span><strong>CHALLENGE</strong><p>うまくいくかより、まず試してみる。</p></article>
        <article><span>04</span><strong>KEEP</strong><p>参加後はMY HOME COURTに経験を記録する。</p></article>
      </div>
    </section>:null}
    {(locale === "en" || locale === "ja") && <RizehopeTeamEnquiry japanese={locale === "ja"} />}
    {locale==="ja"&&<div className="section-pad"><AichiClinicNotice/></div>}
    {locale!=="zh-cn"&&<section className="event-list section-pad"><div className="section-head"><div><p className="section-index"><CalendarDays size={15}/> {c.list}</p><h2>{c.list}</h2></div><p>{c.desc}</p></div>{(locale==="ja"||locale==="en") && <article>
      <time dateTime="2027-03-27"><strong>2027.03.27–28</strong><span>{locale==="ja"?"土・日／2日間":"Sat–Sun / 2 days"}</span></time>
      <div>
        <p className="note-tag">RBA × HBC Wolves / {locale==="ja"?"千葉県神崎町":"Kanzaki, Chiba, Japan"}</p>
        <h3>{locale==="ja"?"千葉育成キャンプ2027｜試合で使える判断を学ぶ":"CHIBA DEVELOPMENT CAMP 2027 | Read. Decide. Play."}</h3>
        <p><strong>{c.target}：</strong>{locale==="ja"?"U12・U15、男女／HBC以外の選手も個人参加歓迎":"U12 / U15 boys and girls; individual and international entries welcome"}</p>
        <p className="event-price">{locale==="ja"?"2日間24,200円／1日14,300円（税込、指導参加費のみ）":"Both days USD $219 / one day USD $129 (camp coaching only)"}</p>
        <p className="event-payment"><strong>{c.payment}：</strong>{locale==="ja"?"保護者申込 → Stripe事前決済 → 照合後に会場詳細を個別案内":"Guardian application → secure Stripe USD checkout → private venue confirmation"}</p>
        <p>{locale==="ja"?"2日間の予定時間割・休息・年齢別の学びを掲載。集合時間は施設利用条件の確認後に確定します。":"Full provisional two-day schedule, recovery breaks and age-specific learning plan. Final arrival time is confirmed privately."}</p>
      </div>
      <div className="event-actions"><a href={locale==="ja"?"/ja/events/chiba-development-camp-2027":"/events/chiba-development-camp-2027"}>{locale==="ja"?"詳細時間割・申込・決済":"Full schedule / Register / Pay"}<ArrowUpRight size={17}/></a></div>
    </article>}{isTaipeiClinicUpcoming() && <article>
      <time dateTime={taipeiClinicSessions[0].date}><strong>{clinic.dates}</strong><span>{clinic.zone}</span></time>
      <div><p className="note-tag">{clinic.place} · RBA × SPARTANS Academy</p><h3>{clinic.title}</h3><p>{clinic.pending}</p></div>
      <div className="event-actions"><a href={taipeiClinicPath(locale)}>{clinic.details}<ArrowUpRight size={17}/></a></div>
    </article>}{locale==="ja" && <article>
      <time dateTime="2027-04-11"><strong>2027.04.11 SUN</strong><span>秋田県にかほ市</span></time>
      <div>
        <p className="note-tag">開催予定／会場・参加条件調整中</p>
        <h3>にかほ育成クリニック｜小学生のみ対象</h3>
        <p><strong>対象：</strong>小学生（男女）／平沢男子・象潟男子・にかほ女子の合同開催を調整中</p>
        <p className="event-price">13:30〜16:30予定／参加費・申込方法は協会の正式案内をご確認ください</p>
        <p className="event-payment"><strong>お問い合わせ：</strong>にかほバスケットボール協会（RBAからの受付・決済なし）</p>
      </div>
      <div className="event-actions"><a href="/ja/events/nikaho-clinic-2027">開催概要・協会への問い合わせ案内を見る <ArrowUpRight size={17}/></a></div>
    </article>}{programmes.filter(event=>isProgrammeActive(event)&&(locale==="ja"||!japanResidentProgrammeIds.has(event.id))).map((event)=><article key={event.id}><time dateTime={event.startDate}><strong>{tr(event.datePrimary,locale)}</strong><span>{tr(event.dateSecondary,locale)}</span></time><div><p className="note-tag">{tr(event.place,locale)}</p><h3>{tr(event.title,locale)}</h3><p><strong>{c.target}：</strong>{tr(event.audience,locale)}</p><p className="event-price">{tr(event.price,locale)}</p><p className="event-payment"><strong>{c.payment}：</strong>{tr(event.payment,locale)}</p></div><div className="event-actions"><a href={locale!=="ja"&&event.id==="torsten"?"/events/torsten-loibl-online-clinic#register":event.id==="sendai-u15"?"/ja/u15-skill-up":locale==="ko"&&event.id==="okinawa-december-camp"?"/ko/events/okinawa-international-camp-2026":event.applicationUrl} target="_blank" rel="noreferrer">{locale==="ja"?"申込方法を確認する":c.apply}<ArrowUpRight size={17}/></a><a href={event.id==="okinawa-december-camp"?(locale==="ja"?"/ja/events/okinawa-international-camp-2026/apply":locale==="ko"?"/ko/events/okinawa-international-camp-2026#details":"/ja/events/okinawa-international-camp-2026#entry"):event.interestOnly?event.applicationUrl:event.id==="kagoshima-nov29"?`${event.applicationUrl}#entry`:`${localePath(locale,"payments")}#${event.id}`}>{event.id==="okinawa-december-camp"?({ja:"参加前の確認・申し込み",en:"Details & registration","zh-tw":"詳情與報名", "zh-cn":"详情与报名",ko:"안내 및 신청"})[locale]:event.id==="kagoshima-nov29"?({ja:"メール・DMで申し込む",en:"Apply by email / DM","zh-tw":"電郵／私訊報名", "zh-cn":"电子邮件／私信报名",ko:"이메일·DM 신청"})[locale]:event.interestOnly?({ja:"無料参加希望・詳細",en:"Free interest registration","zh-tw":"免費意向登記", "zh-cn":"免费意向登记",ko:"무료 참가 의향 등록"})[locale]:event.id==="sendai-u15"?({ja:"申込・支払方法を確認",en:"Enquiry & payment guidance","zh-tw":"確認諮詢及付款方式", "zh-cn":"确认咨询及付款方式",ko:"상담 및 결제 안내"})[locale]:c.pay}<ArrowUpRight size={17}/></a></div></article>)}</section>}
    <section className="calendar-notice section-pad"><div><h2>{c.notice}</h2><p>{locale==="zh-cn"?"使用微信联系RBA，了解新活动与中文报名协助。":c.noticeCopy}</p></div><a className="button button-light" href={locale==="zh-cn"?"/zh-cn/contact#wechat":"https://lin.ee/5l1YG8N"} target={locale==="zh-cn"?undefined:"_blank"} rel="noreferrer">{locale==="zh-cn"?"微信咨询":c.line}<ArrowUpRight size={17}/></a></section>
    <section className="next-page section-pad"><p>{ui(locale,"continue")}</p><a href={localePath(locale)}>{c.back}<span>→</span></a></section>
  </SiteFrame></div>;
}
