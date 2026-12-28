import type {Metadata} from "next";
import {redirect} from "next/navigation";
import {SiteFrame,type Locale} from "@/components/site-frame";
import {createClient} from "@/lib/supabase/server";
import {programmeSsot} from "@/lib/programme-ssot";

export const dynamic="force-dynamic";
export const metadata:Metadata={title:"D-HUB membership | RBA",robots:{index:false,follow:false}};
const termsVersion="dhub-2026-12-05";
const fee=programmeSsot.dhub.fees!.monthly;
const plans={
 coach_lab:{offer:"dhub-coach-lab-monthly",name:"D-HUB COACH LAB",publicPath:"/ja/d-hub/coaches",memberPath:"/ja/d-hub/coaches/member",form:"https://form.jotform.com/262498803883068",rpc:"has_dhub_coach_access"},
 players:{offer:"dhub-players-monthly",name:"D-HUB PLAYERS",publicPath:"/ja/d-hub/players",memberPath:"/ja/d-hub/players/member",form:"https://form.jotform.com/262501513246044",rpc:"has_dhub_player_access"}
} as const;
const copy={
 ja:{title:"D-HUB 新規会員登録",lead:"月額3,300円で、毎週火曜の学習と教材が使えます。",fee:"円／月（税込・毎月自動更新）",terms:"月額料金と毎月自動更新に同意します。\n解約条件と利用規約に同意します。\n成果・資格・選考は保証されません。\nPLAYERSは保護者が申し込み、子どもの安全と個人情報を尊重します。\n【禁止事項】教材・映像の無断転載、必要な権利・同意のない選手映像の提出、誹謗中傷は禁止です。",confirm:"私は新規の有料会員として申し込みます。既存契約・支払済み・確認中・GREAM無料対象ではありません。",adult:"私は成人の申込者です。PLAYERSでは保護者として申込を行います。",choose:"対象選手",age:"カテゴリー",button:"申し込んで支払いへ進む",existing:"既存会員・決済状況を確認する",review:"現在は決済へ進めません。重複・受入条件・保護者連携の確認が必要です。追加決済せずRBAへご相談ください。",closed:"新しい申込方法は準備中です。いまは下のフォームからお申し込みください。",legacy:"現行の申込フォーム",login:"RBA IDでログイン",policy:"参加規約・安全方針"},
 en:{title:"Join D-HUB",lead:"Existing members or anyone unsure about payment should not pay again.",fee:" JPY/month, tax included, automatic monthly renewal",terms:"I agree to the monthly fee, automatic renewal, cancellation conditions and programme terms. Outcomes, qualifications and selection are not guaranteed. Unauthorised redistribution of materials, sharing player footage without necessary rights or consent, and harassment are prohibited. For PLAYERS a guardian applies and respects the child's safety and privacy.",confirm:"I am a new paying member, not already subscribed, paid, awaiting reconciliation or eligible for included GREAM access.",adult:"I am an adult applicant; for PLAYERS I am applying as the guardian.",choose:"Player",age:"Age group",button:"Record application and continue to Stripe",existing:"Existing member / payment check",review:"Checkout is unavailable until eligibility, duplicate-payment and guardian-link checks are complete. Contact RBA without paying again.",closed:"The new unified application is undergoing release checks. Please use the current official application.",legacy:"Current application (Japanese)",login:"Sign in with RBA ID",policy:"Participation and safeguarding policies"},
 "zh-tw":{title:"加入 D-HUB",lead:"既有會員或不確定付款狀態者請勿重複付款。",fee:"日圓／月（含稅、每月自動續訂）",terms:"我同意月費、自動續訂、取消條件及使用規則。不保證成果、資格或入選。禁止未授權轉載教材、未取得必要權利或同意的球員影片，以及騷擾或誹謗。PLAYERS由家長申請並尊重兒童安全與隱私。",confirm:"我是新加入的付費會員，沒有既有訂閱、已付款、待核對或GREAM免費資格。",adult:"我是成年申請人；PLAYERS由家長申請。",choose:"球員",age:"年齡組別",button:"記錄報名並前往Stripe付款",existing:"既有會員／付款核對",review:"目前無法付款，需先確認資格、重複付款及家長連結。請聯絡RBA，勿再次付款。",closed:"新的整合報名流程正在進行發布驗證，請使用目前的官方報名方式。",legacy:"現行報名表（日文）",login:"使用 RBA ID 登入",policy:"參加與安全政策"},
 "zh-cn":{title:"加入 D-HUB",lead:"既有会员或不确定付款状态者请勿重复付款。",fee:"日圆／月（含税、每月自动续订）",terms:"我同意月费、自动续订、取消条件及使用规则。不保证成果、资格或入选。禁止未授权转载教材、未取得必要权利或同意的球员影片，以及骚扰或诽谤。PLAYERS由家长申请并尊重儿童安全与隐私。",confirm:"我是新加入的付费会员，没有既有订阅、已付款、待核对或GREAM免费资格。",adult:"我是成年申请人；PLAYERS由家长申请。",choose:"球员",age:"年龄组别",button:"记录报名并前往Stripe付款",existing:"既有会员／付款核对",review:"目前无法付款，需先确认资格、重复付款及家长关联。请联系RBA，勿再次付款。",closed:"新的整合报名流程正在进行发布验证，请使用目前的官方报名方式。",legacy:"现行报名表（日文）",login:"使用 RBA ID 登录",policy:"参加与安全政策"},
 ko:{title:"D-HUB 신규 가입",lead:"기존 회원이거나 결제 여부가 확실하지 않다면 다시 결제하지 마세요.",fee:"엔/월(세금 포함, 매월 자동 갱신)",terms:"월 요금, 자동 갱신, 해지 조건과 이용 규칙에 동의합니다. 성과·자격·선발은 보장하지 않습니다. 자료의 무단 배포, 필요한 권리나 동의 없는 선수 영상 공유, 비방은 금지됩니다. PLAYERS는 보호자가 신청하며 아동의 안전과 개인정보를 존중합니다.",confirm:"기존 구독·결제 완료·확인 중·GREAM 무료 이용 대상이 아닌 신규 유료 회원입니다.",adult:"성인 신청자이며 PLAYERS는 보호자로서 신청합니다.",choose:"선수",age:"연령 그룹",button:"신청을 기록하고 Stripe 결제로 이동",existing:"기존 회원 및 결제 확인",review:"자격·중복 결제·보호자 연동 확인 전에는 결제할 수 없습니다. 다시 결제하지 말고 RBA에 문의하세요.",closed:"새 통합 신청 절차는 공개 전 검증 중입니다. 현재 공식 신청 양식을 이용하세요.",legacy:"현재 신청 양식(일본어)",login:"RBA ID 로그인",policy:"참가 및 안전 정책"}
} satisfies Record<Locale,Record<string,string>>;
type Subject={id:string;display_name:string;role:string|null;birth_year:number|null};
const enabled=()=>process.env.RBA_DHUB_NATIVE_JOIN_ENABLED==="true";
const verifiedPaths={coach_lab:"/eVqbJ3eGHaDG76J64f7EQ0K",players:"/bJe14pbuv3bedv70JV7EQ0L"} as const;
const allowedStripe=(value:unknown,program:keyof typeof plans,subjectId:string)=>{try{const u=new URL(String(value));return u.protocol==="https:"&&u.hostname==="buy.stripe.com"&&u.pathname===verifiedPaths[program]&&u.searchParams.get("client_reference_id")===subjectId&&!u.username&&!u.password?u.href:null;}catch{return null;}};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const q=await searchParams;
 const program=q.program==="players"?"players":"coach_lab";
 const plan=plans[program];
 const locale:Locale=q.locale==="en"||q.locale==="zh-tw"||q.locale==="zh-cn"||q.locale==="ko"?q.locale:"ja";
 const c=copy[locale],prefix=locale==="en"?"":"/"+locale;
 const join="/ja/d-hub/join?program="+program+"&locale="+locale;
 const check="/ja/d-hub/access-request?program="+program;
 const monthly=fee.toLocaleString("en-US");
 let userId:string|null=null,subjects:Subject[]=[],review=q.status==="review";
 if(enabled()){
  try{
   const s=await createClient();
   const {data:{user}}=await s.auth.getUser();
   if(user){userId=user.id;
    const {data:access,error:accessError}=await s.rpc(plan.rpc);
    if(accessError)review=true;
    else if(access){review=true;}
    else {
     const {data,error}=await s.functions.invoke("rba-application-gateway",{body:{action:"prepare",offer_slug:plan.offer}});
     if(error||!data?.ok||data.offer?.unit_amount!==fee||String(data.offer?.currency).toUpperCase()!=="JPY")review=true;
     else subjects=(Array.isArray(data.subjects)?data.subjects:[]).filter((item:Subject)=>program==="players"?item.role==="player"&&item.id!==user.id&&Boolean(item.birth_year):item.id===user.id);
    }
   }
  }catch{review=true;}
 }
 async function submit(fd:FormData){
  "use server";
  const fallback=()=>redirect(join+"&status=review");
  if(!enabled()||fd.get("terms")!=="yes"||fd.get("new_member")!=="yes"||fd.get("adult")!=="yes")return fallback();
  let destination:string|null=null;
  try{
   const s=await createClient();
   const {data:{user},error:authError}=await s.auth.getUser();
   if(authError||!user||!user.email_confirmed_at)throw new Error("identity");
   const {data:access,error:accessError}=await s.rpc(plan.rpc);
   if(accessError||access)throw new Error("existing entitlement");
   const {data:prepared,error:prepareError}=await s.functions.invoke("rba-application-gateway",{body:{action:"prepare",offer_slug:plan.offer}});
   if(prepareError||!prepared?.ok||prepared.offer?.unit_amount!==fee||String(prepared.offer?.currency).toUpperCase()!=="JPY")throw new Error("offer");
   const subjectId=program==="players"?String(fd.get("subject")||""):user.id;
   const candidates:Subject[]=Array.isArray(prepared.subjects)?prepared.subjects:[];
   if(!candidates.some(x=>x.id===subjectId&&(program==="coach_lab"?x.id===user.id:x.role==="player"&&x.id!==user.id&&Boolean(x.birth_year))))throw new Error("subject");
   const age=String(fd.get("age")||"");
   if(program==="players"&&!["U10","U12","U15"].includes(age))throw new Error("age group");
   const {data:application,error:applicationError}=await s.functions.invoke("rba-application-gateway",{body:{action:"submit",offer_slug:plan.offer,subject_user_id:subjectId,age_group:age,eligibility_confirmed:true,note:"D-HUB unified application; terms="+termsVersion+"; locale="+locale+"; adult/guardian, new paid member and recurring membership terms affirmed."}});
   if(applicationError||!application?.ok||application.next!=="checkout"||!["submitted","under_review","accepted"].includes(application.status))throw new Error("application");
   const {data:payment,error:paymentError}=await s.functions.invoke("rba-checkout-gateway",{body:{offer_slug:plan.offer,subject_user_id:subjectId}});
   if(paymentError||!payment?.ok||payment.decision!=="allowed")throw new Error("payment");
   destination=allowedStripe(payment.checkout_url,program,subjectId);
  }catch{return fallback();}
  if(!destination)return fallback();
  redirect(destination);
 }
 return <SiteFrame locale={locale} languagePage="d-hub"><main className="section-pad" style={{maxWidth:760,margin:"auto"}}><p className="section-index">{plan.name}</p><h1>{c.title}</h1><p>{c.lead}</p><h2>{monthly}{c.fee}</h2><p><a href={check}>{c.existing} →</a></p>{locale==="ja"?<p>既存会員・決済状況が不明な方は再決済しないでください。</p>:null}
 {!enabled()?<><p>{c.closed}</p><a className="button button-dark" href={plan.form}>{c.legacy} →</a></>:review?<p role="status">{c.review} <a href={prefix+"/contact"}>{c.existing}</a></p>:!userId?<a className="button button-dark" href={prefix+"/my-homecourt/login?next="+encodeURIComponent(join)}>{c.login} →</a>:subjects.length===0?<p role="status">{c.review}</p>:<form action={submit} style={{display:"grid",gap:20}}>
 {program==="players"?<><label>{c.choose}<select name="subject" required>{subjects.map(x=><option key={x.id} value={x.id}>{x.display_name}</option>)}</select></label><label>{c.age}<select name="age" required defaultValue=""><option value="">—</option>{["U10","U12","U15"].map(a=><option key={a} value={a}>{a}</option>)}</select></label></>:null}
 <a href={prefix+"/policies"}>{c.policy} →</a><label><input type="checkbox" name="terms" value="yes" required/> <span>{c.terms.split("\n").map((line,i)=><span key={i} style={{display:"block"}}>・{line}</span>)}</span></label><label><input type="checkbox" name="adult" value="yes" required/> {c.adult}</label><label><input type="checkbox" name="new_member" value="yes" required/> {c.confirm}</label><button className="button button-dark" type="submit">{c.button} →</button></form>}
 </main></SiteFrame>;
}
