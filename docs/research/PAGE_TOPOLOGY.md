# SHIPS any Holiday Page — Page Topology

## デザイントークン（視覚から抽出）

### カラー
- `--bg`: #f5f4f0 (オフホワイト/クリーム)
- `--bg-grid`: 1px方眼グリッド、線色 ~#ddd9d3
- `--text`: #1a1a1a (チャコール)
- `--text-muted`: #666 (サブテキスト)
- `--accent`: #cc2a1e (レッド — "NO."ラベル、下線)
- `--sidebar-bg`: #d6d2cc (グレー)
- `--border`: #c8c4be

### タイポグラフィ
- 見出し: 縦長condensed serif（Playfair Display系 or Cormorant Garamond）
- ボディ: 小さなsans-serif日本語（Noto Sans JPまたはHiragino）
- ラベル: 細い大文字 letter-spacing広め

### スペーシング
- ページ全体: max-width ~1400px, padding 0 40px
- セクション間: 大きめ（80-120px）
- 右サイドバー幅: ~180px

---

## ページセクション構成（上から順）

### 1. KV / Hero（1画面高さ）
- **構造**: position:relative のフルビューポート
- **要素**:
  - グリッド背景 (CSS repeating-linear-gradient or SVG pattern)
  - "SHIPS any" ロゴ（上部中央）
  - 大きな縦長editorial見出し "HOLIDAY WISH LISTs"（中央）
  - "2025 / WINTER / ISSUE" ラベル（横並び、見出し下）
  - 丸型・有機的形クリップパスの写真（5枚、周囲に散らばる）
  - 括弧 `(` `)` 装飾SVG（見出し左右）
  - 右上: NO.1人物のwish listプレビュー（チェックボックス）
  - スクロールダウンヒント

- **インタラクション**: static（スクロールで次へ）

---

### 2. 人物セクション × N（NO.1, NO.2...）
各人物ごとに繰り返し。scroll-drivenでサイドバーが切り替わる。

**左カラム（~350px, sticky top）**:
- `NO.X` + 人物名 + `'S WISH LIST`（赤いstrike-through underline装飾）
- チェックボックス式 wish list items（✓ = checked / □ = unchecked）
- 2×3 サムネイルグリッド（商品・シーン写真）
- `ITEM Credit ↓` 展開ボタン（アコーディオン）

**中央カラム（flex:1）**:
- 大きな縦長エディトリアル写真（border-radius bottom corners）
- テキストインタビュー本文
- 追加写真（横長・縦長ミックス）

**右カラム（~180px, position:sticky）**:
- 人物プロフィールカード:
  - 役職ラベル（俳優、モデル等）
  - 人物名（大きく）
  - サムネイル写真
  - プロフィール文
  - Instagram リンク
  - STAFF クレジット（小さく）

---

### 3. 右サイドバーナビ（常時fixed/sticky）
- 縦書き "HOLIDAY WISH LISTs" ラベル
- 番号付きタブ（1, 2, 3...） → 人物名
- "INFORMATION" タブ
- "PAGE TOP" ボタン
- 背景: --sidebar-bg グレー

---

### 4. フッター
- 背景: --sidebar-bg グレー（サイドバーと同色）
- シンプル

---

## シュガーフラワーへの対応表

| SHIPS要素 | シュガーフラワー対応 |
|---|---|
| "HOLIDAY WISH LISTs" | "SUGAR FLOWER LESSON" |
| NO.1〜N 人物 | NO.1〜6 講座 |
| 人物名ヘッダー | 講座名（花ごとのレッスン等）|
| WISH LIST items | 講座の特徴・学べること |
| 人物プロフィールカード | 講座詳細カード（難易度・回数・完成作品） |
| 商品サムネイル | 花の作品写真 |
| ITEM Credit | 使用材料・道具 |
| 右サイドナビ | 講座ナビ（No.1〜6） |
