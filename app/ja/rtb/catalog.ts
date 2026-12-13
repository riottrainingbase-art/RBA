// RTB's existing Jotform intake routes, verified 2026-12-01.
// The five monthly prices below were approved as formal prices by the representative on 2026-12-10.
export const rtbForms = {
 intro:"https://form.jotform.com/262724288973067",
 move:"https://form.jotform.com/262707928656067",
 athlete:"https://form.jotform.com/262723440034044",
 assessment:"https://form.jotform.com/262742691691062",
 small:"https://form.jotform.com/262770474185060",
 member:"https://form.jotform.com/262742795538067",
 team:"https://form.jotform.com/262771319888069",
 corporate:"https://form.jotform.com/262771366417059",
} as const;
export const rtbMonthlyPlans = [
 {id:"base",name:"RTB BASE",amount:3300,features:["月次チェックイン","トレーニング相談","SELECT先行案内・会員特典"],priceEnv:"RTB_BASE_PRICE_ID",linkEnv:"RTB_BASE_PAYMENT_LINK_ID",readyEnv:"RTB_BASE_OPEN"},
 {id:"performance",name:"RTB PERFORMANCE",amount:8800,features:["BASEの内容","月1回のPerformance Check","プログラム更新"],priceEnv:"RTB_PERFORMANCE_PRICE_ID",linkEnv:"RTB_PERFORMANCE_PAYMENT_LINK_ID",readyEnv:"RTB_PERFORMANCE_OPEN"},
 {id:"athlete-2",name:"少人数S&C 月2回",amount:7700,features:["60分／回・月2回","競技練習との両立","成長段階に合わせた指導"],priceEnv:"RTB_ATHLETE_2_PRICE_ID",linkEnv:"RTB_ATHLETE_2_PAYMENT_LINK_ID",readyEnv:"RTB_ATHLETE_2_OPEN"},
 {id:"athlete-4",name:"少人数S&C 月4回",amount:13200,features:["60分／回・月4回","筋力・加速・減速・着地","個人の状態に合わせた負荷"],priceEnv:"RTB_ATHLETE_4_PRICE_ID",linkEnv:"RTB_ATHLETE_4_PAYMENT_LINK_ID",readyEnv:"RTB_ATHLETE_4_OPEN"},
 {id:"athlete-8",name:"少人数S&C 月8回",amount:24200,features:["60分／回・月8回","練習量・回復の確認","担当者と受入枠の確定が必要"],priceEnv:"RTB_ATHLETE_8_PRICE_ID",linkEnv:"RTB_ATHLETE_8_PAYMENT_LINK_ID",readyEnv:"RTB_ATHLETE_8_OPEN"},
] as const;
export type RtbPlan = (typeof rtbMonthlyPlans)[number];
export const rtbFormatYen=(amount:number)=>new Intl.NumberFormat("ja-JP",{style:"currency",currency:"JPY"}).format(amount);
