# セットアップ詳細手順（Instagram Graph API / Gemini）

このエージェントを動かすために必要な「IG_USER_ID」「IG_ACCESS_TOKEN」「GEMINI_API_KEY」の
取得手順です。所要 30〜60分程度。

---

## 1. 前提：アカウントの準備

1. 自社IGアカウント（@kamata_reha）を **プロアカウント**（ビジネス推奨）に切り替え
   - Instagramアプリ → 設定 → アカウントの種類とツール → プロアカウントに切り替え
2. **Facebookページ**を用意し、上記IGアカウントと**連携**
   - Facebookページの設定 → リンク済みアカウント → Instagram で連携
   - ※ Business Discovery（競合の公開データ取得）にはこの連携が必須

---

## 2. Meta アプリの作成とトークン取得

### 2-1. アプリを作る
1. <https://developers.facebook.com/> にログイン →「マイアプリ」→「アプリを作成」
2. ユースケースは「**その他**」→ タイプ「**ビジネス**」を選択
3. アプリ名などを入力して作成

### 2-2. Graph API Explorer でトークンを取得（まず動作確認用）
1. <https://developers.facebook.com/tools/explorer/> を開く
2. 右上で作成したアプリを選択
3. 「User or Page」→ **User Token**、「Add a Permission」で以下を付与:
   - `instagram_basic`
   - `pages_show_list`
   - `pages_read_engagement`
   - `business_management`
   - `instagram_manage_insights`（自社インサイトを使う場合）
4. 「Generate Access Token」→ Facebookログイン＆権限を許可
5. これで**短期トークン**が得られます（約1〜2時間で失効。次項で長期化）

### 2-3. 自社の IG_USER_ID を調べる
Graph API Explorer で順に叩きます（GETメソッド）:

1. `me/accounts` → 連携中のFacebookページ一覧。対象ページの `id`（=page_id）を控える
2. `{page_id}?fields=instagram_business_account` → 返ってくる
   `instagram_business_account.id` が **IG_USER_ID**

確認:
```
{IG_USER_ID}?fields=username,followers_count
```
で @kamata_reha とフォロワー数が返ればOK。

### 2-4. 長期アクセストークンに変換（約60日有効）
短期トークンを長期トークンに交換します。ブラウザで以下URLを開く
（`{app-id}` `{app-secret}` `{short-token}` を置換）:

```
https://graph.facebook.com/v21.0/oauth/access_token?grant_type=fb_exchange_token&client_id={app-id}&client_secret={app-secret}&fb_exchange_token={short-token}
```

- `app-id` / `app-secret`: アプリの「設定 > ベーシック」
- 返ってきた `access_token` が **長期トークン** → これを `IG_ACCESS_TOKEN` に使用

> 長期トークンも約60日で失効します。失効前に同じ手順で再発行するか、
> システムユーザートークン（無期限）を Meta Business Suite で発行する運用も可能です。

---

## 3. Gemini APIキーの取得

1. <https://aistudio.google.com/apikey> を開く（Googleアカウントでログイン）
2. 「Create API key」でキーを発行
3. このキーを `GEMINI_API_KEY` に設定

無料枠の範囲・モデル名（`Config.gs` の `CONFIG.GEMINI_MODEL`）は適宜調整してください。

---

## 4. スクリプトプロパティに登録

Apps Script エディタ → プロジェクトの設定 ⚙️ → スクリプト プロパティ:

| キー | 値 |
|------|----|
| `IG_USER_ID` | 2-3 で調べた数値ID |
| `IG_ACCESS_TOKEN` | 2-4 の長期トークン |
| `GEMINI_API_KEY` | 3 のAPIキー |
| `SPREADSHEET_ID` | （任意）既存シートを使う場合のID |

登録後、`setup` を実行して接続テスト（ログに ✅ が出ればOK）。

---

## 5. トークン失効時の対応

実行ログ（スプレッドシート「実行ログ」シート）に
`Graph API エラー ... code=190` 等が出たらトークン失効のサインです。
2-2 〜 2-4 を再実行して `IG_ACCESS_TOKEN` を更新してください。

カレンダー等に「55日ごとにトークン更新」のリマインドを入れておくと安全です。

---

## トラブルシューティング

| 症状 | 原因・対処 |
|------|-----------|
| 競合の `business_discovery` が空/エラー | 相手が個人アカウント、またはユーザー名の打ち間違い。プロアカウントのみ取得可。 |
| `(#10) Application does not have permission` | 権限スコープ不足。2-2 の権限を再付与しトークン再発行。 |
| `code=190` | トークン失効。再発行（第5節）。 |
| Gemini が JSON以外を返す | `Analyzer.gs` はフォールバックで生テキストをセル格納します。モデル変更も検討。 |
