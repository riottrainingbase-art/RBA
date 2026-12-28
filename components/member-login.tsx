"use client";
import { FormEvent, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, LoaderCircle, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { memberAuthDestination } from "@/lib/member-auth-redirect";
import { createEmailLinkClient } from "@/lib/supabase/client";
import type { Locale } from "./site-frame";


const words={
  ja:{title:"RBA IDで始める",lead:"パスワードは不要です。メールアドレスに届くリンクを1回開くだけで、MY HOME COURTへ入れます。",email:"メールアドレス",changeEmail:"メールアドレスを変更",send:"メールで続ける",sent:"メールをご確認ください",sentBody:"① 数分以内に届く「[RBA] MY HOME COURTへのログイン」メールを確認してください。見当たらない場合は迷惑メール・プロモーションもご確認ください。② できれば登録を始めた同じ端末・ブラウザーで、最新メールのリンクを1回開いてください。③ ログイン後、保護者の方はお子さまの経験や次の活動を登録できます。以前RBAに参加された方は、当時の保護者メールアドレスを使うと記録の確認に役立ちます。登録は無料です。",role:"あなたの立場",terms:"参加規約とプライバシーポリシーを確認し、同意します。",termsRequired:"送信するには、参加規約とプライバシーポリシーへの同意が必要です。",player:"選手",parent:"保護者",coach:"指導者",safe:"選手は自分の経験や次の活動を、保護者はお子さまの予定や履歴を、指導者はD-HUBや講習・学習履歴を確認できます。RBA ID一つで、必要な情報をまとめて確認できます。",back:"MY HOME COURTへ戻る",error:"送信できませんでした。メールアドレスを確認し、もう一度お試しください。"},
  en:{title:"Sign in with your RBA ID",lead:"Enter your email. Open the secure link we send to access MY HOME COURT.",email:"Email address",changeEmail:"Change email address",send:"Send sign-in link",sent:"Check your email",sentBody:"Open the sign-in link in the email. You can request another if it expires.",role:"Your first HOME",terms:"I agree to the terms and privacy policy.",termsRequired:"Agree to the terms and privacy policy before sending the sign-in link.",player:"PLAYER",parent:"PARENT",coach:"COACH",safe:"Players, parents and coaches can each enter through the route designed for them.",back:"Back to MY HOME COURT",error:"We could not send the email. Check the address and try again."},
  "zh-tw":{title:"使用RBA ID登入",lead:"輸入電子郵件，開啟收到的安全連結即可進入MY HOME COURT。",email:"電子郵件",changeEmail:"更改電子郵件",send:"傳送登入連結",sent:"請查看電子郵件",sentBody:"開啟郵件中的登入連結。連結失效時可重新傳送。",role:"第一個HOME",terms:"我同意使用條款與隱私政策。",termsRequired:"傳送登入連結前，請先同意使用條款與隱私政策。",player:"PLAYER",parent:"PARENT",coach:"COACH",safe:"球員、家長與教練可從各自的入口開始，並以兒少安全與角色權限為優先。",back:"返回MY HOME COURT",error:"無法傳送。請確認電子郵件後重試。"},
  "zh-cn":{title:"使用RBA ID登录",lead:"输入电子邮件，打开收到的安全链接即可进入MY HOME COURT。",email:"电子邮件",changeEmail:"更改电子邮件",send:"发送登录链接",sent:"请查看电子邮件",sentBody:"打开邮件中的登录链接。链接失效时可重新发送。",role:"第一个HOME",terms:"我同意使用条款与隐私政策。",termsRequired:"发送登录链接前，请先同意使用条款与隐私政策。",player:"PLAYER",parent:"PARENT",coach:"COACH",safe:"球员、家长与教练可从各自的入口开始，并以儿童安全与角色权限为优先。",back:"返回MY HOME COURT",error:"无法发送。请确认电子邮件后重试。"},
  ko:{title:"RBA ID로 로그인",lead:"이메일을 입력하고 전송된 보안 링크를 열어 MY HOME COURT에 접속하세요.",email:"이메일",changeEmail:"이메일 주소 변경",send:"로그인 링크 보내기",sent:"이메일을 확인하세요",sentBody:"메일의 로그인 링크를 여세요. 만료되면 다시 요청할 수 있습니다.",role:"첫 HOME",terms:"이용약관과 개인정보처리방침에 동의합니다.",termsRequired:"로그인 링크를 보내기 전에 이용약관과 개인정보처리방침에 동의해 주세요.",player:"PLAYER",parent:"PARENT",coach:"COACH",safe:"선수, 보호자와 코치는 각자에게 맞는 경로로 시작하며 아동 안전과 역할별 권한을 우선합니다.",back:"MY HOME COURT로 돌아가기",error:"전송하지 못했습니다. 이메일을 확인하고 다시 시도하세요."}
} as const;


const feedback={
  ja:{expired:"ログインリンクを確認できませんでした。期限切れ、使用済み、または通信エラーの可能性があります。下のフォームから新しいリンクを送信してください。",rate:"送信が続いています。少し時間をおいてから、もう一度お試しください。"},
  en:{expired:"We could not verify your sign-in link. It may be expired, already used, or affected by a connection issue. Request a new link below.",rate:"Too many requests. Wait a little before trying again."},
  "zh-tw":{expired:"無法確認登入連結，可能已過期、已使用或遇到連線問題。請在下方重新申請連結。",rate:"傳送次數過多，請稍候再試。"},
  "zh-cn":{expired:"无法确认登录链接，可能已过期、已使用或遇到连接问题。请在下方重新申请链接。",rate:"发送次数过多，请稍候再试。"},
  ko:{expired:"로그인 링크를 확인하지 못했습니다. 만료되었거나 이미 사용했거나 연결에 문제가 있을 수 있습니다. 아래에서 새 링크를 요청하세요.",rate:"요청이 너무 많습니다. 잠시 후 다시 시도하세요."},
} as const;

const authRecovery={
  ja:{browser:"ログインを始めたブラウザーを確認できませんでした。このブラウザーから新しいリンクを送り、そのリンクも同じブラウザーで開いてください。",expired:"このリンクは期限切れか、すでに使用されています。新しいリンクを一度だけ送信し、最後に届いたメールを開いてください。"},
  en:{browser:"We could not verify the browser that started sign-in. Request a new link here and open it in this same browser.",expired:"This link has expired or was already used. Request one new link and open the latest email."},
  "zh-tw":{browser:"無法確認開始登入的瀏覽器。請在此重新申請連結，並用同一個瀏覽器開啟。",expired:"此連結已過期或已使用。請申請一次新連結，並開啟最新收到的郵件。"},
  "zh-cn":{browser:"无法确认开始登录的浏览器。请在此重新申请链接，并用同一个浏览器打开。",expired:"此链接已过期或已使用。请申请一次新链接，并打开最新收到的邮件。"},
  ko:{browser:"로그인을 시작한 브라우저를 확인하지 못했습니다. 여기서 새 링크를 요청하고 같은 브라우저에서 여세요.",expired:"링크가 만료되었거나 이미 사용되었습니다. 새 링크를 한 번 요청하고 가장 최근 메일을 여세요."},
} as const;

export function MemberLogin({locale,authError=false,next,source,initialRole}:{locale:Locale;authError?:boolean|"browser"|"expired";next?:string;source?:string;initialRole?:"coach"}){
  const c=words[locale]; const [email,setEmail]=useState(""); const [role,setRole]=useState(initialRole||((next?.startsWith("/my-homecourt/app/coach-library")||next==="/my-homecourt/app/mvp")?"coach":(source?.startsWith("clinic-")||source==="after-clinic")?"parent":"player")); const [busy,setBusy]=useState(false); const [sent,setSent]=useState(false); const [error,setError]=useState("");
  const submitting=useRef(false);
  const coachEntry=Boolean((next?.startsWith("/my-homecourt/app/coach-library")||next==="/my-homecourt/app/mvp"));
  const mvpEntry=next==="/my-homecourt/app/mvp";
  const prefix=locale==="en"?"":`/${locale}`;
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(submitting.current)return;
    if(!e.currentTarget.reportValidity())return;
    submitting.current=true;setBusy(true);setError("");
    try {
      const supabase=createEmailLinkClient();
      const destination=memberAuthDestination(next||`${prefix}/my-homecourt/app`);
      const redirectTo=`${location.origin}/auth/finish?next=${encodeURIComponent(destination)}`;
      const {error:sendError}=await supabase.auth.signInWithOtp({email:email.trim(),options:{emailRedirectTo:redirectTo,shouldCreateUser:true,data:{role,preferred_language:locale,signup_source:(source||"direct").slice(0,80),...(coachEntry?{coach_starter_terms_accepted_at:new Date().toISOString()}: {})}}});
      if(sendError){setError(sendError.status===429?feedback[locale].rate:c.error);return;}
      setSent(true);
    }catch{setError(c.error);}
    finally{submitting.current=false;setBusy(false);}
  }
  return <main className="member-login-shell"><a className="member-login-back" href={`${prefix}/my-homecourt`}><ArrowLeft size={17}/>{c.back}</a><section className="member-login-card"><div className="member-login-copy"><p>{locale==="ja"?"RBA ID / 無料・パスワード不要":"RBA ID / ONE ID"}</p><h1>{mvpEntry?"Enter the MVP Coaches’ Room":c.title}</h1><span>{mvpEntry?"Enter your email to receive a sign-in link. The same form creates a new RBA ID or signs you in.":c.lead}</span>{locale==="ja"?<p className="member-login-policy"><a href="/ja/my-homecourt/guide">初めての方へ｜無料登録・初期設定の使い方を10枚で見る →</a></p>:null}<div className="member-login-trust"><ShieldCheck/><span>{c.safe}</span></div></div>{authError&&!sent?<p className="member-form-error" role="alert">{authError==="browser"||authError==="expired"?authRecovery[locale][authError]:feedback[locale].expired}</p>:null}{sent?<div className="member-login-sent" role="status"><CheckCircle2/><h2>{c.sent}</h2><p>{coachEntry?"Open the latest email to return directly to your coaching page. Check spam/junk if it is missing. Use your usual browser when opening the link.":c.sentBody}</p><button type="button" onClick={()=>setSent(false)}>{c.changeEmail}</button></div>:<form onSubmit={submit} aria-busy={busy}><label>{c.email}<span><Mail size={17}/><input type="email" inputMode="email" enterKeyHint="send" value={email} onChange={e=>setEmail(e.target.value)} disabled={busy} autoCapitalize="none" spellCheck={false} autoComplete="email" required placeholder="you@example.com"/></span></label>{mvpEntry?<p className="member-login-policy">Account type: <strong>Coach</strong> · Free · No password needed</p>:<fieldset><legend>{c.role}</legend><div>{["player","parent","coach"].map(item=><label key={item}><input type="radio" name="role" value={item} checked={role===item} onChange={e=>setRole(e.target.value)}/><span>{c[item as keyof typeof c]}</span></label>)}</div></fieldset>}{coachEntry?<label className="member-login-policy"><input type="checkbox" name="coach_terms" required style={{width:18,height:18,marginRight:8}}/>I agree to the <a href="/policies" target="_blank" rel="noreferrer">terms and privacy policy</a>. {mvpEntry?"My name and posts will be visible to approved MVP and RBA coaches after my access is approved.":"My selected topics and resource-opening activity help RBA plan future coach learning."}</label>:null}<p className="member-login-policy">{locale==="ja"?"初めての方は、ログイン後の初期設定で利用規約とプライバシーポリシーをご確認いただきます。":"New members review the terms and privacy policy during setup."}</p>{error?<p className="member-form-error" role="alert">{error}</p>:null}<button className="member-login-submit" disabled={busy}>{busy?<LoaderCircle className="spin"/>:<LockKeyhole/>}{c.send}</button></form>}</section></main>;
}
