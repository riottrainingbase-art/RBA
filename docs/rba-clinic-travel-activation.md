# RBA Clinic Route Optimizer — 開発・運用開始手順

本書は公開可能な構成説明であり、実顧客情報、施設の非公開住所、APIキー、運用秘密を記載しない。

## 現行の入口・権限
- /ja/my-homecourt/app/command-center/travel （既存代表専用COMMAND CENTERのリンク）
- RBA_COMMAND_CENTER_ENABLED、RBA_COMMAND_CENTER_OWNER_UUID、Supabaseサーバー認証、profiles.role=admin の全条件。未認証、他の会員、役割不一致は遮断。
- 既存 RBA_COMMAND_CENTER_JOTFORM_READ_KEY と RBA_COMMAND_CENTER_JOTFORM_USERNAME は読み取り専用。所有者を照合。対象3フォームの質問ラベルと所有者・回答原本を本番で読取検証する。
- 共通 events の slug、starts_at、ends_at、status を読み取り、認可済みの参照台帳の値と一致するもののみ利用。既存Google Calendar/Gmail監査は別に維持。イベントDBが全Google Calendar予定を網羅するとはみなさない。

## 設定（実値は既存秘密管理環境に限定）
| 変数 | 目的 | 不足時 |
|---|---|---|
| RBA_CLINIC_TRAVEL_REGISTRY_JSON | 公開確認済みの活動拠点、公共会場、団体別名、確定イベントと担当者の対応 | 距離未確認 |
| RBA_CLINIC_TRAVEL_PLANNING_COACH_ID | 新規相談の比較対象となる担当者ID | 担当要確認 |
| RBA_CLINIC_TRAVEL_BUFFER_MINUTES | 撤収・移動外の睡眠・休息・準備等に必要な承認済み合計分（正の整数、2880分以下） | 時間余裕は未確認 |
| RBA_CLINIC_TRAVEL_EVIDENCE_JSON | 利用条件上保存可能な検証済み道路経路資料（7日以内） | 道路距離と時間は未確認 |
| RBA_CLINIC_TRAVEL_KM_PER_LITRE / RBA_CLINIC_TRAVEL_YEN_PER_LITRE | 確認済み燃費・燃料単価 | 燃料費未確認 |
| RBA_CLINIC_TRAVEL_GOOGLE_ROUTES_KEY | オプションのRoutes APIキー（サーバー限定） | API不使用 |
| RBA_CLINIC_TRAVEL_PAID_ROUTING_APPROVED / RBA_CLINIC_TRAVEL_PROVIDER_QUOTA_CONFIRMED | 費用・プロバイダーの実効クォータ承認後のみ両方true | API不使用 |
| RBA_CLINIC_TRAVEL_ROUTE_REQUEST_LIMIT | 1表示あたり1〜12区間 | API不使用 |

有料APIは既定で無効。ページを閲覧すると、承認・キー・クォータ・上限の全条件が成立する場合に限り追加経路を照会する。リンクの事前読込は無効化。1表示の上限だけでは月間総費用を制限できないため、プロバイダー側の適切なクォータ・請求監視を別途設定し、承認前に有効化しない。Google Routesの交通非考慮ルートは実走時刻を保証しない。レスポンスを永続化しない。鉄道・航空・海路は既存監査で検証。

## 参照台帳のデータ契約
以下は構造の例であり、架空の値を本番へ投入しない。

- places: id, kind (venue/team-base/municipality), label, lat, lng, source (公式公開根拠URL), checkedAt (RFC3339), publicVerified=true, driveGroup (確認済み陸路グループ、未確認なら省略)。自宅住所・個人連絡先・未成年情報は登録禁止。市区町村中心点は参考値。都道府県だけを精密座標にしない。
- aliases: kind (team/municipality), value (表記ゆれを含む確認済みの正式な組織名又は都道府県＋市区町村), placeId。同名の他チームと区別できない場合は登録せず確認。正式な団体拠点の根拠と申込の照合を完了してから設定。
- events: key (既存イベント正規ID), databaseSlug (実在イベントslug), placeId, coachId (同一担当者を識別する非個人名のID), start/end (RFC3339、時刻あり), expectedState (開催の有効状態を原本で確認), source, checkedAt。中止、候補、全日表示だけの予定は確定値にしない。同一DBイベントの重複対応禁止。
- evidence: 配列。from/to (場所ID), mode=driving, km, minutes, source, checkedAt。方向、取得条件、最新性を保持。Google Maps等のデータ保存条件に従い、無断永続保存なし。出典と日時が異なる経路の増分比較は保留。

## 申込フォームの現状
- 開催依頼: 都道府県・地域、候補日（複数選択対応）。
- RIZEHOPE国内チーム: 所在地都道府県のみ。公開チーム拠点の厳密照合がなければ距離は未確認。
- 千葉育成リーグ: 所在地欄なし。公式チーム拠点の厳密照合がなければ距離は未確認。
- 改修候補: 成人の団体代表向け任意「活動拠点の都道府県・市区町村（任意）」欄。開催・参加確定や決済・同意条件は変更しない。個人宅住所・未成年情報不要。現行フォームIDと回答保持。フォームの変更は個別承認、公開表示と既存回答の読戻し後。

## 本番前の検証
1. 既存代表権限と未認証・非代表・非adminへの遮断、ルートが検索非掲載であることを検証。
2. 原本の全ページ取得、申込と確定状態の区別、位置情報の公開根拠と現行の会場・担当・時刻を確認。
3. 外部APIを無効のまま、確認済み直線距離、時間重複、未確認、候補日順序、燃料費と総費用の区別を実機検査。
4. 有料APIの明示承認が得られた場合だけ、プロバイダー側のクォータ、鍵制限、予算・契約、方向・距離・取得時点、実際のリクエスト量を検証。承認なしに本番通信しない。
5. 地図で検証できない移動や県・市のみの回答は確認待ち。既存日次予定監査のGoogle Calendar/Gmail情報と一致しない候補は確約しない。
6. 最新headのCI・既存回帰・代表承認後のみ本番公開。公開前にフォーム送信や本番決済をテストしない。
