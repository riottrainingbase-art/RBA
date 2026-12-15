/** Read-only operational coverage. Table rows are not customer counts, revenue or readiness. */
export type Business = "RBA" | "RTB";
export const protocolSources = [
 ["RBA","service_offers","サービス台帳"],["RBA","events","共通イベント"],
 ["RBA","program_applications","共通受付"],["RBA","payment_routes","決済経路"],
 ["RBA","transaction_ledger","取引台帳"],["RBA","stripe_webhook_events","Webhook受信台帳"],
 ["RBA","unmatched_stripe_payments","未照合決済候補台帳"],
 ["RBA","profiles","HOME COURTプロフィール"],["RBA","homecourt_goals","育成目標"],
 ["RBA","dhub_memberships","D-HUB会員レコード"],["RBA","dhub_lessons","D-HUB教材"],
 ["RBA","dhub_paid_articles","D-HUB有料記事"],["RBA","public_journal_posts","公開記事台帳"],
 ["RBA","rizehope_2027_team_entries","RIZEHOPEチーム受付"],["RBA","saga_winter_applications","佐賀専用受付"],
 ["RBA","backbone_chiba_2027_registrations","BACKBONE専用受付"],["RBA","aichi_clinic_applications","愛知専用受付"],
 ["RBA","okinawa_camp_bookings","沖縄宿泊受付"],["RBA","kobe_u14_partner_pipeline","国際交流交渉台帳"],
 ["RBA","global_exchange_programs","国際交流企画"],["RBA","global_partners","国際連携先台帳"],
 ["RBA","team_development_cycles","チーム育成サイクル"],["RBA","rba_advertisers","広告協賛台帳"],
 ["RBA","rba_essentials_orders","物販台帳"],["RBA","event_financials","収支台帳"],
 ["RBA","operating_costs","経費明細"],["RBA","go_live_checks","公開確認台帳"],
 ["RBA","automation_dispatch_log","内部通知台帳"],["RBA","governance_documents","統治文書"],
 ["RBA","digital_materials","デジタル教材台帳"],
 ["RTB","rtb_intro_slots","体験枠"],["RTB","rtb_billing_events","決済イベント"],
 ["RTB","rtb_subscriptions","継続契約"],["RTB","rtb_member_bindings","会員対応"],
 ["RTB","rtb_private_invoices","個別請求"]
] as const;
type SourceSpec = typeof protocolSources[number];
export type ProtocolSourceKey = SourceSpec[1];
export type CountResult = { business: Business; table: ProtocolSourceKey; count: number | null };
export type CountReader = (table: ProtocolSourceKey) => Promise<number | null>;
const byBusiness = (business: Business, table: ProtocolSourceKey) => protocolSources.some(s => s[0] === business && s[1] === table);
export function safeCount(v: unknown): number | null {
 return typeof v === "number" && Number.isSafeInteger(v) && v >= 0 ? v : null;
}
/** Reads each source independently. No fallback to another brand/client; failures stay unknown. */
export async function readProtocolCounts(readers: Partial<Record<Business, CountReader>>): Promise<CountResult[]> {
 // Give both businesses independent bounded worker pools. A slow RBA read must not
 // delay the first RTB read until the shared deadline is exhausted.
 const readBusiness=async (business:Business,limit:number)=>{
  const sources=protocolSources.filter(s=>s[0]===business);
  const out:CountResult[]=[];
  for(let start=0;start<sources.length;start+=limit){
   out.push(...await Promise.all(sources.slice(start,start+limit).map(async ([,table])=>{
    const reader=readers[business];
    let count:number|null=null;
    try {if(reader)count=safeCount(await reader(table));}catch{/* unknown */}
    return {business,table,count};
   })));
  }
  return out;
 };
 const [rba,rtb]=await Promise.all([readBusiness("RBA",3),readBusiness("RTB",2)]);
 return [...rba,...rtb];
}
type Area = { id: string; business: Business | "独立事業" | "共通"; title: string; priority: "P0"|"P1"; keys: readonly ProtocolSourceKey[]; check: string; next: string };
export const protocolAreas: readonly Area[] = [
 {id:"web",business:"RBA",title:"公式サイト・全言語",priority:"P0",keys:["service_offers","go_live_checks"],check:"全公開言語の受付・価格・規約・CTA・モバイル・旧URLの同一候補検証",next:"最新本番と候補の差分、各言語の自然な文言、同一artifactの回帰試験"},
 {id:"payment",business:"RBA",title:"申込・決済・返金",priority:"P0",keys:["program_applications","payment_routes","transaction_ledger","stripe_webhook_events","unmatched_stripe_payments"],check:"申込ID、既払・返金・異議・上限、署名Webhookと二重処理防止",next:"原本照合と例外解消。未照合を未払い扱いせず、新規課金と既払提供を分離"},
 {id:"domestic",business:"RBA",title:"国内クリニック・キャンプ・大会",priority:"P0",keys:["events","saga_winter_applications","backbone_chiba_2027_registrations","aichi_clinic_applications","okinawa_camp_bookings","rizehope_2027_team_entries"],check:"会場・対象・定員・価格・期限・受付方式・既存契約の企画別照合",next:"既存イベント固有の正式受付・個別決済・参加確定を守る"},
 {id:"homecourt",business:"RBA",title:"MY HOME COURT",priority:"P0",keys:["profiles","homecourt_goals"],check:"本人・保護者・指導者・チーム間の権限、既存契約、育成記録の非公開境界",next:"異なる役割で認証・加入・閲覧・更新・退会、復旧を隔離試験"},
 {id:"dhub",business:"RBA",title:"D-HUB・指導者育成",priority:"P0",keys:["dhub_memberships","dhub_lessons","dhub_paid_articles"],check:"契約済み会員の教材提供、権利・更新・取消・会員外閲覧の防止",next:"有効・失効・既購入・未購入者の権限と教材表示を確認"},
 {id:"journal",business:"RBA",title:"JOURNAL・COACH JOURNAL",priority:"P1",keys:["public_journal_posts","dhub_paid_articles"],check:"公開同意、翻訳品質、公開と会員限定記事の境界、重複記事",next:"編集・公開・アーカイブ・検索・権利の試験"},
 {id:"recordings",business:"RBA",title:"録画・デジタル教材",priority:"P0",keys:["digital_materials"],check:"購入原本、許諾、視聴期限、個別提供、ダウンロード制限",next:"購入者別に既購入・未納品の照合、重複送信防止"},
 {id:"international",business:"RBA",title:"UNITED・海外遠征・来日交流",priority:"P0",keys:["global_exchange_programs","global_partners","kobe_u14_partner_pipeline"],check:"海外派遣と来日受入を分離。書面契約、申込、前金・残金、施設、保険、同意",next:"企画ごとに正式合意と手配・選考・安全を検証。希望を参加確定にしない"},
 {id:"gpd",business:"RBA",title:"GLOBAL PLAYER DEVELOPMENT",priority:"P0",keys:["global_exchange_programs","homecourt_goals"],check:"提供範囲、契約、承認済み前金・残金、既契約、原価・税・取消",next:"個別承認された条件と隔離決済試験。新規料金を自動適用しない"},
 {id:"team",business:"RBA",title:"TEAM / VISIT TRAINING・学校・地域",priority:"P1",keys:["team_development_cycles","service_offers"],check:"提供回数、担当、人員、会場、保険、安全、振り返り、契約主体",next:"既存相談窓口から原価と提供能力を確認し、重複しない見積へ"},
 {id:"partners",business:"RBA",title:"営業・協賛・パートナー",priority:"P1",keys:["rba_advertisers","global_partners"],check:"承認済みロゴ・権益、相手別の最新返信、既送、配信停止、契約",next:"正規窓口・相手別提案・書面合意。未承認送信・独占表示なし"},
 {id:"store",business:"RBA",title:"RBA STORE・物販",priority:"P1",keys:["rba_essentials_orders"],check:"価格・在庫・送料・決済・提供状況・返品、権利・住所の保護",next:"原本を照合し、受注・入金・出荷・返品を区別"},
 {id:"rtb",business:"RTB",title:"RTB・体験・PT・会員・請求",priority:"P0",keys:["rtb_intro_slots","rtb_billing_events","rtb_subscriptions","rtb_member_bindings","rtb_private_invoices"],check:"独立DB・認証・Stripe事業区分・既存予約・契約・領収・返金",next:"RTB専用受付と外部予約・決済原本を照合。新規ドメイン・RBAとの顧客統合なし"},
 {id:"independent",business:"独立事業",title:"JPNentry・独立事業の営業・見積・受注",priority:"P0",keys:[],check:"事業別の原本・契約主体・見積・原価・仕入・輸送・通貨・入金",next:"独立した連携先を確認するまでRBA/RTBのデータ・資金を転用しない"},
 {id:"finance",business:"RBA",title:"収支・利益・キャッシュフロー",priority:"P0",keys:["event_financials","operating_costs","transaction_ledger"],check:"税込/税抜、通貨、契約・前受・受領・振込・着金・原価・利益",next:"会計/銀行/証憑は別原本。目標と実績を分け、未取得の費用はゼロにしない"},
 {id:"automation",business:"共通",title:"Gmail・自動化・予定",priority:"P0",keys:["automation_dispatch_log"],check:"事業別送信元、公式ロゴ、承認票、最新返信・重複、予定衝突、配信停止",next:"既存ジョブと重複を照合。外部送信は個別承認。根拠不明の期限・金額・約束は HOLD_UNAPPROVED_COMMITMENT"},
 {id:"governance",business:"共通",title:"マスタープロトコル・公開・安全",priority:"P0",keys:["governance_documents","go_live_checks"],check:"対象版、必須E2E、権限・個人情報、安全、復旧、個別公開承認",next:"同一候補で検証。代表未承認の日程・期限・費用・契約を確約しない。公開・取引条件・権限の変更は自動許可しない"}
];
/** Status describes only coverage of listed table counts. It never authorizes any action. */
export function buildProtocolOverview(results: readonly CountResult[]) {
 return protocolAreas.map(area => {
  const items = area.keys.map(table => {
   const spec = protocolSources.find(s => s[1] === table)!;
   const matching = results.filter(r => r.table === table);
   const count = matching.length === 1 && byBusiness(matching[0].business,table) ? safeCount(matching[0].count) : null;
   return { label: spec[2], business: spec[0], count };
  });
  const available = items.filter(i => i.count !== null).length;
  const coverage = items.length === 0 ? "独立原本未接続" : available === 0 ? "未確認" : available < items.length ? "一部取得" : "指定台帳取得";
  return {...area,items,available,coverage,release:"個別検証・承認待ち" as const};
 });
}

/** Count unique specified sources, never overlapping area totals or customer records. */
export function summarizeProtocolSources(results:readonly CountResult[]){
 return (["RBA","RTB"] as const).map(business=>{
  const sources=protocolSources.filter(s=>s[0]===business);
  const counts=sources.map(([,table])=>{
   const matching=results.filter(r=>r.table===table);
   return matching.length===1&&matching[0].business===business?safeCount(matching[0].count):null;
  });
  return {business,total:sources.length,available:counts.filter(v=>v!==null).length,unknown:counts.filter(v=>v===null).length,empty:counts.filter(v=>v===0).length};
 });
}
