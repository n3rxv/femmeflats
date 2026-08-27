export type Option = {
  v: string;
  label: string;
  hint?: string;
  tag: string;
  /* How this answer reads as a hard limit on a flatmate. Options without one never
     appear on the deal-breaker card — plenty of answers say something about her
     without ever being grounds to rule someone out. */
  limit?: string;
};
export type Question = {
  key: string;
  q: string;
  sub?: string;
  kind?: "single" | "multi" | "text" | "range";
  options: Option[];
  /* Free text: no fixed options, so no tag or limit can be derived — the
     answer is whatever she writes. */
  text?: { placeholder: string };
  /* Two sliders instead of brackets, so the answer is a range rather than a
     single figure. Tag and limit are derived from the pair. */
  range?: {
    min: number;
    max: number;
    step: number;
    initLow: number;
    initHigh: number;
    format: (n: number) => string;
    tag: (lo: number, hi: number) => string;
    /* The ceiling is what actually rules people out, so the limit uses it. */
    limit: (lo: number, hi: number) => string;
  };
};

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/* Card zero — branches the whole downstream experience, so it sits
   ahead of the preference cards rather than inside them. */
export const INTENT: Question = {
  key: "intent",
  q: "What brings you here?",
  options: [
    { v: "flatmate", label: "Looking for a flatmate (I have a flat)", tag: "Has a flat" },
    { v: "flat", label: "Looking for a flat (I have a flatmate)", tag: "Has a flatmate" },
    { v: "both", label: "Looking for both a flat and a flatmate", tag: "Needs both" },
  ],
};

/* Free text like the identity cards that follow it, so it sits with them
   rather than in the middle of the tap-through run. */
export const WORK: Question = {
    key: "work",
    q: "How do your weekdays run?",
    sub: "In your own words. Shift timings, days in office, whatever shapes your week.",
    kind: "text",
    text: { placeholder: "10am to 7pm, three days in office" },
    options: [],
  };

