// アフィリエイトリンクの一元管理ファイル。
// ClickBankの承認が下りてhoplinkを取得したら、このファイルのurlだけを書き換える。
// 記事Markdown本文にはリンクを直書きせず、必ず offerKey 経由でここを参照すること。

export interface AffiliateOffer {
  name: string;
  url: string;
  ctaText: string;
  // CTA の前に置く一言（記事冒頭と末尾で共通）
  pitch: string;
  // 記事冒頭 CTA の太字の書き出し
  topLead: string;
  // 記事中盤 CTA（レビュー記事の <!-- cta --> マーカー）の一文
  midLead: string;
  // レビュー・代替案・比較記事の冒頭オファーボックス（src/components/OfferBox.astro）の内容
  box?: OfferBoxData;
}

// オファーボックスの図。捏造しないこと:
//   image … 実物の素材（無料サンプルなど）から切り出した画像だけ。caption に出典を書く
//   steps … 販売ページに書かれた構成を、こちらで図解したもの。caption に「自作の図解」と書く
export type OfferVisual =
  | { type: "image"; src: string; alt: string; caption: string; width: number; height: number }
  | {
      type: "steps";
      title: string;
      caption: string;
      steps: { label: string; title: string; text: string; tag?: string }[];
    };

export interface OfferBoxData {
  product: string;
  // 「何が手に入るか」ちょうど3点（販売ページで確認できた内容だけ。結果の約束は書かない）
  gets: string[];
  // 実価格（決済ページで確認した額。一回払いを明記）
  price: string;
  // 比較記事などで、2つ目のオファーとして1行で出すときの短い価格
  priceShort: string;
  guarantee: string;
  priceChecked: string; // YYYY-MM-DD
  // どこで確認したか（例: "the official sales page" / "the official checkout page"）
  checkedWhere: string;
  // 価格の補足（任意の追加商品など）。ボックスの注記に出す
  priceNote?: string;
  // 未使用の開示（外さないこと）
  unusedNote: string;
  // 2つ目のオファーとして出すときの書き出し
  altLead: string;
  visual?: OfferVisual;
}


export const affiliateOffers: Record<string, AffiliateOffer> = {
  primary: {
    name: "ClickBank Dog Training Program",
    url: "https://400a1godkmqhfx-047v827t43e.hop.clickbank.net",
    ctaText: "See the Full Training Program",
    topLead: "Want a complete step-by-step plan?",
    midLead:
      "If it sounds like a fit for your dog, you can check the current price and the refund terms on the official page.",
    pitch:
      "Brain Training for Dogs is a reward-based online course that uses short training games to build focus, impulse control and solid obedience.",
    // 図解は販売ページのコース構成（2026-12-14 確認）をこちらで図にしたもの。スクリーンショットではない。
    box: {
      product: "Brain Training for Dogs",
      gets: [
        "21+ reward-based training games in 7 levels",
        "Step-by-step lessons with pictures and video demos",
        "A problem library: barking, jumping, chewing, digging, potty",
      ],
      price: "$67 one-time payment",
      priceShort: "$67 one-time",
      guarantee: "60-day money-back, via ClickBank",
      priceChecked: "2026-12-14",
      checkedWhere: "the official sales page",
      unusedNote: "Research-based review: we haven't worked through the paid course with our own dog.",
      altLead: "Want a structured course instead?",
      visual: {
        type: "steps",
        title: "How the course is laid out: 7 levels + a problem library",
        caption:
          "Our own diagram of the course outline on the official sales page (not a screenshot). Tags show where the outline covers each common problem.",
        steps: [
          { label: "Level 1", title: "Preschool", text: "Hand targeting and an attention game" },
          { label: "Level 2", title: "Elementary", text: "Nose work, treasure hunts, energy-burning play" },
          { label: "Level 3", title: "High School", text: "Patience and impulse control: wind up, then settle", tag: "Can't settle" },
          { label: "Level 4", title: "College", text: "Concentration, a shell game, waiting at an open door" },
          { label: "Level 5", title: "University", text: "Focus games, incl. one aimed at barking through the window", tag: "Barking" },
          { label: "Level 6", title: "Graduation", text: "Body awareness (leg weaves), toys by name" },
          { label: "Level 7", title: "Einstein", text: "Trick-level skills like tidying up toys" },
          { label: "Plus", title: "Behavior library", text: "Barking, chewing, jumping, digging, potty training", tag: "Jumping" },
        ],
      },
    },
  },
};

export function getOffer(offerKey: string): AffiliateOffer {
  const offer = affiliateOffers[offerKey];
  if (!offer) {
    throw new Error(`Unknown affiliate offer key: ${offerKey}`);
  }
  return offer;
}

// ClickBank の tid（トラッキングID）を付けたホップリンクを返す。
// ClickBank の売上レポートで「どの記事のどの位置（冒頭 t / 中盤 m / 末尾 b）から売れたか」が分かる。
// tid は英数字のみ・24文字以内に収める（例: tstopdogeatingpoop）。
export type CtaPlacement = "top" | "middle" | "bottom";

export function hoplinkWithTid(url: string, placement: CtaPlacement, articleId: string): string {
  const prefix = placement === "top" ? "t" : placement === "middle" ? "m" : "b";
  const tid = (prefix + articleId.replace(/[^a-z0-9]/gi, "")).slice(0, 24);
  const u = new URL(url);
  u.searchParams.set("tid", tid);
  return u.toString();
}
