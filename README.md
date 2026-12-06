# TARKOV KEYBINDS

Escape from Tarkovの操作設定を編集・保存・共有する、日本語対応の静的Webアプリです。React + Vite + shadcn/uiベースのButton / Dialog（Radix UI）、Tailwind CSS、Lucideで構成しています。角丸は基本的にrounded-noneです。

## 起動

```sh
npm ci
npm run dev
```

## GitHub Pagesへの公開

1. このフォルダーの内容をGitHubリポジトリの `main` ブランチに配置します。
2. リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にします。
3. **Actions → Deploy to GitHub Pages → Run workflow** を実行します。以降はmainへのpushで自動公開されます。

`npm run build` で `dist/` に静的ファイルを出力します。Viteのbaseは `./` のため、GitHub Pagesのリポジトリ配下でも動作します。サーバー・APIキー・データベースは不要です。

## 機能

- 添付画像をもとにした85アクション。これは公式初期設定ではなく、画像参照のプリセットです。
- メイン・サブキーの編集。キー入力、修飾キー、マウスボタン、ホイールに対応。
- 複数キーを押したままにして組み合わせを入力できます。直接入力では `R + Mouse3` の形式を使います。Escは編集キャンセルです。
- ゲーム画面で変更可能な操作について、押す・離す・長押し・ダブルタップを設定。
- 検索・カテゴリ・変更済み・キーボード表示で絞り込み。
- 同じキーの組み合わせと押し方による重複候補を検出。ゲームで併用できる操作もあるため候補表示です。
- プロフィール切り替え・新規作成・名前の変更。
- localStorageへの自動保存。ブラウザデータを削除すると消えるため、JSON書き出しでバックアップ可能。
- 感度・反転設定。
- 設定を圧縮したURLフラグメントによる共有。共有後の編集は既存のURLに反映されません。
- JSONインポート・エクスポート（本ツール独自形式）。ゲームへの直接インポートはできません。

URLを受け取った人は、その時点の設定を自分のブラウザに読み込めます。設定をゲームへ反映する際は、ゲーム内設定画面で手動で変更してください。外部フォントはGoogle Fontsを利用していますが、取得できない場合はシステムフォントで動作します。

## 検証

```sh
npm run build
# Chromiumが /usr/bin/chromium にある環境で、別端末から npm run dev を実行した上で:
node work/verify.mjs
```

編集、複合キー、直接入力、自動保存、共有URLの別ブラウザへの読み込み、検索、感度、リセット、390px幅の表示とナビゲーションをPlaywrightで確認しています。

非公式のファンツールです。Battlestate Gamesとの提携関係はありません。
