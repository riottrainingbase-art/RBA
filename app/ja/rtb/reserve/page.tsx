import type { Metadata } from "next";
import Link from "next/link";
import { RTBCommerceFrame } from "../commerce-frame";
import { rtbForms } from "../catalog";
import styles from "../commerce.module.css";
export const metadata:Metadata={title:{absolute:"予約・申込｜RIOT TRAINING BASE"},alternates:{canonical:"https://riotbasketballacademy.com/ja/rtb/reserve"}};
const choices=[
 {id:"intro",title:"INTRO 15",sub:"初めての方・施設見学",price:"無料 / 約15分",detail:"施設の見学と運動目的の相談。トレーニングや身体評価は含みません。",href:rtbForms.intro,cta:"無料相談の希望日時を送る"},
 {id:"move",title:"MOVE CHECK 90",sub:"一般の方・初回身体評価",price:"11,000円 / 90分（税込）",detail:"運動歴、目標、基本動作などを確認し、今後の身体づくりを整理。日時確定後、現地でのお支払いをご案内します。",href:rtbForms.move,cta:"初回評価を申し込む"},
 {id:"athlete",title:"ATHLETE DEVELOPMENT",sub:"競技者・学生・保護者",price:"内容・料金を個別に案内",detail:"バスケットボール選手の身体能力開発。未成年は保護者の同意が必要です。",href:rtbForms.athlete,cta:"競技者・学生の体験を申し込む"},
 {id:"assessment",title:"ASSESSMENT / ONLINE",sub:"評価・遠隔指導の相談",price:"個別案内",detail:"競技、練習量、運動経験、希望する指導方法を確認します。",href:rtbForms.assessment,cta:"評価・オンライン指導を相談する"},
 {id:"small",title:"SMALL GROUP",sub:"少人数トレーニング",price:"先行案内登録・無料",detail:"希望曜日・時間帯・頻度を登録。開講や参加費は確定後にご案内します。",href:rtbForms.small,cta:"少人数クラスの先行登録"},
 {id:"team",title:"TEAM PERFORMANCE",sub:"学校・クラブ・チーム",price:"初回60分 16,500円（税込）",detail:"TEAM MOVEMENT CHECK＋ウォームアップ改善。実施地域・交通費などの追加費用は契約前にご確認ください。",href:rtbForms.team,cta:"チームS&Cを申し込む"},
 {id:"corporate",title:"CORPORATE PERFORMANCE",sub:"企業・団体",price:"個別見積",detail:"従業員の運動支援や団体の身体づくりを相談できます。",href:rtbForms.corporate,cta:"法人・団体の相談"},
] as const;
export default function Reserve(){return <RTBCommerceFrame><header className={styles.hero}><p className={styles.kicker}>RESERVATIONS / SENDAI</p><h1>ご予約・お申し込み</h1><p>目的に合うサービスを選び、希望日時をお知らせください。すべての対面指導は予約制です。</p></header><section className={styles.section}><h2>サービスを選ぶ</h2><div className={styles.rows}>{choices.map(c=><article id={c.id} key={c.id} className={styles.row}><div><p className={styles.kicker}>{c.title}</p><h3>{c.sub}</h3><p>{c.detail}</p></div><div className={styles.action}><strong>{c.price}</strong><a className={styles.button} href={c.href}>{c.cta} ↗</a></div></article>)}</div><aside className={styles.notice}><h3>予約の成立について</h3><p>フォーム送信は希望日時の受付です。担当者と空き枠を確認し、RTBからの確定連絡で予約が成立します。フォーム送信だけで課金されることはありません。</p><p>未成年の方は保護者が申込・契約条件をご確認ください。けがや運動制限がある場合は、事前に医療機関へ相談してください。</p></aside><div className={styles.inline}><Link href="/ja/rtb/membership">月額会員のご案内 ↗</Link><Link href="/ja/rtb/payment">お支払い・変更について ↗</Link></div></section></RTBCommerceFrame>}
