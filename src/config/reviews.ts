// レビュー記事の「結論ボックス」「スコア内訳」「良い点／物足りない点」のデータ。
// レビュー記事と代替案記事が同じ値を表示するよう、ここに一元化する（記事 frontmatter の reviewKey で参照）。
// スコアは未使用（research-based）での評価。販売ページの宣伝文句ではなく、確認できた事実だけで付ける。
// 総合スコア = 各評価軸の単純平均（小数第1位に四捨五入）。過大にしないこと。

export interface ReviewCriterion {
  name: string;
  score: number; // 10点満点、0.5刻み
  note: string;
}

export interface ReviewData {
  product: string;
  priceChecked: string; // 販売ページを直接URLで確認した日（YYYY-MM-DD）
  price: string;
  guarantee: string;
  bestFor: string;
  criteria: ReviewCriterion[];
  scoreBasis: string;
  pros: string[];
  cons: string[];
}

export const reviews: Record<string, ReviewData> = {
  btfd: {
    product: "Brain Training for Dogs",
    priceChecked: "2026-12-17",
    price: "$67 one-time (no monthly fee mentioned on the sales page)",
    guarantee: "60-day money-back guarantee, processed by ClickBank",
    bestFor: "Owners of a healthy, generally friendly dog who want a game-based plan for focus, impulse control, and everyday manners",
    criteria: [
      {
        name: "Content depth",
        score: 8,
        note: "Seven levels and 21+ games, plus a behavior-problem library and a bonus course, according to the course outline.",
      },
      {
        name: "Ease of following",
        score: 7.5,
        note: "A clear level-by-level order. We couldn't confirm from outside how many lessons have video versus text.",
      },
      {
        name: "Value for the price",
        score: 8,
        note: "A one-time fee for a full curriculum, often less than a single private session. Less useful if you only have one small problem.",
      },
      {
        name: "Guarantee & support",
        score: 7,
        note: "A 60-day refund window and a members' forum, but nobody watches you train or gives personal feedback.",
      },
      {
        name: "Sales page honesty",
        score: 5,
        note: "Hyped claims (\"hidden intelligence\", problems \"quickly and easily cured\") and urgency wording we'd ignore.",
      },
    ],
    scoreBasis:
      "The overall score is the simple average of the five criteria, rounded to one decimal place. We scored from the official sales page and course outline (checked 2026-12-14), not from using the paid course, and we cap every criterion at 8 when we haven't used the product.",
    pros: [
      "Force-free, reward-based methods",
      "A clear level-by-level order to follow",
      "Strong focus on impulse control and calm behavior",
      "One-time price, lower than most in-person help",
      "60-day refund window to try the early levels",
    ],
    cons: [
      "The sales page overpromises; ignore the hype",
      "No one watches your timing or your dog",
      "Not a fix for biting, aggression, or panic when alone",
      "Later trick levels are optional extras for many owners",
      "Video coverage can't be judged before buying",
    ],
  },
};

export function getReview(key: string): ReviewData {
  const r = reviews[key];
  if (!r) throw new Error(`Unknown review key: ${key}`);
  return r;
}

export function overallScore(r: ReviewData): number {
  const avg = r.criteria.reduce((s, c) => s + c.score, 0) / r.criteria.length;
  return Math.round(avg * 10) / 10;
}
