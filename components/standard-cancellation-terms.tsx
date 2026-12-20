/**
 * キャンセル・返金の標準条件（2026-12-20 決定の統一ルール）
 *
 * - 申込画面に個別のキャンセル条件が表示されている企画は、その個別条件を優先する。
 * - 個別条件の表示がない場合は、この標準条件（開催8日前まで100％返金／
 *   7〜4日前50％返金／3日前〜当日・無断欠席は原則返金なし）を適用する。
 * - 申込・決済画面には、個別条件またはこの標準条件のいずれかを必ず表示する。
 *
 * 正本: /ja/policies（標準条件の区分）と /ja/cancellation（手続・算定の考え方）。
 * 文言を変える場合は両ページとあわせて変更すること。
 */
export function StandardCancellationTerms() {
  return (
    <div
      style={{
        border: "1px solid #e2ddd4",
        background: "#faf9f8",
        padding: "14px 16px",
        fontSize: 13,
        lineHeight: 1.8,
        textAlign: "left",
      }}
    >
      <p style={{ fontWeight: 700, margin: 0 }}>キャンセル・返金の標準条件</p>
      <p style={{ margin: "6px 0 0" }}>
        申込画面に個別のキャンセル条件が表示されている場合はその条件を優先し、表示がない場合は次の標準条件を適用します。
      </p>
      <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
        <li>開催8日前まで：参加費の100％を返金</li>
        <li>開催7日前〜4日前：参加費の50％を返金</li>
        <li>開催3日前〜当日・無断欠席：原則として返金なし</li>
      </ul>
      <p style={{ margin: "6px 0 0" }}>
        主催者都合で中止する場合は全額返金します。すでに発生した返金できない外部実費（宿泊・交通等）がある場合は、差し引くことがあります。詳しくは
        <a href="/ja/cancellation" style={{ textDecoration: "underline" }}>
          キャンセル・返金規定
        </a>
        をご確認ください。
      </p>
    </div>
  );
}
