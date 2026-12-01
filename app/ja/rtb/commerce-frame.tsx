import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./commerce.module.css";
export function RTBCommerceFrame({children}:{children:ReactNode}){
 return <div className={styles.shell} lang="ja"><header className={styles.header}><Link className={styles.brand} href="/ja/rtb"><strong>RTB</strong><span>RIOT TRAINING BASE</span></Link><nav aria-label="RTB予約・会員メニュー"><Link href="/ja/rtb/sendai">仙台S&C体験</Link><Link href="/ja/rtb/pricing">料金プラン</Link><Link href="/ja/rtb/reserve">予約・申込</Link><Link href="/ja/rtb/membership">メンバーシップ</Link><Link href="/ja/rtb/payment">お支払い</Link><Link href="/ja/rtb/account">予約・会員確認</Link></nav></header><main className={styles.main}>{children}</main><footer className={styles.footer}><Link href="/ja/rtb">RTBトップ</Link><Link href="/ja/rtb/terms">契約・支払条件</Link><Link href="/ja/rtb/privacy">個人情報の取扱い</Link><a href="mailto:riot.training.base@gmail.com">お問い合わせ</a></footer></div>
}
