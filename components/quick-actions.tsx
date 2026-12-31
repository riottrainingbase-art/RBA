import { GrowthClickTracking } from "./growth-click-tracking";
import type { Locale } from "./site-frame";
import styles from "./quick-actions.module.css";
const copy={
 ja:["開催予定・申込","お問い合わせフォーム","公式LINE","すぐに利用できる公式窓口"],
 en:["Registration & payment","Enquiry form","WhatsApp","Official quick links"],
 "zh-tw":["報名與付款","聯絡表單","WhatsApp","官方快速入口"],
 "zh-cn":["报名与付款","中文咨询","微信咨询","官方快速入口"],
 ko:["신청·결제","문의 양식","WhatsApp","공식 바로가기"]
} as const;
export function quickActionItems(locale:Locale){
 const c=copy[locale],prefix=locale==="en"?"":"/"+locale;
 return {label:c[3],links:[{label:c[0],href:prefix+(locale==="zh-cn"?"/registration":"/payments")},{label:c[1],href:locale==="zh-cn"?"/zh-cn/contact":"https://form.jotform.com/262590542634055"},{label:c[2],href:locale==="ja"?"https://lin.ee/5l1YG8N":locale==="zh-cn"?"/zh-cn/contact#wechat":"https://wa.me/818032483703"}]};
}
export function QuickActions({locale}:{locale:Locale}){
 const data=quickActionItems(locale);
 return <nav className={styles.bar} aria-label={data.label}><GrowthClickTracking/>{data.links.map((item,i)=><a key={item.href} className={i===0?styles.primary:styles.secondary} href={item.href} data-growth-id={"quick-"+locale+"-"+["registration","enquiry","message"][i]}>{item.label}<span aria-hidden="true"> →</span></a>)}</nav>;
}
