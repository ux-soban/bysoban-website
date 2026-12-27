export type Review = {
  name: string;
  country: string;
  /** The line shown big, word for word from the client's Fiverr review. */
  quote: string;
  /** Part of the quote that gets the accent color. */
  key: string;
  /** Another sentence from the same review. */
  more: string;
};

export const reviews: Review[] = [
  { name: "annaliselry", country: "United States", quote: "One of the most professional designers I’ve worked with on Fiverr.", key: "most professional designers", more: "He paid attention to every detail and delivered exactly what I was looking for." },
  { name: "ioannakarajova", country: "Netherlands", quote: "I ask him for this delivery in the last moment and he saved the project.", key: "he saved the project.", more: "I am happy that he manage to deliver on time because the situation was urgent." },
  { name: "tomas_rada", country: "Czech Republic", quote: "He truly exceeded expectations and was a joy to communicate with.", key: "exceeded expectations", more: "Working with him was a breeze thanks to his quick responses and exceptional professionalism." },
  { name: "emakumi", country: "Germany", quote: "Soban was very diligent, fast, and delivered great design work.", key: "great design work.", more: "He paid attention to all the details and implemented all the design requirements we had." },
  { name: "dylanndengu", country: "Zimbabwe", quote: "Working with Soban was easy and seamless.", key: "easy and seamless.", more: "This was my first time using Fiverr as a service and I can't say how much I appreciate Soban's professionalism." },
  { name: "chindaeleonu", country: "United States", quote: "They demonstrated deep understanding of our vision, delivering visually stunning and user-friendly designs.", key: "visually stunning and user-friendly", more: "Their attention to detail, creativity, and professionalism were remarkable." },
  { name: "Zbouadel", country: "Morocco", quote: "Their attention to detail, creative vision, and ability to bring my ideas to life exceeded my expectations.", key: "exceeded my expectations.", more: "The final product was visually stunning and user-friendly." },
  { name: "Davit T", country: "Georgia", quote: "…even though my budget was low, he still did the work with patience and precision.", key: "patience and precision.", more: "I was very, very satisfied with working with Soban." },
];
