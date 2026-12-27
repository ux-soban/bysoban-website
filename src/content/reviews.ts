export type Review = { name: string; country: string; score: number; text: string };

/** Overall rating shown on the Fiverr profile (checked December 2026). */
export const fiverrRating = { score: 4.8, count: 89 };

/** Word-for-word excerpts from real Fiverr reviews, one list per column of the wall. */
export const reviewColumns: Review[][] = [
  [
    { name: "annaliselry", country: "United States", score: 5, text: "One of the most professional designers I’ve worked with on Fiverr. He paid attention to every detail and delivered exactly what I was looking for." },
    { name: "ioannakarajova", country: "Netherlands", score: 5, text: "I ask him for this delivery in the last moment and he saved the project." },
    { name: "Davit T", country: "Georgia", score: 5, text: "He was very patient and professional, and even though my budget was low, he still did the work with patience and precision." },
    { name: "Zbouadel", country: "Morocco", score: 5, text: "Their attention to detail, creative vision, and ability to bring my ideas to life exceeded my expectations." },
  ],
  [
    { name: "tomas_rada", country: "Czech Republic", score: 5, text: "Working with him was a breeze thanks to his quick responses and exceptional professionalism. He truly exceeded expectations and was a joy to communicate with." },
    { name: "chindaeleonu", country: "United States", score: 5, text: "They demonstrated deep understanding of our vision, delivering visually stunning and user-friendly designs." },
    { name: "dylanndengu", country: "Zimbabwe", score: 5, text: "Working with Soban was easy and seamless. This was my first time using Fiverr as a service and I can't say how much I appreciate Soban's professionalism." },
  ],
  [
    { name: "emakumi", country: "Germany", score: 5, text: "Soban was very diligent, fast, and delivered great design work. He paid attention to all the details and implemented all the design requirements we had." },
    { name: "Rakibul", country: "United Kingdom", score: 5, text: "…he went straight onto working again and made me a great UI! I highly recommend him." },
    { name: "Boniface Kibet", country: "Kenya", score: 4, text: "The design showcases remarkable creativity and functionality. It is visually appealing and the seller was present for every revision requested." },
    { name: "ixmisharixi", country: "Saudi Arabia", score: 5, text: "…I found this seller to be cooperative and pleasant to deal with." },
  ],
];
