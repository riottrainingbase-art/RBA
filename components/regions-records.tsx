import Link from "next/link";
import { namedRecords } from "./regions-records-data";
import styles from "./regions-records.module.css";

export function RegionsRecords() {
  return (
    <section className="section-pad">
      <div className="section-head">
        <div>
          <p className="section-index">RECORD LIST / NAMED RECORDS</p>
          <h2 className={styles.serif}>
            実名でたどる、<br />
            活動の記録。
          </h2>
        </div>
        <p>
          地図の地点のうち、実施記録と公式発表に基づき、相手先やプログラムの名前とともに掲載できる記録を一覧にしました。
          名前の掲載は、共催や共同発表など、公開の根拠を確認できたものに限ります。
          学校会場など、参加者限定の情報は掲載していません。
        </p>
      </div>

      <ol className={styles.list}>
        {namedRecords.map((record) => (
          <li key={record.id} className={styles.record}>
            <div className={styles.place}>
              <span>{record.prefecture}</span>
              <strong>{record.place}</strong>
            </div>
            <div className={styles.main}>
              <h3 className={styles.serif}>{record.name}</h3>
              {record.note ? <p>{record.note}</p> : null}
            </div>
            <div className={styles.meta}>
              <span className={styles.kind}>{record.kind}</span>
              <span className={styles.period}>{record.period}</span>
            </div>
          </li>
        ))}
      </ol>

      <p className={styles.correction}>
        掲載内容に修正・削除のご希望がある場合は、
        <Link href="/ja/contact">お問い合わせ</Link>
        からご連絡ください。確認のうえ対応します。
      </p>
    </section>
  );
}
