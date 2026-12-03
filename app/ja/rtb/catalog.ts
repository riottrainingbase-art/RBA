// RTB's existing Jotform intake routes, verified 2026-12-01.
// New monthly prices remain proposed until independently approved for sale.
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
] as const;
export type RtbPlan = (typeof rtbMonthlyPlans)[number];
export const rtbFormatYen=(amount:number)=>new Intl.NumberFormat("ja-JP",{style:"currency",currency:"JPY"}).format(amount);
