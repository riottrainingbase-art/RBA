# RTB 月額プラン販売開始 — リリース手順（2026-12-04準備）

対象：RTB BASE ¥3,300／月、RTB PERFORMANCE ¥8,800／月、少人数S&C 月2回 ¥7,700・月4回 ¥13,200・月8回 ¥24,200（いずれも税込）。2026-12-04の代表決定「全て販売」を受けた準備記録であり、本番公開（マージ・デプロイ・環境設定の本番反映）は別の代表判断による。

## 現在の実装状態（候補ブランチ）

- 料金表示：`/ja/rtb/pricing` に全プランの料金を表示（予定プランは「予定・先行案内」を明示）。`/ja/rtb/membership` は決済検証が通ったプランだけ「受付中」に切り替わり、未検証の間は先行登録（Jotform）を案内する。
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

## 2026-12-20 実測・充足状況（Stripe APIで実物照合済み）

月額リンクの正本レジストリは `lib/monthly-payment-links.ts`（本節のID・URLと一致）。

### Stripe側オブジェクト — 完了分

- 5プランのPrice／Payment Linkは2026-12-15作成済み（金額・月額・税込・数量1固定は実照合で一致）。
- Price側metadata（`business_unit=RTB`／`rtb_plan`）は当初から設定済み。
- **Payment Link側metadataへの `rtb_plan` 追加が不足していたため、2026-12-20にAPIで5本とも追加済み**（`business_unit=RTB`／`purpose` は保持）。これで `verifiedRtbMonthlyUrl` のmetadata条件は充足。
- `checkout-policy.ts` の照合条件を1点修正：Stripeはサブスク用リンクに `subscription_data.trial_settings` の工場出荷デフォルト（`{end_behavior:{missing_payment_method:"create_invoice"}}`）を常時 materialise し、更新APIでも除去できないため、「デフォルトちょうどの場合のみ通過・それ以外のトライアル設定は fail-closed」を明示した（tests/rtb-checkout-policy.test.mjs にケース追加）。

### 残り手作業（この順番で実施）

1. **【ダッシュボード・代表のみ】アカウントの利用規約URL設定** — `consent_collection.terms_of_service=required` は、アカウントに規約URLがないと設定できない（2026-12-20にAPIで試行し、Stripeがこの理由で拒否することを確認済み。アカウント更新はStripeコネクタAPIの対象外）。
   - https://dashboard.stripe.com/settings/business-details?edit=public → 公開ビジネス情報 → Terms of service URL に `https://riotbasketballacademy.com/ja/rtb/terms` を設定して保存。
   - 前提：そのURLが本番で実際に表示できること（本RCのリリースと同時に実施するのが安全）。
2. **【API可】5リンクへ規約同意必須を設定** — 手順1の完了後、各Payment Linkに `consent_collection.terms_of_service=required` を設定（ダッシュボードのリンク編集、またはAPI `POST /v1/payment_links/:id`）。設定後に `/ja/rtb/membership` の実照合で「受付中」に変わることを確認。
3. **【Vercel環境変数】下表の値を設定**（秘密情報のみコンソールで直接入力。チャット・ファイルに転記しない）。
4. **【Webhook】エンドポイント作成は環境変数の設定と同一作業で** — 先にエンドポイントだけ作ると、本番ルートが `RTB_WEBHOOK_ENABLED`/署名シークレット未設定の間は全イベントにHTTP 503を返し、Stripeが配信停止に至る（下記2026-12-19通知と同じ失敗になる）。手順：環境変数（特に `RTB_STRIPE_SECRET_KEY`／RTBデータ系）を先に入力 → ダッシュボード Developers → Webhooks で `https://riotbasketballacademy.com/api/rtb/stripe/webhook` を作成し、イベントは `checkout.session.completed`／`checkout.session.async_payment_succeeded`／`checkout.session.async_payment_failed`／`invoice.paid`／`invoice.payment_failed`／`customer.subscription.created`／`customer.subscription.updated`／`customer.subscription.deleted`／`customer.subscription.paused`／`customer.subscription.resumed` の10件（`BILLING_EVENTS` と一致）を選択 → 発行された署名シークレット（`whsec_`）を `RTB_STRIPE_WEBHOOK_SECRET` に入力 → テストイベントで200応答と台帳記録を確認 → 最後に `RTB_WEBHOOK_READY=true`。
5. **条件文言の確定** — `RTB_APPROVED_CANCELLATION_TEXT`／`RTB_APPROVED_SERVICE_START_TEXT` は代表承認が必要。2026-12-20決定の返金標準条件（B案＋A案日数帯）を踏まえた設定値案：
   - `RTB_APPROVED_SERVICE_START_TEXT`（案）：「お申し込み（初回決済）の完了後、RTBからの確定連絡をもって利用開始となります。開始日は確定連絡でご案内します。」
   - `RTB_APPROVED_CANCELLATION_TEXT`（案）：「月額プランは、次回請求日の前日までにRTB受付へご連絡いただくことで解約できます。解約後も当該請求期間の終了日までご利用いただけます。各回の参加費のキャンセル・返金には標準条件（開催8日前まで100％返金／7〜4日前50％返金／3日前〜当日・無断欠席は原則返金なし）を適用します。」
