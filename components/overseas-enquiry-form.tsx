"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "./site-frame";
import { overseasRoles, overseasAges, prepareOverseasEnquiry } from "@/lib/overseas-enquiry";
import { overseasConsentVersion } from "@/lib/overseas-intake";
import styles from "./overseas-recruitment.module.css";

type Text=Record<Locale,string>;
const t=(ja:string,en:string,zh:string,ko:string):Text=>({ja,en,"zh-tw":zh,ko});
const labels={
 heading:t("無料相談のメールを作成","Prepare a free enquiry email","建立免費洽詢郵件","무료 문의 이메일 작성"),
 lead:t("入力内容はこの画面でメール文面に整えます。RBAへの送信はメールアプリで行ってください。この画面では送信・保存・予約・決済は行いません。","This form prepares an email on your device. Send it using your email app. This page does not submit, store, reserve or collect payment.","此表單在您的裝置上整理郵件內容。請使用郵件程式寄出；本頁不會送出、儲存、預約或收款。","이 화면은 기기에서 이메일 초안을 작성합니다. 메일 앱에서 직접 전송해 주세요. 이 페이지는 전송, 저장, 예약 또는 결제를 하지 않습니다."),
 programme:t("希望プログラム","Programme","希望活動","희망 프로그램"),
 role:t("ご相談者の立場","Your role","您的身分","문의자 유형"),
 age:t("対象年代","Age group","年齡組別","연령대"),
 count:t("参加予定人数（概算・1〜100名）","Estimated participants (1–100)","預計人數（1–100）","예상 인원(1~100명)"),
 month:t("希望時期（任意）","Preferred month (optional)","希望月份（選填）","희망 시기(선택)"),
 notes:t("目的・ご希望（任意、240文字まで）","Goals / preferences (optional, 240 characters)","目的與需求（選填，240字內）","목표 및 희망 사항(선택, 240자 이내)"),
 privacy:t("お子さまの氏名、旅券番号、健康情報、住所などは記入しないでください。","Do not enter children's names, passport numbers, health information or addresses.","請勿填寫兒童姓名、護照號碼、健康資料或地址。","아동 이름, 여권번호, 건강정보 및 주소는 입력하지 마세요."),
 adult:t("成人本人・保護者・成人の団体代表者として相談します。無料相談は参加確定ではないことを理解しました。","I am an adult participant, guardian or adult representative and understand that this is not a confirmed booking.","我是成年參加者、監護人或成年團體代表，並理解此洽詢不代表錄取或預約。","성인 참가자, 보호자 또는 성인 대표자로 문의하며 참가 확정이 아님을 이해합니다."),
 existing:t("同じ企画について既に登録・問い合わせをしたことがある","I have already registered interest or enquired about this programme","我已登記或洽詢過同一活動","동일 프로그램에 이미 등록 또는 문의했습니다"),
 existingHelp:t("重複受付を避けるため、前回の確認メールに返信してください。再登録は不要です。","To avoid duplicate enquiries, reply to your previous email instead. Do not register again.","為避免重複，請回覆原確認郵件，不必重新登記。","중복 접수를 방지하려면 이전 확인 이메일에 회신해 주세요. 재등록은 필요하지 않습니다."),
 prepare:t("メール文面を作成する","Prepare email","建立郵件內容","이메일 작성"),
 error:t("入力内容をご確認ください。受付停止中の企画には送信できません。","Please check your inputs. Closed programmes cannot be selected.","請確認輸入內容；停止受理的活動無法選取。","입력 내용을 확인해 주세요. 접수가 종료된 프로그램은 선택할 수 없습니다."),
 ready:t("文面を作成しました。まだ送信されていません。メールアプリから送信してください。","Your draft is ready, but has not been sent. Send it from your email app.","郵件內容已建立，但尚未寄出。請使用郵件程式寄出。","초안을 작성했지만 아직 전송하지 않았습니다. 메일 앱에서 직접 보내 주세요."),
 send:t("メールアプリを開く","Open email app","開啟郵件程式","메일 앱 열기"),
 fallback:t("開けない場合は文面をコピーし、公式メール宛に送信してください。","If your mail app does not open, copy the text and send it to the official address.","若郵件程式未開啟，請複製內容寄至官方信箱。","메일 앱이 열리지 않으면 내용을 복사해 공식 이메일로 보내 주세요."),
 native:t("RBA IDで無料希望登録","Register free interest with RBA ID","使用 RBA ID 免費登記意向","RBA ID로 무료 의향 등록"),
 nativeHelp:t("ログイン済みの成人が、入力した企画・年代・人数・希望月・同意記録を運営台帳に登録できます。任意の自由記述は保存しません。参加確定・支払いはありません。","Signed-in adults can record programme, age group, group size, preferred month and consent in RBA’s intake ledger. Free-text notes are not stored. No admission or payment.","已登入的成年人可將活動、年齡、人數、希望月份與同意紀錄登記於RBA。自由文字不會儲存；不代表錄取或付款。","로그인한 성인은 프로그램, 연령, 인원, 희망 월과 동의를 RBA 접수 원장에 등록할 수 있습니다. 자유 기재 내용은 저장하지 않습니다. 참가 확정 및 결제는 없습니다."),
 nativeReceived:t("受付を確認しました。登録済みの場合も再登録は不要です。参加確定ではありません。","Your interest has been acknowledged. If already registered, no further entry is needed. This is not admission.","已確認意向；如已登記，無需重複登記。不代表錄取。","의향 접수를 확인했습니다. 기존 등록자는 다시 등록할 필요가 없습니다. 참가 확정은 아닙니다."),
 nativeUnavailable:t("受付できませんでした。RBA IDへのログイン・メール認証をご確認いただくか、メールでご相談ください。","Registration unavailable. Check your RBA ID sign-in and email verification, or contact us by email.","暫無法登記。請確認 RBA ID 登入及郵件驗證，或以電子郵件洽詢。","접수할 수 없습니다. RBA ID 로그인 및 이메일 인증을 확인하거나 이메일로 문의해 주세요."),
 policy:t("参加規約・安全方針","Terms & safeguarding","參加規範與安全政策","참가 규정 및 안전 방침"),
};
const roles={guardian:t("保護者","Parent / guardian","家長／監護人","보호자"),"adult-player":t("成人選手本人","Adult player","成年球員本人","성인 선수"),"team-representative":t("成人のチーム代表","Adult team representative","成年球隊代表","성인 팀 대표"),coach:t("指導者（成人）","Adult coach","成年教練","성인 지도자")};
const ageLabel=(age:string,l:Locale)=>age==="adult"?t("成人","Adult","成人","성인")[l]:age==="mixed"?t("複数年代","Mixed ages","混合年齡","혼합 연령")[l]:age==="undecided"?t("未定","Undecided","未定","미정")[l]:age;
export function OverseasEnquiryForm({locale,options,policyHref,nativeEnabled=false,initialProgramme}:{locale:Locale;options:{id:string;label:string}[];policyHref:string;nativeEnabled?:boolean;initialProgramme?:string}){
 const l=locale;
 const [draft,setDraft]=useState<ReturnType<typeof prepareOverseasEnquiry>>(null);
 const [error,setError]=useState(false);
 const [existing,setExisting]=useState(false);
 const [nativeStatus,setNativeStatus]=useState<"idle"|"sending"|"received"|"unavailable">("idle");
 const locked=nativeStatus==="sending"||nativeStatus==="received";
 function handleSubmit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const d=new FormData(e.currentTarget);
  const prepared=prepareOverseasEnquiry({programme:String(d.get("programme")||""),role:String(d.get("role")||""),age:String(d.get("age")||""),count:String(d.get("count")||""),month:String(d.get("month")||""),notes:String(d.get("notes")||""),adultConfirmed:d.get("adult")==="on",alreadyEnquired:existing,locale:l});
  setDraft(prepared);setError(!prepared);
 }
 async function registerNative(form:HTMLFormElement|null){
  if(!nativeEnabled||existing||nativeStatus==="sending"||nativeStatus==="received"||!form?.reportValidity())return;
  const d=new FormData(form);
  setDraft(null);setError(false);setNativeStatus("sending");
  try{
   const r=await fetch("/api/overseas/interest",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({programme:String(d.get("programme")||""),role:String(d.get("role")||""),age:String(d.get("age")||""),count:Number(d.get("count")),month:String(d.get("month")||""),locale:l,adultConfirmed:d.get("adult")==="on",alreadyEnquired:existing,consentVersion:overseasConsentVersion})});
   const result:unknown=await r.json();
   setNativeStatus(r.ok&&typeof result==="object"&&result!==null&&"code" in result&&result.code==="received_or_existing"?"received":"unavailable");
  }catch{setNativeStatus("unavailable");}
 }
 return <section id="overseas-enquiry" className={styles.enquiry} aria-labelledby="overseas-enquiry-title">
  <h3 id="overseas-enquiry-title">{labels.heading[l]}</h3><p>{labels.lead[l]}</p>
  <form onSubmit={handleSubmit} onChange={()=>{setDraft(null);setError(false)}}>
   <fieldset disabled={locked} className={styles.form} style={{border:0,padding:0,minWidth:0}}>
   <label>{labels.programme[l]}<select name="programme" defaultValue={options.some(o=>o.id===initialProgramme)?initialProgramme:options[0]?.id} required>{options.map(o=><option key={o.id} value={o.id}>{o.label}</option>)}</select></label>
   <label>{labels.role[l]}<select name="role" required>{overseasRoles.map(role=><option key={role} value={role}>{roles[role][l]}</option>)}</select></label>
   <label>{labels.age[l]}<select name="age" defaultValue="undecided" required>{overseasAges.map(age=><option key={age} value={age}>{ageLabel(age,l)}</option>)}</select></label>
   <label>{labels.count[l]}<input name="count" type="number" inputMode="numeric" min="1" max="100" step="1" defaultValue="1" required/></label>
   <label>{labels.month[l]}<input name="month" type="month"/></label>
   <label className={styles.full}>{labels.notes[l]}<textarea name="notes" maxLength={240} rows={3} aria-describedby="overseas-privacy"/></label>
   <p className={styles.full} id="overseas-privacy">{labels.privacy[l]}</p>
   <label className={styles.check}><input type="checkbox" checked={existing} onChange={e=>setExisting(e.target.checked)}/><span>{labels.existing[l]}</span></label>
   {existing&&<p className={styles.full} role="status">{labels.existingHelp[l]}</p>}
   <label className={styles.check}><input name="adult" type="checkbox" required/><span>{labels.adult[l]} <a href={policyHref}>{labels.policy[l]}</a></span></label>
   <button className="button button-dark" type="submit" disabled={existing||nativeStatus==="sending"||nativeStatus==="received"}>{labels.prepare[l]}</button>
   {nativeEnabled&&<><p className={styles.full}>{labels.nativeHelp[l]}</p><button className="button button-dark" type="button" disabled={existing||nativeStatus==="sending"||nativeStatus==="received"} onClick={e=>void registerNative(e.currentTarget.form)}>{labels.native[l]}</button></>}
   </fieldset>
   {nativeStatus==="received"&&<p className={styles.full} role="status">{labels.nativeReceived[l]}</p>}
   {nativeStatus==="unavailable"&&<p className={styles.full} role="alert">{labels.nativeUnavailable[l]}</p>}
  </form>
  {error&&<p role="alert">{labels.error[l]}</p>}
  {draft&&<div className={styles.preview} aria-live="polite"><p><strong>{labels.ready[l]}</strong></p><a className="button button-dark" href={draft.href}>{labels.send[l]}</a><p>{labels.fallback[l]} <a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p><textarea aria-label={labels.heading[l]} readOnly rows={10} value={draft.subject+"\n\n"+draft.body}/></div>}
 </section>;
}
