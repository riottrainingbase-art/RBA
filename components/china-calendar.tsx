import Link from "next/link";
import {japaneseCalendar,type CalendarProgramme} from "./japanese-calendar-data";
import {chinaRegistrationCopy,chinaRegistrationHref} from "@/lib/china-registration";
// Dates, status and eligibility remain owned by the canonical Japanese calendar.
const names:Record<string,string>={"shinshun-sc-2027":"仙台新年S&C体能训练营","sendai-clinic-20270104":"仙台新年篮球训练营","kobe-newyear-20270105":"神户新年篮球训练营","iwate-miyako-20270123":"岩手·宫古篮球训练营","sendai-2days-2027":"仙台冬季两天训练营","kobe-guam-u14-2027":"神户·关岛男子U14国际交流","jan16-17-clinic-hold":"RBA篮球训练营（暂定）","shizugawa-2027":"东北志津川青少年篮球集训","backbone-chiba-2027":"BACKBONE CHIBA 2027 第一站","shinjo-2027":"新庄篮球训练营｜RBA × NEW DIRECTIONS","aichi-2027":"爱知·丰田一日篮球训练营","rizehope-2027":"RIZEHOPE JAPAN 2027","chiba-camp-2027":"千叶·神崎篮球培养营","nikaho-2027":"秋田·仁贺保篮球训练营","kanzaki-international-youth-cup-2027":"RBA × HBC 神崎国际青少年篮球杯2027（暂名）","fukuoka-global-youth-cup-2027":"福冈国际青少年篮球杯2027（暂名）","taipei-dec2026":"台北篮球训练营","saga-winter-2026":"佐贺年末训练营","saga-winter-day2-2026":"佐贺年末训练营 第二天","fukuoka-dec27-2026":"福冈篮球训练营","okinawa-unify-dec21":"冲绳·名护篮球训练营"};
const registry:Record<string,string>={"iwate-miyako-20270123":"miyako-jan23","shizugawa-2027":"shizugawa","backbone-chiba-2027":"backbone","aichi-2027":"aichi","rizehope-2027":"rizehope","chiba-camp-2027":"chiba","nikaho-2027":"nikaho","kanzaki-international-youth-cup-2027":"kanzaki-cup","fukuoka-global-youth-cup-2027":"fukuoka-u13","kobe-guam-u14-2027":"kobe"};
const info:Record<string,string>={"sendai-clinic-20270104":"仙台市太白区｜小学生、初中生｜10:00–12:00／12:30–14:30／15:00–17:00。可在中文详情查看当日适用的价格及付款。","shinjo-2027":"U12／U15（NEW DIRECTIONS所属球员），正式条件请查看活动页面。","jan16-17-clinic-hold":"地点、时间和对象尚在协调；尚未开放正式报名。"};
function cnStatus(e:CalendarProgramme){
 if(e.registrationClosed||/終了|中止/.test(e.status??""))return "请查看活动状态";
 if(e.id==="shinjo-2027")return "仅限合作球队";
 if(/無料/.test(e.status??""))return "免费意向登记／未正式报名";
 if(e.infoOnly||e.interestOnly||/調整|仮日程|未発表/.test(e.status??""))return "筹备中／非正式报名";
 if(/申込・決済受付中/.test(e.status??""))return "报名与付款开放";
 if(e.ongoing)return "持续活动／体验咨询";
 return "查看正式活动条件";
}
export function ChinaCalendar({limit}:{limit?:number}){
 const entries=japaneseCalendar();const rows=limit?entries.slice(0,limit):entries;
 return <section id="calendar-cn" className="my-8" aria-labelledby="calendar-cn-title">
 <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><h2 id="calendar-cn-title" className="text-2xl font-black text-[#10233f] sm:text-3xl">日本及国际活动日程</h2><p className="mt-2 text-sm leading-6 text-slate-600">与日本站使用相同日程来源。所有时间为日本时间；计划中的活动不代表已开放报名。国内项目与海外项目费用、参加资格可能不同。</p></div><Link href="/zh-cn/schedule#calendar-cn" className="font-bold underline">查看完整日程 →</Link></div>
 <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{rows.map(e=>{const id=registry[e.id]??e.id;const cn=chinaRegistrationCopy[id];const title=names[e.id]??cn?.[0]??e.title[4]??e.title[1];const isSpecial=Boolean(names[e.id]||cn);const detail=info[e.id]??cn?.[1]??(isSpecial?"请查看正式活动页面，确认费用及参加条件。":(e.audience[4]??e.audience[1]));const url=chinaRegistrationHref(id,e.japaneseInfoPath??e.applicationUrl);const local=url.startsWith("/zh-cn/");return <article key={e.id} className="flex flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
 <p className="text-xs font-bold text-slate-600">{e.ongoing?"持续活动":e.startDate+(e.endDate&&e.endDate!==e.startDate?" — "+e.endDate:"")} · {cnStatus(e)}</p><h3 className="mt-2 text-lg font-black text-[#10233f]">{title}</h3><p className="mt-2 flex-1 text-sm leading-6">{detail}</p><a href={url} className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md bg-[#142b47] px-3 py-2 text-center text-sm font-bold text-white">{local?"中文详情":"官方详情（日文或原主办方）"} →</a></article>})}</div>
 {limit&&<Link className="mt-4 inline-flex min-h-12 items-center rounded-md bg-[#ff6800] px-5 py-3 font-black text-black" href="/zh-cn/schedule">全部活动及年度计划 →</Link>}
 </section>
}