export const QUESTIONS: Question[] = [
  {
    key: "sleep",
    q: "When do you come alive?",
    options: [
      { v: "early", label: "Early riser", hint: "Up with the sun", tag: "Early riser", limit: "We keep early hours" },
      { v: "night", label: "Night owl", hint: "My best hours are late", tag: "Night owl", limit: "Late nights are fine here" },
      { v: "flex", label: "Depends on the day", tag: "Flexible hours" },
    ],
  },
  {
    key: "diet",
    q: "What do you eat?",
    options: [
      { v: "veg", label: "Pure veg", tag: "Pure veg" },
      { v: "egg", label: "Eggetarian", tag: "Eggetarian" },
      { v: "nonveg", label: "Non-veg", tag: "Non-veg" },
      { v: "jain", label: "Jain", tag: "Jain" },
    ],
  },
  {
    key: "kitchen",
    q: "And the kitchen?",
    sub: "What you eat and what you're okay with at home are two different things.",
    options: [
      { v: "any", label: "Non-veg is fine here", tag: "Any food ok", limit: "I can cook non-veg here" },
      { v: "prefer_veg", label: "I'd prefer a veg kitchen", hint: "But I can live with it", tag: "Veg kitchen pref." },
      { v: "veg_only", label: "Strictly veg-only", hint: "This one matters to me", tag: "Veg-only kitchen", limit: "The kitchen stays vegetarian" },
    ],
  },
  {
    key: "drink",
    q: "Drinking?",
    options: [
      { v: "never", label: "Never", tag: "Doesn't drink", limit: "No drinking at home" },
      { v: "social", label: "Socially", tag: "Drinks socially" },
      { v: "regular", label: "Regularly", tag: "Drinks regularly" },
    ],
  },
  {
    key: "smoke",
    q: "Smoking?",
    options: [
      { v: "never", label: "Never", tag: "Non-smoker", limit: "Nobody smokes indoors" },
      { v: "social", label: "Socially", tag: "Smokes socially", limit: "I can smoke here" },
      { v: "regular", label: "Regularly", tag: "Smoker", limit: "I can smoke here" },
    ],
  },
  {
    key: "energy",
    q: "What should home feel like?",
    options: [
      { v: "quiet", label: "A quiet sanctuary", hint: "Where I recharge", tag: "Quiet home", limit: "Home stays quiet" },
      { v: "balanced", label: "Somewhere in between", tag: "Balanced" },
      { v: "social", label: "A social hub", hint: "People in and out", tag: "Social home", limit: "Home stays social" },
    ],
  },
  {
    key: "guests",
    q: "Guests over?",
    options: [
      { v: "rare", label: "Rarely", tag: "Few guests", limit: "Guests stay rare" },
      { v: "notice", label: "Sometimes, with a heads-up", tag: "Guests w/ notice", limit: "Guests come with notice" },
      { v: "often", label: "Often, it's an open house", tag: "Open house", limit: "Guests are always welcome" },
    ],
  },
  {
    key: "clean",
    q: "Be honest about mess.",
    options: [
      { v: "spotless", label: "Spotless, always", tag: "Spotless", limit: "The flat stays spotless" },
      { v: "tidy", label: "Tidy enough", tag: "Tidy", limit: "We keep it tidy" },
      { v: "relaxed", label: "Lived-in and relaxed", tag: "Relaxed" },
    ],
  },
  {
    key: "fitness",
    q: "Fitness?",
    options: [
      { v: "high", label: "Non-negotiable", hint: "Gym is part of my day", tag: "Fitness first" },
      { v: "mid", label: "On and off", tag: "On & off" },
      { v: "low", label: "Not really my thing", tag: "Not a gym person" },
    ],
  },
  {
    key: "sound",
    q: "Sound at home?",
    options: [
      { v: "headphones", label: "Headphones, always", tag: "Headphones", limit: "No speakers in shared rooms" },
      { v: "speakers", label: "Speakers sometimes", tag: "Speakers sometimes" },
      { v: "always", label: "Music's always on", tag: "Always music" },
    ],
  },
  {
    key: "pets",
    q: "Pets?",
    options: [
      { v: "have", label: "I have one", tag: "Has a pet", limit: "My pet comes with me" },
      { v: "love", label: "Love them, don't have one", tag: "Pet lover" },
      { v: "free", label: "I'd prefer a pet-free home", tag: "Pet-free home", limit: "No pets in the flat" },
      { v: "allergic", label: "Allergic", tag: "Pet allergic", limit: "No pets, I'm allergic" },
    ],
  },
  {
    key: "budget",
    q: "Monthly budget, per person?",
    sub: "The range you can work with. It shows on your profile, so people can tell straight away whether you are in the same bracket.",
    kind: "range",
    range: {
      min: 5000,
      max: 50000,
      step: 500,
      initLow: 10000,
      initHigh: 20000,
      format: rupees,
      tag: (lo, hi) => `${rupees(lo)} to ${rupees(hi)}`,
      limit: (lo, hi) => `Rent stays under ${rupees(hi)}`,
    },
    options: [],
  },
  {
    key: "languages",
    q: "What do you speak at home?",
    sub: "Pick as many as you like. This helps us find people you'll feel at ease with.",
    kind: "multi",
    options: [
      { v: "hi", label: "Hindi", tag: "Hindi" },
      { v: "en", label: "English", tag: "English" },
      { v: "mr", label: "Marathi", tag: "Marathi" },
      { v: "gu", label: "Gujarati", tag: "Gujarati" },
      { v: "ta", label: "Tamil", tag: "Tamil" },
      { v: "te", label: "Telugu", tag: "Telugu" },
      { v: "kn", label: "Kannada", tag: "Kannada" },
      { v: "ml", label: "Malayalam", tag: "Malayalam" },
      { v: "bn", label: "Bengali", tag: "Bengali" },
      { v: "pa", label: "Punjabi", tag: "Punjabi" },
      { v: "kok", label: "Konkani", tag: "Konkani" },
      { v: "ur", label: "Urdu", tag: "Urdu" },
    ],
  },
];

/* Which answers surface as the 5 tags on a browse card.
   Deal-breakers jump the queue; this is the fallback order. */
export const TAG_PRIORITY = [
  "diet", "smoke", "clean", "sleep", "work",
  "kitchen", "energy", "pets", "drink", "guests", "sound", "fitness",
];

export const MAX_DEALBREAKERS = 3;
