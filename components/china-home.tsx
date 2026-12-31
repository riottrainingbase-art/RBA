import Image from "next/image";
import Link from "next/link";
import {SiteFrame} from "./site-frame";
import {ChinaCalendar} from "./china-calendar";
import {ChinaWechatContact} from "./china-wechat-contact";
import {CorporateSupportStrip} from "./corporate-support-strip";
import {GrowthClickTracking} from "./growth-click-tracking";
const pathways=[
 ["球员与家长","U12、U15篮球训练、短期训练营与长期培养。","/zh-cn/families","了解球员培养"],
 ["仙台篮球学校","在日本仙台，按年龄和水平持续学习；可保留原所属球队。","/zh-cn/sendai-school","学校与体验"],
 ["GREAM U15","寻找适合中学生的俱乐部环境，了解地区和正式加入方式。","/zh-cn/gream","俱乐部"],
 ["RBA UNITED","跨地区、跨球队、跨国学习，不以转队为参加前提。","/zh-cn/united","国际赛事与远征"],
 ["D-HUB 教练教育","从原则、研究和实践出发，设计训练，观察球员决策，持续复盘。","/zh-cn/d-hub/coaches","教练课程与费用"],
 ["RTB 运动表现训练","独立于RBA的S&C训练服务；力量、加速、减速、跳跃及动作控制。","/zh-cn/rtb","身体能力发展"],
 ["赴日篮球交流","为中国及海外球队规划日本训练、交流比赛和教练交流。","/zh-cn/international","赴日项目及费用"],
 ["地区主办与企业合作","邀请RBA到当地举办训练营，或合作开展球员培养活动。","/zh-cn/partners","合作与赞助"],
] as const;
export function ChinaHome(){
 return <SiteFrame locale="zh-cn" compact><GrowthClickTracking/><div className="mx-auto max-w-6xl px-4 pb-7 sm:px-7 sm:pb-12">
 <header className="rba-brand-split-hero"><div className="rba-brand-hero-copy"><p className="rba-brand-hero-kicker">RIOT BASKETBALL ACADEMY · JAPAN × CHINA</p><h1>让成长拥有更多可能。</h1><p className="rba-brand-hero-lead">扎根日本仙台，连接日本与世界。RBA为青少年球员、家长、教练、球队与学校提供篮球培养、专项训练、教练教育和跨国交流。</p><p className="rba-brand-hero-lead font-bold">保留原所属球队，也能接触不同教练和比赛环境。</p><div className="rba-brand-hero-actions"><Link className="rba-brand-primary" href="/zh-cn/registration#pay-entry">活动报名与付款</Link><Link className="rba-brand-secondary" href="/zh-cn/international">海外球队赴日交流</Link><Link className="rba-brand-secondary" href="/zh-cn/contact#wechat">微信中文咨询</Link></div></div><div className="rba-brand-hero-photo"><Image src="/rba-court-hero.png" alt="RBA篮球训练场和篮球发展理念" fill sizes="(max-width: 1024px) 100vw, 38vw" className="object-cover" priority/></div></header>
 <section className="my-8 grid gap-4 sm:grid-cols-3"><Link href="/zh-cn/services" className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-xl font-black">服务与费用</h2><p className="mt-2 text-sm leading-6">了解训练、会员、教练教育与球队合作。各项目的正式费用以官方页面为准。</p><p className="mt-3 font-bold underline">比较服务 →</p></Link><Link href="/zh-cn/schedule" className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-xl font-black">2027 活动日程</h2><p className="mt-2 text-sm leading-6">查看日本国内、海外交流与筹备中的活动。明确区分开放报名和计划。</p><p className="mt-3 font-bold underline">查看日期 →</p></Link><Link href="/zh-cn/my-homecourt" className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="text-xl font-black">MY HOME COURT</h2><p className="mt-2 text-sm leading-6">使用RBA ID查看学习资源、参加记录和下一步成长机会。</p><p className="mt-3 font-bold underline">会员入口 →</p></Link></section>
 <ChinaCalendar limit={6}/>
 <section className="my-12" aria-labelledby="china-paths"><h2 id="china-paths" className="text-3xl font-black text-[#10233f]">根据您的目标，选择成长路径</h2><p className="mt-3 text-slate-700">从第一次篮球体验到长期培养、教练学习、国际交流与合作。</p><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{pathways.map(([title,body,href,action])=><article key={href} className="flex flex-col rounded-lg border border-slate-200 bg-white p-5"><h3 className="text-xl font-black text-[#10233f]">{title}</h3><p className="mt-2 flex-1 text-sm leading-6">{body}</p><Link className="mt-4 inline-flex min-h-11 items-center font-bold text-[#173e66] underline" href={href}>{action} →</Link></article>)}</div></section>
 <section className="my-12 rounded-xl bg-[#122942] p-6 text-white sm:p-9"><div className="grid gap-7 sm:grid-cols-[1.2fr_1fr]"><div><p className="text-sm font-bold text-[#ffd09c]">RBA JAPAN EXPERIENCE</p><h2 className="mt-2 text-3xl font-black">带着您的球队，来日本学习</h2><p className="mt-4 leading-7">为中国的青少年篮球俱乐部、学校及教练团队设计与当地球队训练、友谊赛、战术学习及教练交流的方案。根据年龄、人数、目标、日期和场地条件确认可行性，再提供书面费用与包含内容。行程未经确认，不承诺具体对手、场地或参赛资格。</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/zh-cn/international/japan-experience" className="rounded-md bg-[#ff6800] px-5 py-3 font-black text-black">了解赴日方案</Link><Link href="/zh-cn/contact#wechat" className="rounded-md border border-white px-5 py-3 font-bold text-white">微信咨询球队方案</Link></div></div><ul className="space-y-3 text-sm leading-7"><li className="rounded-md border border-white/30 p-4"><strong>训练</strong> · 技术、比赛理解、判断与协作</li><li className="rounded-md border border-white/30 p-4"><strong>交流</strong> · 与日本球队共同训练或友谊赛</li><li className="rounded-md border border-white/30 p-4"><strong>安全</strong> · 成人负责人、保险、场地与出行书面确认</li><li className="rounded-md border border-white/30 p-4"><strong>透明</strong> · 清楚区分训练费用、交通住宿及正式报价</li></ul></div></section>
 <section className="my-12"><h2 className="text-3xl font-black text-[#10233f]">不只看胜负，更关注球员学到了什么</h2><div className="mt-5 grid gap-4 sm:grid-cols-3">{[["U12｜小学阶段","让孩子有机会观察、判断、尝试和再次尝试；逐步建立运球、传球、投篮和身体控制。","/zh-cn/u12"],["U15｜初中阶段","结合发育与训练经验设计技术、战术、体能和持续学习，而非过早固定角色。","/zh-cn/u15"],["RBA JOURNAL","面向家长与教练的免费培养文章，讨论比赛机会、训练设计和长期成长。","/zh-cn/journal"]].map(([title,body,href])=><article key={href} className="rounded-lg border border-slate-200 p-5"><h3 className="text-lg font-black">{title}</h3><p className="mt-3 text-sm leading-7">{body}</p><Link href={href} className="mt-4 inline-block font-bold underline">阅读详情 →</Link></article>)}</div></section>
 <ChinaWechatContact/>
 <section className="my-10"><h2 className="text-2xl font-black">关于RBA</h2><p className="mt-3 leading-7">RBA由西尾优人（Masato Nishio）创立，以青少年长期发展、教练学习、尊重和真实比赛体验为中心。了解组织理念、实施案例、安全政策与合作渠道。</p><div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-bold underline"><Link href="/zh-cn/about">代表与培养理念</Link><Link href="/zh-cn/results">活动记录</Link><Link href="/zh-cn/approach">训练方法</Link><Link href="/zh-cn/policies">参加规范、安全与退款</Link><Link href="/zh-cn/clinic-request">邀请主办训练营</Link><Link href="/zh-cn/contact">联系方式</Link></div></section>
 <CorporateSupportStrip locale="zh-cn" directoryOnly/>
 </div></SiteFrame>
}
