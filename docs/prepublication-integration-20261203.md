# RBA 統合公開前の最終レビュー（2026-12-03）

**判定：HOLD（未公開）。** この記録は実装・公開済みの証明ではない。PR #661 を最新の統合先と同期し、同一コミットの合格証跡を揃えるまで公開しない。

## 照合済みのGit情報

- 監査時の候補：`778a2027cb1afdd885ab165e8f9c39701791ff38`
- 統合先：`d2f592e20c9247f177e012a0624de21faff75ba5`
- 共通祖先：`d53a8443c1a76c5cf639da5030a1d9e0d9d7a3d3`
- 候補側の先行 20コミット／統合先側の先行 112コミット
- 共通祖先との三方向比較：候補側のみ 73ファイル、統合先側のみ 74ファイル、同一変更 3ファイル、双方異なる変更 19ファイル。
- 双方変更はGitの行単位コンフリクト確定数ではない。必ず最新基準で再計算する。

## 重要な決済保全

- **佐賀**：候補側には従来フォームへのリダイレクト処理が残る一方、統合先には定員、既存受付・決済照合、決済アカウント、早割、Webhook等のガードを備えたStripe Checkout APIがある。統合先の新機能を消さない。ページ・API・picker・migration・webhook・テストを一体で確認。フラグ・DB cutover・既存入金の確認なしで本番の即時決済を開放しない。旧リンクの停止や再開をこの改修で独断実施しない。
- **RIZEHOPE**：希望登録→資格・定員・条件確認→個別前金案内→正式承認・残金。一般クリニックと混同しない。海外は個別書面見積。
- **志津川**：合宿とRIZEHOPEの受付・料金を別管理。正式会場・施設了承・現行決済条件を最新承認記録で確認し、表示と受付を一致させる。
- **BACKBONE千葉**：統合先に追加された開催情報を落とさない。未確定料金・停止ゲートは維持。
- **RTB / MY HOME COURT**：統合先側だけの予約・決済・会員機能を保持。現行顧客、会員権限、契約、個人情報を保護。

## 双方変更19ファイルのレビュー台帳

| ファイル | 解消方針 |
| --- | --- |
| `.github/workflows/rba-release-qa.yml` | 双方の検証項目を保持。公開ゲートの削除・テストの弱体化禁止。 |
| `app/api/commerce/miyagi-united-checkout/route.ts` | 決済・受付の最新安全条件を優先。双方の仕様を照合し、手動・即時・停止の分岐を保持。 |
| `app/ja/events/shizugawa-united-2027/page.tsx` | 最新機能を保持した上で新デザイン・CTA・多言語・SEOを統合。 |
| `app/ja/events/shizugawa-united-2027/payment/page.tsx` | 決済・受付の最新安全条件を優先。双方の仕様を照合し、手動・即時・停止の分岐を保持。 |
| `app/ja/international/rizehope-japan-2027/page.tsx` | 企画台帳・最新募集条件を優先し、4言語と受付状態を一致させる。 |
| `app/ja/links/page.tsx` | 最新機能を保持した上で新デザイン・CTA・多言語・SEOを統合。 |
| `app/ja/saga/page.tsx` | 決済・受付の最新安全条件を優先。双方の仕様を照合し、手動・即時・停止の分岐を保持。 |
| `app/sitemap.ts` | 最新機能を保持した上で新デザイン・CTA・多言語・SEOを統合。 |
| `audit/browser-release/check.mjs` | 双方の検証項目を保持。公開ゲートの削除・テストの弱体化禁止。 |
| `components/japanese-calendar-data.ts` | 企画台帳・最新募集条件を優先し、4言語と受付状態を一致させる。 |
| `components/localized-home.tsx` | 最新機能を保持した上で新デザイン・CTA・多言語・SEOを統合。 |
| `components/localized-payments.tsx` | 最新機能を保持した上で新デザイン・CTA・多言語・SEOを統合。 |
| `components/opportunity-entry.module.css` | 最新機能を保持した上で新デザイン・CTA・多言語・SEOを統合。 |
| `components/opportunity-explorer.tsx` | 最新機能を保持した上で新デザイン・CTA・多言語・SEOを統合。 |
| `components/simple-japanese-home.tsx` | 最新機能を保持した上で新デザイン・CTA・多言語・SEOを統合。 |
| `components/united-miyagi.tsx` | 企画台帳・最新募集条件を優先し、4言語と受付状態を一致させる。 |
| `tests/saga-winter-earlybird.test.mjs` | 決済・受付の最新安全条件を優先。双方の仕様を照合し、手動・即時・停止の分岐を保持。 |
| `components/public-programme-catalogue.ts` | 企画台帳・最新募集条件を優先し、4言語と受付状態を一致させる。 |
| `components/rba-service-showcase.tsx` | 最新機能を保持した上で新デザイン・CTA・多言語・SEOを統合。 |

## 三層の公開判定

1. **静的構造**：全page定義を公開固定・動的・認証/申込/決済等に分類し、リンク・canonical・noindex・4言語の対応と料金・契約の一致を確認。未翻訳の関連案内は専用翻訳として数えない。既存URLは理由なく削除しない。
2. **匿名ローカル実画面**：全公開固定ページを1440px/390pxでGETのみ検証。重点ページはスクリーンショット。既存の320px/768px監査も維持。水平はみ出し、タイトル・言語、H1、重要CTA、内部アンカーを確認。動的・認証・決済ルート、クエリ別、外部リンクは別途検証対象として明記。実課金・フォーム送信・外部サービス呼び出しは行わない。
3. **統合版の機能確認**：TypeScript、ESLint、全既存テスト＋今回のテスト、Stripe/Squareの対象・料金・通貨・受付状態・既存入金照合、フォームの成功/失敗、Webhook冪等性、メール・会員権限、取消・返金を非課金の検証で確認。実際の外部画面は別途同意・承認条件に沿って確認。

### 合格証跡（最新コミットに紐付ける）
- 統合先を含むこと（behind=0）、未解決競合なし
- 全ページ台帳の件数・除外理由、すべての失敗の解消
- 全CIとローカルbuildの成功、端末別画面・リンク監査
- 動的ページ・会員・決済・問い合わせの個別検証記録
- 四言語の翻訳と契約条件の差分、未翻訳残件
- 一つの承認済みPreviewで最終実画面を確認、公開する場合は既存DEPLOYMENT.mdの一回Preview→同じartifactをpromoteするルールを維持
- 本番の変更・実決済・環境変数変更はこの準備には含まない

## 実行方法（開発環境）
```sh
git fetch origin feature/rba-global-4-phase2-integration-20261202
RBA_INTEGRATION_BASE=FETCH_HEAD node audit/prepublication/inventory.mjs
```
HOLDの場合は上書きで回避しない。新設のread-only GitHub Actionsワークフローは候補ブランチで棚卸しを行い、統合判定が通るまで全公開ページブラウザ監査を開始しない。既存のリリースQAを置換せず補完する。

## 統合レビュー追補

候補と統合先の双方を読んで、決済API・受付ガード・DB検証・BACKBONE・既存会員機能を統合先側から維持し、デザイン・多言語・SNS導線・追加テストを候補側から反映する。佐賀のmanual/direct/maintenanceを保持し、RIZEHOPEの旧即時前金を前提にしたテストは統合先の審査後個別案内仕様に合わせる。最新テストの合格前はHOLD。
