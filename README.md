# Game Packager

SB3・SB2・SB 形式の作品をブラウザーで HTML・ZIP・デスクトップアプリに変換できます。Kurikit の NS コントローラー拡張にも対応しています。

本ツールは独立した非公式プロジェクトです。Scratch Foundation や TurboWarp 開発チームの提供・公認を受けたものではありません。利用前に画面下部の「免責事項・ライセンス」をご確認ください。

## 使い方

[GitHub Pages 版](https://ecleaire.github.io/Game-Packager/) または [従来の Web 版](https://ns-packager.echo0607chiaki.chatgpt.site/) を開くか、docs/index.html を保存して Chrome または Edge で開きます。
複数作品は「一括変換」で選択し、「変換してZIP保存」を押します。アプリの出力には追加のダウンロードが必要な場合があります。

Joy-Con の接続には WebHID とブラウザーの許可が必要です。模擬入力で動作確認済みです。実機での動作は未検証です。

## 開発

Node.js と npm を用意して、以下を実行します。

```sh
npm ci --ignore-scripts
npm run build-standalone-prod
```

生成された dist/standalone.html を docs/index.html にコピーして配布します。GitHub Pages の公開元は main の /docs です。変更時は配布用ソース ZIP も更新してください。

## ライセンス

[TurboWarp Packager](https://github.com/TurboWarp/packager) 3.14.0 をベースにした改変版です。[MPL-2.0](LICENSE) および [上流の説明](UPSTREAM.md) を参照してください。Joy-Con 関連のライセンス表記は src/packager/joycon.js にあります。

