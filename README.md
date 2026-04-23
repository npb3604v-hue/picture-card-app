# 絵カード訓練アプリ（picture-card-app）

失語症患者向けのオンライン診療で、言語聴覚士（ST）が使う **語彙カード処方アプリ**。
患者ごとにカスタマイズされた語彙セットを即時に提示し、反応を記録する MVP。

## 技術スタック
- Vite + React 18
- React Router v7（クライアントルーティング）
- localStorage（MVP永続化、将来 IndexedDB に移行）
- BIZ UDPGothic（画面共有時の視認性）

## MVP の主要機能（実装済み ✅）
- **患者管理**: 名前・年代・職業・家族構成・趣味・業務シーン・メモを登録／編集／削除
- **語彙カテゴリ**: 日常（daily）／教師（teacher）／管理職・事務職（manager）の 3 カテゴリ、重ねがけ選択可
- **カードセット生成**: 患者の職業タグ優先で並べ替え、ランダム抽出
- **セッション実施**: 1枚ずつ絵カード提示、反応時間計測（performance.now）、〇 / △ / × / スキップ記録
- **セッション結果**: 正答率、判定内訳、平均反応時間、所要時間、トライアル詳細
- **フリー練習モード**: 患者紐づけ・記録なしのレガシー練習（`/practice`）
- **拡張ポイント（抽象クラス済み）**:
  - `ImageGenerationProvider` — 画像生成API差し込み口（デフォルトはプレースホルダ）
  - `AIRecommendationProvider` — AIカードセット推奨の差し込み口（デフォルトはローカルヒューリスティック）

## 画面一覧（ルート）
| パス | ページ | 用途 |
|------|--------|------|
| `/` | HomePage | 患者一覧・新規登録・フリー練習への導線 |
| `/patients/new` | PatientEditPage | 新規患者登録 |
| `/patients/:id/edit` | PatientEditPage | 患者情報編集 |
| `/patients/:id` | PatientDetailPage | 患者詳細・過去セッション一覧 |
| `/session/setup/:patientId` | SessionSetupPage | カテゴリ選択・出題数・モード設定 |
| `/session/play/:sessionId` | SessionPlayPage | 実施中（1枚ずつ提示・記録） |
| `/session/result/:sessionId` | SessionResultPage | 結果サマリ＋トライアル詳細 |
| `/practice` | PracticePage | フリー練習（記録なし） |

## ディレクトリ構成
```
src/
├── App.jsx                 # Router
├── main.jsx                # BrowserRouter エントリ
├── components/
│   ├── Card.jsx / .css     # 絵カード（表↔裏フリップ、番号ラベル）
│   ├── CardGrid.jsx        # カードレイアウト
│   ├── Controls.jsx        # フリー練習用コントロール
│   ├── Header.jsx          # 共通ヘッダー
│   ├── PatientForm.jsx     # 患者フォーム
│   └── TrialPanel.jsx      # ST操作パネル（開始／〇△×／スキップ）
├── data/
│   ├── words.js            # レガシー語彙（フリー練習用）
│   └── vocabulary/
│       ├── daily.js        # 日常（約40語）
│       ├── teacher.js      # 教師（約25語）
│       ├── manager.js      # 管理職・事務職（約24語）
│       └── index.js        # マージ・ヘルパー
├── lib/
│   ├── storage.js          # localStorage CRUD
│   ├── cardSet.js          # カードセット生成ロジック
│   └── providers/
│       ├── imageGen.js     # 画像生成プロバイダ（抽象クラス）
│       └── aiRecommend.js  # AI推奨プロバイダ（抽象クラス）
└── pages/                  # 上記ルートに対応
```

## データ構造（localStorage）

プレフィックス: `picture-card:`

| キー | 内容 |
|------|------|
| `patients` | 患者マスタ |
| `sessions` | セッション（開始・終了時刻、モード、カードセットID） |
| `trial-results` | トライアル結果（反応時間・判定） |
| `card-sets` | セッションで使ったカードセット |
| `ai-recommendation-logs` | AI推奨ログ（将来用） |

## セットアップ
```bash
cd "/Users/hatanakayuudai/Desktop/cursor-obsidian/オンラインST/picture-card-app"
npm install
npm run dev
```
ブラウザで http://localhost:5173 を開く。

## 画像の追加方法
語彙ID（`src/data/vocabulary/*.js` の `id`）に対応する画像を `public/cards/<id>.png` に配置。
未配置のものはプレースホルダ表示。

## 未実装・将来対応 ⏸
- 語彙50語ずつのフル版リスト（現状は構造確認用のスターター）
- 初期評価モード（train/eval フラグは保持、評価特有のスコアリング未実装）
- 画像生成APIの実接続（OpenAI Images など）
- AIカードセット推奨の本実装（LLM呼び出し）
- 聴理解モード（複数枚から1枚を選ばせるタスク）
- 書称評価 UI
- 自動難易度調整（正答率ベース）
- PWA対応・オフライン運用
- IndexedDB 移行（localStorage 肥大化対策）
- 認証・複数ST共有（現状は単一ブラウザのみ）
- デプロイ手順（Firebase Hosting などは未整備）

## 設計メモ
- **Card.jsx** は後方互換のため `word`（文字列）と `display={main,reading}`（オブジェクト）の両方を受け付ける
- **Provider パターン** を使い、画像生成・AI推奨を後から差し替えやすくしている
- **反応時間** は `performance.now()` ベース、〇（正答）のみ平均に算入
