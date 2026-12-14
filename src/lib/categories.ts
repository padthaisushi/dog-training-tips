export const CATEGORY_SLUGS: Record<string, string> = {
  "Puppy Basics": "puppy-basics",
  "Behavior Problems": "behavior-problems",
  "Obedience & Commands": "obedience-commands",
  "Rescue & Multi-Dog Homes": "rescue-multi-dog",
  "General Guides": "general-guides",
};

// カテゴリページ（/category/<slug>/）の見出し・説明文
export const CATEGORY_INFO: Record<string, { heading: string; description: string }> = {
  "Puppy Basics": {
    heading: "Puppy Training Basics",
    description:
      "Step-by-step puppy training guides: potty training, crate training, puppy biting, crying at night, name training, and a week-by-week schedule.",
  },
  "Behavior Problems": {
    heading: "Fixing Dog Behavior Problems",
    description:
      "Practical fixes for common dog behavior problems: barking, jumping, chewing, digging, begging, resource guarding, separation anxiety, and leash reactivity.",
  },
  "Obedience & Commands": {
    heading: "Obedience Training & Commands",
    description:
      "How to teach recall, stay, heel, place, leave it and drop it, plus clicker and marker training, using reward-based methods.",
  },
  "Rescue & Multi-Dog Homes": {
    heading: "Rescue Dogs & Multi-Dog Homes",
    description:
      "Guides for rescue dogs and multi-dog homes: building trust with a fearful dog, socializing, crate training an adult dog, and introducing a new dog.",
  },
  "General Guides": {
    heading: "General Dog Training Guides",
    description:
      "Big-picture dog training guides: training methods compared, how long training takes, exercise needs, and the mistakes beginners make most.",
  },
};

export function categorySlug(category: string): string {
  return CATEGORY_SLUGS[category] ?? category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
