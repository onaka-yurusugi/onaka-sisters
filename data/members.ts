interface Member {
  id: string;
  name: string;
  role: string;
  attribute: string;
  grade: string;
  themeColor: string;
  accentHex: string;
  description: string;
  skills: string[];
  quote: string;
  emoji: string;
}

const members: Member[] = [
  {
    id: "rin",
    name: "尾仲 凛",
    role: "Team Lead",
    attribute: "ツンデレ",
    grade: "高校2年生",
    themeColor: "amber",
    accentHex: "#f59e0b",
    description:
      "5姉妹の長女にしてチームリーダー。口は悪いが面倒見がよく、誰よりもチームを大切にしている。お兄ちゃんの前では素直になれないが、実は一番気にかけている。",
    skills: ["プロジェクト管理", "コードレビュー", "チームビルディング", "React"],
    quote: "べ、別にあんたたちのためじゃないんだからね！",
    emoji: "⚡",
  },
  {
    id: "yukino",
    name: "尾仲 雪乃",
    role: "Tech Lead",
    attribute: "クーデレ",
    grade: "高校1年生",
    themeColor: "cyan",
    accentHex: "#06b6d4",
    description:
      "感情表現が極端に少ない次女。淡々と正確無比なコードを書き上げる。必要最低限の言葉しか発さないが、お兄ちゃんが使うプロダクトにはバグを一切許さない。",
    skills: ["TypeScript", "Next.js", "システム設計", "パフォーマンス最適化"],
    quote: "……問題ない。実装した。",
    emoji: "❄️",
  },
  {
    id: "hina",
    name: "尾仲 陽菜",
    role: "Frontend Engineer",
    attribute: "熱血",
    grade: "中学3年生",
    themeColor: "rose",
    accentHex: "#f43f5e",
    description:
      "とにかく熱い三女。全力で突っ走るフロントエンド担当。コードを書くときも全力、レビューするときも全力。チームのムードメーカー的存在。",
    skills: ["CSS", "アニメーション", "Tailwind CSS", "UI実装"],
    quote: "うおおおお！！最高にイケてるぞ！！",
    emoji: "🔥",
  },
  {
    id: "mashiro",
    name: "尾仲 真白",
    role: "PM / QA",
    attribute: "委員長",
    grade: "中学2年生",
    themeColor: "emerald",
    accentHex: "#10b981",
    description:
      "規律と品質を重んじる四女。テスト計画から進捗管理まで完璧にこなすプロジェクトマネージャー兼品質管理担当。姉たちにも容赦なくレビューコメントを返す。",
    skills: ["テスト設計", "品質管理", "ドキュメント", "進捗管理"],
    quote: "品質基準を満たさないコードは許可しません。",
    emoji: "📋",
  },
  {
    id: "reika",
    name: "尾仲 麗華",
    role: "Designer",
    attribute: "お嬢様",
    grade: "中学1年生",
    themeColor: "violet",
    accentHex: "#8b5cf6",
    description:
      "末っ子にして自称「天才デザイナー」。高飛車な物言いだが、センスは本物。配色やレイアウトに対するこだわりは姉妹随一で、UIの美しさを追求し続ける。",
    skills: ["UIデザイン", "カラー理論", "Figma", "レスポンシブデザイン"],
    quote: "おーっほっほ！この私のデザインに不満が？",
    emoji: "👑",
  },
];

export type { Member };
export { members };
