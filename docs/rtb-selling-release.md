# RTB 月額プラン販売開始 — リリース手順（2026-12-04準備）

対象：RTB BASE ¥3,300／月、RTB PERFORMANCE ¥8,800／月、少人数S&C 月2回 ¥7,700・月4回 ¥13,200・月8回 ¥24,200（いずれも税込）。2026-12-04の代表決定「全て販売」を受けた準備記録であり、本番公開（マージ・デプロイ・環境設定の本番反映）は別の代表判断による。

## 現在の実装状態（候補ブランチ）

- 料金表示：`/ja/rtb/pricing` に全プランの料金を表示（予定プランは「予定・先行相談受付」を明示）。`/ja/rtb/membership` は決済検証が通ったプランだけ「受付中」に切り替わり、未検証の間は先行登録（Jotform）を案内する。
- 決済導線：`app/ja/rtb/checkout.ts` の `verifiedRtbCheckout` が、リクエストごとにStripe側のPayment LinkとPriceを実照合し、全条件が一致した場合だけ決済URLを返す（fail-closed）。`/ja/rtb/payment?plan=` が契約条件の確認画面、署名Webhookは `app/api/rtb/stripe/webhook/route.ts`。
- MOVE CHECK 90 ¥11,000／90分は従来どおり予約確定後の個別案内（現地払い等）を継続し、本手順の対象外。

## ⚠ 正式料金の確定（代表判断・高6）

上記の金額は、サイトに「予定価格」として表示されてきた金額である。正式料金として公開・課金するには代表の料金確定が前提であり、本手順の実行＝料金確定ではない。金額を変更する場合は `app/ja/rtb/catalog.ts` の `rtbMonthlyPlans` と表示面を先に揃え、Stripe側オブジェクトは変更後の金額で作成する。

## Stripe側で作成するオブジェクト（プランごと）

アカウントは承認済みマーチャント `acct_1UGdxZRXDnnSs6XN`（RBAアカウント。RTB分離はmetadataで担保）。

1. Price：月額・JPY・`tax_behavior: inclusive`・金額はプラン金額。metadata に `business_unit=RTB`、`rtb_plan=<plan id>` を設定。
2. Payment Link：上記Priceを数量1固定（数量変更不可）で作成し、metadata に `business_unit=RTB`、`rtb_plan=<plan id>` を設定。`consent_collection.terms_of_service=required`、`automatic_tax` 無効、プロモーションコード無効、トライアルなし、application fee／transfer なし。
3. 前提：同意必須リンクの作成にはStripeアカウントの利用規約URL設定が必要（未設定のため PR #641 で作成失敗した経緯あり）。ダッシュボードでの設定は代表のみの操作（正本 付録E 西1）。

## 環境変数（本番・プレビュー共通の考え方）

全体ゲート：

- `RTB_TERMS_APPROVED=true`
- `RTB_CHECKOUT_ENABLED=true`
- `RTB_WEBHOOK_ENABLED=true`
- `RTB_WEBHOOK_READY=true`（Webhookの疎通確認後に立てる）
- `RTB_APPROVED_TERMS_URL=https://riotbasketballacademy.com/ja/rtb/terms`
- `RTB_APPROVED_CANCELLATION_TEXT` / `RTB_APPROVED_SERVICE_START_TEXT`（承認済みの解約・開始条件文言）
- `RTB_STRIPE_ACCOUNT_ID=acct_1UGdxZRXDnnSs6XN`
- `RTB_STRIPE_SECRET_KEY`（liveキー、サーバー専用）
- `RTB_STRIPE_WEBHOOK_SECRET`（`whsec_` で始まる署名シークレット）

RTB専用データ（RBA HOMECOURTとは別のRTB専用Supabaseプロジェクト。コード側で混用を拒否する）：

- `RTB_DATA_ENABLED=true`
- `RTB_SUPABASE_URL` / `RTB_SUPABASE_PUBLISHABLE_KEY` / `RTB_SUPABASE_SERVICE_ROLE_KEY`

プラン別（5プラン分）：

- `RTB_BASE_PRICE_ID` / `RTB_BASE_PAYMENT_LINK_ID` / `RTB_BASE_OPEN=true`
- `RTB_PERFORMANCE_PRICE_ID` / `RTB_PERFORMANCE_PAYMENT_LINK_ID` / `RTB_PERFORMANCE_OPEN=true`
- `RTB_ATHLETE_2_PRICE_ID` / `RTB_ATHLETE_2_PAYMENT_LINK_ID` / `RTB_ATHLETE_2_OPEN=true`
- `RTB_ATHLETE_4_PRICE_ID` / `RTB_ATHLETE_4_PAYMENT_LINK_ID` / `RTB_ATHLETE_4_OPEN=true`
- `RTB_ATHLETE_8_PRICE_ID` / `RTB_ATHLETE_8_PAYMENT_LINK_ID` / `RTB_ATHLETE_8_OPEN=true`

## Webhook

Stripeダッシュボードで `https://riotbasketballacademy.com/api/rtb/stripe/webhook` を登録し、署名シークレットを環境変数へ。テストイベントで署名検証と台帳記録を確認してから `RTB_WEBHOOK_READY=true` にする。

## 公開前チェック

1. プレビュー環境に全変数を設定し、`/ja/rtb/membership` で対象プランが「受付中」表示になり、`/ja/rtb/payment?plan=` に契約条件と決済ボタンが出ること（1件でも設定が違うと該当プランは先行登録表示のままになる＝正常な fail-closed）。
2. Stripeテストモード相当の確認は本番リンクでは行わない。金額・metadata・同意設定はダッシュボードと上記の実照合結果で確認する。実課金は代表承認がある場合のみ。
3. 既存会員・既存契約に影響がないこと（既存の先行登録・契約は維持され、再決済を求めない表示であること）。
