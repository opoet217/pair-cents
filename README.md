# Pair Cents｜親子おこづかいアプリ（GitHub Pages + Supabase + PWA / Capacitor）

保護者・高学年・低学年の 3 アプリを 1 つのプロジェクトに統合した構成です。

## ディレクトリ構成

- `index.html` — 3 アプリ選択ランチャー（Family ID 設定）
- `family.html` — 保護者管理アプリ（Pair Cents Family）
- `room.html` — 高学年アプリ（Pair Cents Room・長押し英語辞書付き）
- `junior.html` — 低学年アプリ（Pair Cents Junior）
- `css/common.css` — レスポンシブ外枠（PC では iPhone 枠表示、スマホ実機・PWA・アプリ化時は自動で全画面＋偽ステータスバー非表示）
- `css/{family,room,junior}.css` — 各アプリ専用スタイル
- `js/config.js` — Supabase 接続キー設定
- `js/db.js` — Supabase リアルタイム同期＋localStorage フォールバック層
- `js/{family,room,junior}.js` — 各アプリ本体ロジック
- `sql/schema.sql` / `sql/seed.sql` — PostgreSQL（Supabase）用テーブル定義＆初期データ
- `manifest.json` / `sw.js` — PWA（ホーム画面追加で全画面起動）設定
- `capacitor.config.json` — Android (`.apk`) / iOS ビルド用設定

## 1. GitHub Pages での公開

1. このフォルダの中身をそのまま GitHub リポジトリのルートにアップロードします。
2. リポジトリの **Settings → Pages** で Branch を `main` / `/ (root)` にして保存します。
3. 数分後に `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます。

## 2. Supabase（SQL データベース＆複数端末同期）の有効化

1. [Supabase](https://supabase.com) で無料プロジェクトを作成します。
2. **SQL Editor** を開き、`sql/schema.sql` → `sql/seed.sql` の順に貼り付けて **Run** を押します。
3. **Project Settings → API** から `Project URL` と `anon public` キーをコピーし、`js/config.js` に貼り付けて保存します。

> ※ `js/config.js` が空のままでもブラウザの `localStorage` で正常に動作します。

## 3. Android APK / iOS アプリとしてパッケージ化（Capacitor）

Node.js が入った PC で以下を実行すると、そのままネイティブプロジェクトを生成できます。

```bash
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npx cap add android
npx cap sync
npx cap open android
```

（iOS は Mac + Xcode 環境で `npx cap add ios && npx cap open ios` を実行）
