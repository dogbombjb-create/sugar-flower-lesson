export type Lesson = {
  id: string;
  num: string;
  tag: string;
  name: string;
  nameEn: string;
  lead: string;
  description: string;
  wishItems: { checked: boolean; text: string }[];
  details: {
    sessions: string;
    level: string;
    output: string;
  };
  photos: string[]; // 画像パス (public/ 以下)
  heroPoto: string; // メイン大写真
};

export const lessons: Lesson[] = [
  {
    id: "flower-lessons",
    num: "01",
    tag: "入口・単発",
    name: "花ごとのレッスン",
    nameEn: "Flower Lessons",
    lead: "まずは一輪から。\n好きな花を選んで体験する。",
    description:
      "スイートピー、ライラック、パンジー、カサブランカ——好きな花を1輪から体験できる単発レッスン。初めての方でも安心して参加できる入口です。繊細なフォンダンの扱い方と、花本来の美しさを再現する喜びを体験してください。",
    wishItems: [
      { checked: true,  text: "好きな花を1輪から作ってみる" },
      { checked: false, text: "フォンダンの扱い方を覚える" },
      { checked: false, text: "シュガーフラワーを体験してみる" },
    ],
    details: {
      sessions: "1〜2回",
      level: "初級",
      output: "シュガーフラワー1輪",
    },
    heroPoto: "/images/flower-lessons-hero.jpg",
    photos: [
      "/images/flower-lessons-thumb1.jpg",
      "/images/flower-lessons-thumb2.jpg",
      "/images/flower-lessons-thumb3.jpg",
    ],
  },
  {
    id: "sugar-flower-beginner",
    num: "02",
    tag: "基礎講座",
    name: "シュガーフラワー\nビギナー講座",
    nameEn: "Beginner Course",
    lead: "複数の花を学び、\nブーケとして束ねるまで。",
    description:
      "既製品では少し物足りない日に。シュガーフラワーの基礎を体系的に学ぶ講座です。複数の花と葉の作り方から、ワイヤリング・テーピング技術、そして花を束ねてブーケに仕上げるところまで。大切な日に、気持ちと美しさのどちらも妥協しない作品を作れるようになります。",
    wishItems: [
      { checked: true,  text: "複数の花と葉を作れるようになる" },
      { checked: true,  text: "ワイヤリング・テーピング技術を習得" },
      { checked: false, text: "花を束ねてブーケに仕上げる" },
    ],
    details: {
      sessions: "全5〜6回",
      level: "初級〜中級",
      output: "シュガーフラワーブーケ",
    },
    heroPoto: "/images/sugar-flower-beginner-hero.jpg",
    photos: [
      "/images/sugar-flower-beginner-thumb1.jpg",
      "/images/sugar-flower-beginner-thumb2.jpg",
      "/images/sugar-flower-beginner-thumb3.jpg",
    ],
  },
  {
    id: "high-end-flower",
    num: "03",
    tag: "上級レッスン",
    name: "ハイエンド\nフラワーレッスン",
    nameEn: "High-End Flower",
    lead: "精密な花びら一枚が、\n作品の格を変える。",
    description:
      "イングリッシュROSE（オースティンローズ）、ガーベラ——高難度の花を徹底的に追求する上級レッスン。花びらの角度・厚さ・カーブのすべてに意図がある。この精度を手に入れたとき、シュガーフラワーの表現力は新しい段階に入ります。",
    wishItems: [
      { checked: true,  text: "イングリッシュローズのロゼット構造を習得" },
      { checked: false, text: "高精度な花びら成形技法" },
      { checked: false, text: "ダスティングで奥行きを表現する" },
    ],
    details: {
      sessions: "全4回",
      level: "上級",
      output: "ハイエンドシュガーフラワー",
    },
    heroPoto: "/images/high-end-flower-hero.jpg",
    photos: [
      "/images/high-end-flower-thumb1.jpg",
      "/images/high-end-flower-thumb2.jpg",
      "/images/high-end-flower-thumb3.jpg",
    ],
  },
  {
    id: "high-end-wreath",
    num: "04",
    tag: "作品制作",
    name: "ハイエンド\nリース",
    nameEn: "High-End Wreath",
    lead: "複数の花が集まり、\nひとつの作品世界が生まれる。",
    description:
      "ハイエンドフラワーで身につけた技術を組み合わせ、リース作品として完成させる講座。花の配置・バランス・空間構成のすべてを考え、飾れる作品として仕上げます。技術の先にある「作品としての完成」を体験する段階です。",
    wishItems: [
      { checked: true,  text: "複数の花を組み合わせてリース構成" },
      { checked: false, text: "配置・バランス・空間構成を学ぶ" },
      { checked: false, text: "飾れる作品として完成させる" },
    ],
    details: {
      sessions: "全3〜4回",
      level: "上級",
      output: "シュガーフラワーリース",
    },
    heroPoto: "/images/high-end-wreath-hero.jpg",
    photos: [
      "/images/high-end-wreath-thumb1.jpg",
      "/images/high-end-wreath-thumb2.jpg",
      "/images/high-end-wreath-thumb3.jpg",
    ],
  },
  {
    id: "sugar-cake",
    num: "05",
    tag: "ケーキ装飾",
    name: "シュガーケーキ\nレッスン",
    nameEn: "Sugar Cake",
    lead: "花をケーキと合わせ、\nひとつの世界観を完成させる。",
    description:
      "学んだシュガーフラワーをケーキ土台と組み合わせ、作品として仕上げるレッスン。装飾の配置・バランス感覚、ケーキ全体の世界観の作り方を学びます。花の技術と、空間デザインのセンスが融合する段階です。",
    wishItems: [
      { checked: true,  text: "シュガーフラワーをケーキ土台と合わせる" },
      { checked: false, text: "装飾の配置・バランス感覚を習得" },
      { checked: false, text: "ケーキ作品として世界観を完成させる" },
    ],
    details: {
      sessions: "全3〜4回",
      level: "中〜上級",
      output: "シュガーフラワーケーキ",
    },
    heroPoto: "/images/sugar-cake-hero.jpg",
    photos: [
      "/images/sugar-cake-thumb1.jpg",
      "/images/sugar-cake-thumb2.jpg",
      "/images/sugar-cake-thumb3.jpg",
    ],
  },
  {
    id: "wedding-cake",
    num: "06",
    tag: "最終ゴール",
    name: "ウェディング\nシュガーケーキ",
    nameEn: "Wedding Sugar Cake",
    lead: "全技術の集大成。\n特別な日のための、特別な一台。",
    description:
      "シュガーフラワーのすべての技術が結集する、最終段階のレッスン。ウェディングケーキの装飾技術、特別な日のためのデザインと構成、全技術の集大成として仕上げる力を身につけます。この段階に至ったとき、シュガーフラワーはアートになります。",
    wishItems: [
      { checked: true,  text: "ウェディングケーキ装飾の技術を習得" },
      { checked: true,  text: "特別な日のためのデザインと構成" },
      { checked: false, text: "全技術の集大成として仕上げる" },
    ],
    details: {
      sessions: "全5〜6回",
      level: "上級・総合",
      output: "ウェディングシュガーケーキ",
    },
    heroPoto: "/images/wedding-cake-hero.jpg",
    photos: [
      "/images/wedding-cake-thumb1.jpg",
      "/images/wedding-cake-thumb2.jpg",
      "/images/wedding-cake-thumb3.jpg",
    ],
  },
];
