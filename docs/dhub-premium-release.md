# D-HUB COACH LAB PREMIUM 販売開始 — リリース手順（2026-12-04準備）

対象：D-HUB COACH LAB PREMIUM ¥5,980／月（税込・毎月自動更新。通常会費 ¥3,300 を含む総額。内容：通常会員の教育プログラムと教材＋月1件の個別相談）。2026-12-04の代表決定「全て販売」を受けた準備記録であり、本番公開は別の代表判断による。

## 販売方式（既存D-HUBと同じ型C）

申込フォーム（Jotform）→ Square月額サブスクリプション → RBAの入金確認 → 会員権限付与。決済済み会員とRBA IDの照合は既存の仕組みをそのまま使う：

- 照合依頼：`/ja/d-hub/access-request?program=premium`（英語版は `/d-hub/access-request?program=premium`）。`dhub_access_requests` に `program_type = coach_lab_premium` で記録される（実装済み）。
- 台帳：Squareの決済事実を `dhub_memberships` に `program_type = coach_lab_premium`、`amount_jpy = 5980` で記録する（COACH LAB／PLAYERSと同じ台帳運用）。
- 承認：管理画面 `/ja/d-hub/admin` の照合承認は program_type で照合するため、PREMIUMもそのまま処理できる（表示ラベル対応済み）。
- 販売ゲート：`lib/dhub-premium.ts`。`DHUB_PREMIUM_ENABLED=true`、`DHUB_PREMIUM_SQUARE_READY=true`、正しい `DHUB_PREMIUM_FORM_URL`（https の form.typeform.com または form.jotform.com）が揃わない限り開放しない。
- 申込フォーム（2027-01-02 作成済み）：Typeform「D-HUB COACH LAB PREMIUM 申込フォーム」ID `iCugPAA2`、公開URL https://form.typeform.com/to/iCugPAA2（16項目・Google Form版仕様どおり。送信後画面に Square 決済リンク https://square.link/u/WjT8xtXA を表示。Typeform現プランでは終了画面のリダイレクト機能が使えないため、URLは本文表示）。Jotform（フォーム上限）・Google Forms（アカウント容量超過）が使えなかったための代替。ページ側CTAはこのURLへ差し替え済み。環境変数を設定する場合は `DHUB_PREMIUM_FORM_URL=https://form.typeform.com/to/iCugPAA2`。

## 前提作業（コード外）

1. Squareで PREMIUM の月額サブスクリプション（¥5,980）を作成する。
2. PREMIUM専用の申込フォーム（Jotform）を作成する。COACH LAB申込フォーム `262498803883068` と同じ項目構成とし、送信後の画面でSquareの月額サブスクリプション（PREMIUM ¥5,980）を案内する。
3. 本番DBの `dhub_access_requests` / `dhub_memberships` の `program_type` に CHECK 制約がある場合は、`coach_lab_premium` を許可するよう先に拡張する（この2テーブルはリポジトリのマイグレーション管理外のため、Supabaseダッシュボードで確認する）。

## 公開手順

1. 環境変数を設定：`DHUB_PREMIUM_FORM_URL`（作成したフォームのURL）、`DHUB_PREMIUM_SQUARE_READY=true`、`DHUB_PREMIUM_ENABLED=true`。
2. 同じリリースで公開文言を差し替える（`definitive-content/ja/d-hub-coaches.html` の PREMIUM セクション）。Square商品ができる前に文言だけ先行させない。
   - eyebrow：「COACH LAB PREMIUM · 募集準備中」→「COACH LAB PREMIUM」
   - 価格：「月額5,980円（税込・予定）」→「月額5,980円（税込・毎月自動更新。通常会費を含む総額です）」
   - 末尾注記：「募集開始日と相談の受付方法は、決まり次第このページでご案内します。」→ 申込フォームへのCTAと、決済済みの方への `/ja/d-hub/access-request?program=premium` 案内に置換する。
3. SSOT（`lib/programme-ssot.ts` の dhub 項目）の注記は実装済みのゲート記述に更新済み。金額の正本はSSOTの `fees.premiumMonthly = 5980`。
4. 公開後、テスト申込（実課金なしの範囲）でフォーム→照合依頼→管理画面承認の一連を確認する。実課金は代表承認がある場合のみ。
