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


## 配布時の確認事項

- 自作の作品、または利用条件を確認した作品を変換してください。作品に含まれる画像・音声・フォントなどの権利と、ツールのライセンスは別です。
- 出力に含まれる著作権表示、ソースの案内、ライセンスファイルを残してください。HTML を圧縮・編集する場合もご注意ください。
- 作品IDで読み込む場合は TurboWarp の中継サービスを利用し、Scratch から作品を取得します。指定URL、拡張機能、クラウド変数、アプリ用の追加ファイルなども外部通信を伴う場合があります。
- [Scratch の商標ガイドライン](https://mitscratch.freshdesk.com/en/support/solutions/articles/4000232107-scratch-trademark-guidelines) と [MPL 2.0](https://www.mozilla.org/en-US/MPL/2.0/) を参照してください。

### リリース作業

src/packager/brand.js の RELEASE を更新し、その版のソースを docs/Game-Packager-source-v版番号.zip に保存します。過去の出力から参照される版別 ZIP は保持してください。公開前に変換済み HTML のライセンス表示とリンク先を確認します。

### v1.0.2

- 単体配布用 HTML にビルド時のライセンス注記を埋め込み、変換したゲームにも実行環境の注記を引き継ぎます。
- 新規設定とホームからの一括変換ではクラウド変数を端末内に保存します。別端末と共有するゲームでは、変換前にオンライン共有を選択してください。既存の設定を読み込む場合は共有先を確認してください。他の外部通信を遮断する機能ではありません。
- 一括変換の設定変更時に完了件数をリセットし、再変換できるようにしました。

### v1.0.3

通常変換と一括変換で、緑の旗・停止・一時停止・フルスクリーンを初期設定で表示します。ホームからの一括変換では「ゲーム画面の操作ボタン」で個別に変更できます。詳細設定からの一括変換は現在の作品の設定を引き継ぎます。

### v1.1.0

通常変換と一括変換の出力形式に、次の2種類を追加しました。

- HTML（描画互換版）は WebGL を使わず Canvas 2D で描画します。画像効果、動画、当たり判定、WebGL 専用の拡張機能などは通常版と動作が異なる場合があります。
- Windows EXE（描画互換版）は Windows x64 用の署名なし実行ファイルです。.NET Framework と WebView2 Runtime が必要です。WARP を使用し、起動時に WebGL を取得できない場合は Canvas 2D に切り替えます。

Windows ホストを再生成するには Microsoft.Web.WebView2 1.0.4258.31 の NuGet パッケージを展開し、Windows で次のコマンドを実行してから本体をビルドします。ライセンスと注記は src/windows 内を参照してください。

    ./src/windows/build.ps1 -Sdk <展開先>

### v1.1.1

通常変換・一括変換とも、読み込み後にゲームを直接起動する設定が初期値です。手動開始にするには「直接起動」をオフにします。ブラウザーによっては最初の操作まで音が出ません。

通常出力には Joy-Con 操作バーを含めません。NS 作品では WebHID で許可済みの Joy-Con を起動時と再接続時に検出します。初回は PC 版 Chrome または Edge でゲームにフォーカスし、Alt＋L（左）と Alt＋R（右）で各機器を選択します。同じキーで解除できます。埋め込み先で HID の使用を制限している場合は接続できません。開発用ツールを明示的に有効にした場合は従来の手動接続バーと入力モニターを使用します。
