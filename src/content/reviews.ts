export type Review = {
  name: string;
  country: string;
  /** Word for word from the client's Fiverr review. */
  quote: string;
  /** Part of the quote that gets the accent color. */
  key: string;
};

export const reviews: Review[] = [
  { name: "annaliselry", country: "United States", quote: "One of the most professional designers I’ve worked with on Fiverr.", key: "most professional designers" },
  { name: "ioannakarajova", country: "Netherlands", quote: "I ask him for this delivery in the last moment and he saved the project.", key: "he saved the project." },
  { name: "tomas_rada", country: "Czech Republic", quote: "He truly exceeded expectations and was a joy to communicate with.", key: "exceeded expectations" },
  { name: "emakumi", country: "Germany", quote: "Soban was very diligent, fast, and delivered great design work.", key: "great design work." },
  { name: "dylanndengu", country: "Zimbabwe", quote: "Working with Soban was easy and seamless.", key: "easy and seamless." },
  { name: "chindaeleonu", country: "United States", quote: "They demonstrated deep understanding of our vision, delivering visually stunning and user-friendly designs.", key: "visually stunning and user-friendly" },
  { name: "Zbouadel", country: "Morocco", quote: "Their attention to detail, creative vision, and ability to bring my ideas to life exceeded my expectations.", key: "exceeded my expectations." },
  { name: "Davit T", country: "Georgia", quote: "…even though my budget was low, he still did the work with patience and precision.", key: "patience and precision." },
];
