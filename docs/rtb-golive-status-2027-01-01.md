# RTB 月額プラン販売開始 — 実態棚卸しと実行手順（2027-01-01）

`docs/rtb-selling-release.md`（2026-12-04準備）の手順に対する、2027-01-01時点の実照合結果と残作業の順序。
本番 `/ja/rtb/membership` は5プランとも「先行案内」のまま（決済ボタンなし）。コードは完成しており fail-closed が正常に働いている。開かない理由は以下の未設定が複数同時に存在するため。

## 実照合で確認した未設定（2027-01-01）

| # | 項目 | 状態 | 確認方法 |
|---|---|---|---|
| 1 | Stripeアカウント利用規約URL（business_profile.terms_of_service_url） | 未設定（None） | Stripe API読み取り |
| 2 | RTB月額5リンクの consent_collection.terms_of_service | 5本とも null（metadata・金額・active は正常） | Stripe API読み取り |
| 3 | Vercel env `RTB_STRIPE_SECRET_KEY` | 未登録 | プロジェクト環境変数 全77件照合（隠し0件） |
| 4 | Vercel env `RTB_STRIPE_WEBHOOK_SECRET` | 未登録 | 同上 |
| 5 | Vercel env `RTB_APPROVED_CANCELLATION_TEXT` / `RTB_APPROVED_SERVICE_START_TEXT` | 未登録 | 同上 |
| 6 | Vercel env `RTB_SUPABASE_SERVICE_ROLE_KEY` | 未登録 | 同上 |
| 7 | Vercel env プラン別 `RTB_*_PAYMENT_LINK_ID`（5件） | 未登録（PRICE_ID・OPEN は登録済み） | 同上 |
| 8 | Stripe Webhook エンドポイント `/api/rtb/stripe/webhook` | 未作成 | LINKS.md記録＋env 4 の不在と整合 |

`approvedRtbTerms()` は 4・5 の時点で必ず null を返す。つまり現状はフラグ類（TERMS_APPROVED 等、登録済み）の値によらず開かない。

## 実行手順（GO後・この順序で）

1. **【西尾のみ】Stripeダッシュボード**：Settings → Business details（公開情報）→ Terms of service URL に `https://riotbasketballacademy.com/ja/rtb/terms` を設定する（手順書 付録E 西1 のとおり代表のみの操作）。
2. **Stripe API**：5リンク（plink_1UmbKp…BASE／1UmbKq…PERFORMANCE／1UmbKr…月2回／1UmbKt…月4回／1UmbKu…月8回）に `consent_collection.terms_of_service=required` を設定し、読み戻して確認する（1 の後にのみ設定可能）。
3. **Stripeダッシュボード**：Webhook エンドポイント `https://riotbasketballacademy.com/api/rtb/stripe/webhook` を作成し、署名シークレット（whsec_…）を取得する。
4. **Vercel env（production＋preview）**：不足分を登録する。
   - `RTB_STRIPE_SECRET_KEY`（live・サーバー専用）
   - `RTB_STRIPE_WEBHOOK_SECRET`（3 の値）
   - `RTB_SUPABASE_SERVICE_ROLE_KEY`（RTB専用Supabaseの sb_secret_…）
   - `RTB_APPROVED_CANCELLATION_TEXT` / `RTB_APPROVED_SERVICE_START_TEXT`（承認済み文言）
   - `RTB_BASE_PAYMENT_LINK_ID=plink_1UmbKpRXDnnSs6XNLWncNger`、`RTB_PERFORMANCE_PAYMENT_LINK_ID=plink_1UmbKqRXDnnSs6XNyT6txfZ6`、`RTB_ATHLETE_2_PAYMENT_LINK_ID=plink_1UmbKrRXDnnSs6XN3RwmN0BS`、`RTB_ATHLETE_4_PAYMENT_LINK_ID=plink_1UmbKtRXDnnSs6XNb6zo2IgQ`、`RTB_ATHLETE_8_PAYMENT_LINK_ID=plink_1UmbKuRXDnnSs6XNev6HzyQY`
5. **疎通確認**：テストイベントで Webhook の署名検証と台帳記録を確認してから `RTB_WEBHOOK_READY=true` を確定する（現行の登録値が正であることもここで担保）。
6. **プレビュー確認**：`/ja/rtb/membership` で5プランが「受付中」になり、`/ja/rtb/payment?plan=` に契約条件と決済ボタンが出ることを確認（1件でも不一致なら該当プランは先行案内のまま＝正常）。
7. **本番反映**：通常のリリース手順（preview-rba → promote）。実課金テストは代表承認がある場合のみ。

## 注意
- サイトコード側で照合を迂回してリンクを直書きすることは、正本レジストリ（lib/monthly-payment-links.ts）の規約で禁止。本手順の実行が唯一の開け方。
- 既存の先行登録・契約には影響しない。
- 新春S&Cページ（/ja/events/shinshun-sc-clinic-2027）には少人数S&C 月2回リンクへの直接リンクが既にある（2027-01-01本番確認）。本手順の完了後は membership 側と表示が揃う。
