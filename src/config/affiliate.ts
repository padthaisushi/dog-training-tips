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
}

export const affiliateOffers: Record<string, AffiliateOffer> = {
  primary: {
    name: "ClickBank Dog Training Program",
    url: "https://400a1godkmqhfx-047v827t43e.hop.clickbank.net",
    ctaText: "See the Full Training Program",
    topLead: "Want a complete step-by-step plan?",
    pitch:
      "Brain Training for Dogs is a reward-based online course that uses short training games to build focus, impulse control and solid obedience.",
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
// ClickBank の売上レポートで「どの記事のどの位置（冒頭 t / 末尾 b）から売れたか」が分かる。
// tid は英数字のみ・24文字以内に収める（例: tstopdogeatingpoop）。
export function hoplinkWithTid(url: string, placement: "top" | "bottom", articleId: string): string {
  const tid = ((placement === "top" ? "t" : "b") + articleId.replace(/[^a-z0-9]/gi, "")).slice(0, 24);
  const u = new URL(url);
  u.searchParams.set("tid", tid);
  return u.toString();
}