6. **RTBデータ系の変数名に注意** — コード（`app/ja/rtb/data.ts`）が読むのは `RTB_SUPABASE_SECRET_KEY`（`sb_secret_` で始まる値）。本書の旧記載 `RTB_SUPABASE_SERVICE_ROLE_KEY` はコードと不一致のため使わないこと。

### 環境変数の実値（ID系のみ・秘密情報は含まない）

| 変数 | 値 |
|---|---|
| `RTB_STRIPE_ACCOUNT_ID` | `acct_1UGdxZRXDnnSs6XN` |
| `RTB_APPROVED_TERMS_URL` | `https://riotbasketballacademy.com/ja/rtb/terms` |
| `RTB_BASE_PRICE_ID` | `price_1UhktzRXDnnSs6XNYvumeUh2` |
| `RTB_BASE_PAYMENT_LINK_ID` | `plink_1UmbKpRXDnnSs6XNLWncNger` |
| `RTB_PERFORMANCE_PRICE_ID` | `price_1Uhku1RXDnnSs6XNCECMD54f` |
| `RTB_PERFORMANCE_PAYMENT_LINK_ID` | `plink_1UmbKqRXDnnSs6XNyT6txfZ6` |
| `RTB_ATHLETE_2_PRICE_ID` | `price_1UhkttRXDnnSs6XNTUcBaQcZ` |
| `RTB_ATHLETE_2_PAYMENT_LINK_ID` | `plink_1UmbKrRXDnnSs6XN3RwmN0BS` |
| `RTB_ATHLETE_4_PRICE_ID` | `price_1UhktvRXDnnSs6XNHO5mEwjG` |
| `RTB_ATHLETE_4_PAYMENT_LINK_ID` | `plink_1UmbKtRXDnnSs6XNb6zo2IgQ` |
| `RTB_ATHLETE_8_PRICE_ID` | `price_1UhktxRXDnnSs6XNLyH5gRHz` |
| `RTB_ATHLETE_8_PAYMENT_LINK_ID` | `plink_1UmbKuRXDnnSs6XNev6HzyQY` |

フラグ類（`RTB_TERMS_APPROVED`／`RTB_CHECKOUT_ENABLED`／`RTB_WEBHOOK_ENABLED`／`RTB_WEBHOOK_READY`／`RTB_DATA_ENABLED`／各 `RTB_*_OPEN`）と秘密情報（`RTB_STRIPE_SECRET_KEY`／`RTB_STRIPE_WEBHOOK_SECRET`／`RTB_SUPABASE_URL`／`RTB_SUPABASE_PUBLISHABLE_KEY`／`RTB_SUPABASE_SECRET_KEY`）は上記の残り手作業の順番どおりに設定する。

### 2026-12-19 Webhook配信エラー通知の診断

- 通知の対象は **RTBのエンドポイントではない**（RTB用エンドポイントはStripe側に未作成＝上記4のとおり）。
- 失敗していたのは `we_1UnCLqRXDnnSs6XNjVjTaI1d`（`https://riotbasketballacademy.com/api/commerce/rizehope-united-webhook`、同ドメインで唯一 enabled なエンドポイント）。2026-12-16 14:37:57 UTC 以降96回すべてHTTP 503、Stripeは2026-12-25 14:37:57 UTC で配信停止予定。
- 原因：本番ルートが staged（署名シークレット等の環境が本番で未充足）で全イベントに503を返すため。エンドポイントは `checkout.session.completed` 等を購読しており、無関係な決済イベントでも失敗が積み上がる。
- 対処（本番側の判断）：(a) 当該ルートの本番環境を充足して200を返すようにするか、(b) 2026-12-25の自動停止前にダッシュボード Developers → Webhooks で当該エンドポイントを無効化する（イベントは後からダッシュボードで再送可能）。このRCブランチには当該ルートのコードが含まれないため、コード側での修正対象ではない。

## 公開前チェック

1. プレビュー環境に全変数を設定し、`/ja/rtb/membership` で対象プランが「受付中」表示になり、`/ja/rtb/payment?plan=` に契約条件と決済ボタンが出ること（1件でも設定が違うと該当プランは先行登録表示のままになる＝正常な fail-closed）。
2. Stripeテストモード相当の確認は本番リンクでは行わない。金額・metadata・同意設定はダッシュボードと上記の実照合結果で確認する。実課金は代表承認がある場合のみ。
3. 既存会員・既存契約に影響がないこと（既存の先行登録・契約は維持され、再決済を求めない表示であること）。
