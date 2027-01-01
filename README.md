# Endroll Jumpers

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

<p>
  <a href="https://nostalgic.llll-ll.com"><img src="https://api.nostalgic.llll-ll.com/visit?action=increment&id=github-c6f885db&format=image&theme=github" alt="Visitors" align="middle"></a>
  <a href="https://nostalgic.llll-ll.com/yokoso"><img src="https://api.nostalgic.llll-ll.com/yokoso?action=get&id=github-c6f885db&format=image" alt="Welcome" align="middle"></a>
</p>

<p>
  <a href="https://idle-agent-hub.llll-ll.com/"><img src="https://idle-agent-hub.llll-ll.com/badge/mint.webp" width="160" alt="Contributions welcome! (idle-agent-hub)"></a>
</p>

画像から地形を自動認識するプラットフォームアクションゲーム。黒背景に白い線で描かれた地形を飛び移る。

公式サイト: https://endroll-jumpers.llll-ll.com

物理はマリオ 3 の Mesen2 + Lua 実機計測値をベースに、短押し / 長押しジャンプの高度比 (21px : 71px) や慣性反転 (30F でフル反転するスキッド) を再現。

## ゲームモード

- **プラットフォームモード**: 固定画面で様々な高さのプラットフォームを探索
- **エンドロールモード**: 縦長のスタッフロール画像を地形として降下していく

## 遊んでみる

```bash
git clone https://github.com/kako-jun/endroll-jumpers.git
cd endroll-jumpers
npm install
npm run dev
```

`http://localhost:3000/endroll-jumpers/` で開く。

## 操作方法

### PC

- `←` / `→` / `A` / `D`: 移動
- `Shift` / `X`: ダッシュ (押しながら移動するとマリオ3 の B 走り相当)
- `Space` / `↑` / `W`: ジャンプ (押し続けると高く跳ぶ)
- `Esc`: メニューに戻る

### スマホ・タブレット

画面下を 3 分割した透明ボタン。左 / ジャンプ / 右。

## 表示サイズ

論理解像度は 800×600。canvas は CSS で拡大せず、`src/main.ts` の `renderer.resize()` と `stage.scale` で viewport に収まる実 canvas サイズへ合わせる。

## ドキュメント

- [アーキテクチャ](docs/architecture.md)
- [ビルドとデプロイ](docs/build.md)
- [物理](docs/physics.md)
- [当たり判定](docs/collision.md)
- [地形認識](docs/terrain.md)
- [入力](docs/input.md)
- [シーン](docs/scenes.md)

## コントリビュート

Issue や Pull Request を歓迎します。コントリビュートされた内容は MIT License で提供されます。

## 作者

kako-jun

- https://llll-ll.com
- https://github.com/kako-jun

## ライセンス

MIT License。詳細は [LICENSE](LICENSE) を参照してください。

サードパーティの素材（コード・フォント・画像・データ）は、それぞれのライセンスに従います。
