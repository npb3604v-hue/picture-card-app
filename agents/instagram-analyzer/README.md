# Instagram 運用方針・競合分析エージェント

職場の Instagram アカウント（[@kamata_reha](https://www.instagram.com/kamata_reha)）の
**運用方針の分析**と、それに沿った**競合アカウントの分析**を行い、結果を
**Google スプレッドシート**にまとめる定期実行エージェントです。

- 実行基盤: **Google Apps Script (GAS)** ＋ 時間トリガー（毎週自動実行）
- データ取得: **Instagram Graph API**（自社＝プロフィール/投稿、競合＝Business Discovery）
- 分析: **Gemini API**（運用方針の言語化・競合比較・改善提案）
- 出力: **Google スプレッドシート**（方針/競合/生データ/実行ログをシート分割）

> サーバー不要・無料枠で運用できます。コードは Google クラウド上の Apps Script で動くため、
> このリポジトリにはソースとセットアップ手順を置いています。

---

## 全体の流れ

```
[時間トリガー(毎週)]
      │
      ▼
  runAnalysis()
      │
      ├─ Instagram Graph API ──▶ 自社プロフィール＋投稿
      │                          競合（business_discovery）
      │
      ├─ 定量集計（平均いいね/エンゲージ率/投稿頻度）
      │
      ├─ Gemini ──▶ 自社「運用方針」の言語化＋改善提案
      │             競合比較（学べる施策・差別化ポイント）
      │
      └─ スプレッドシートへ追記
           ├─ 自社方針分析
           ├─ 競合分析
           ├─ 生データ_自社投稿
           └─ 実行ログ
```

## ファイル構成

| ファイル | 役割 |
|----------|------|
| `Config.gs` | 設定・スクリプトプロパティ取得 |
| `InstagramApi.gs` | Instagram Graph API ラッパー（自社・競合） |
| `GeminiApi.gs` | Gemini API ラッパー |
| `Analyzer.gs` | 定量集計＋Geminiプロンプト（方針/競合分析） |
| `SheetWriter.gs` | スプレッドシートの初期化・書き込み |
| `Main.gs` | エントリポイント `runAnalysis` / `setup` / トリガー設置 |
| `appsscript.json` | GASマニフェスト（タイムゾーン・スコープ） |
| `docs/SETUP_ja.md` | Meta アプリ作成・トークン取得の詳細手順 |

---

## クイックスタート

### 0. 前提
- 自社IGアカウントが **プロアカウント（ビジネス or クリエイター）** であること
- そのIGアカウントが **Facebookページと連携** していること
  （Business Discovery で競合の公開データを取得するために必須）

詳細は [`docs/SETUP_ja.md`](docs/SETUP_ja.md) を参照。

### 1. Apps Script プロジェクトを作る
**方法A: コピペ（簡単）**
1. <https://script.google.com> で「新しいプロジェクト」を作成
2. 本フォルダの各 `*.gs` を、エディタに同名ファイルとして作成して中身を貼り付け
3. プロジェクトの設定 ⚙️ →「`appsscript.json` マニフェスト ファイルをエディタで表示する」をON
   → `appsscript.json` の中身を貼り付け

**方法B: clasp（CLI）**
```bash
npm install -g @google/clasp
clasp login
cd agents/instagram-analyzer
cp .clasp.json.example .clasp.json   # scriptId を自分のものに書き換え
clasp push
```

### 2. スクリプトプロパティを設定
プロジェクトの設定 ⚙️ → スクリプト プロパティ で以下を追加（[`docs/SETUP_ja.md`](docs/SETUP_ja.md) に取得方法）:

| キー | 値 |
|------|----|
| `IG_ACCESS_TOKEN` | Instagram Graph API の長期アクセストークン |
| `IG_USER_ID` | 自社IGビジネスアカウントのID（数値） |
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) のAPIキー |
| `SPREADSHEET_ID` | （任意）出力先シートID。未設定なら自動で新規作成 |

### 3. 初期化＆接続テスト
エディタで `setup` を選んで実行（初回はGoogleの認可を承認）。
ログにスプレッドシートURL・Instagram/Gemini の接続結果が出ます。

### 4. 競合を登録
作成された「**競合リスト設定**」シートのA列に、競合アカウントのユーザー名（@なし）を
1行ずつ入力。

### 5. 手動実行で確認 → 定期実行を有効化
- `runAnalysis` を実行して各シートに結果が入るか確認
- 問題なければ `installWeeklyTrigger` を実行（毎週月曜8時台に自動実行）

実行タイミングは `Config.gs` の `CONFIG.TRIGGER` で変更できます。

---

## 注意・制約
- **Business Discovery** は相手が **プロアカウント** の場合のみ公開データを返します（非公開/個人は不可）。
  ストーリーズやインサイト（リーチ等）は他社分は取得できません（自社のみ可）。
- アクセストークンは**長期トークンでも約60日で失効**します。更新方法は `docs/SETUP_ja.md` 参照。
- Meta / Gemini の利用規約・各APIのレート制限の範囲内で利用してください。
- 取得・分析は**公開情報**に限定し、スクレイピング等の規約違反手段は使いません。
