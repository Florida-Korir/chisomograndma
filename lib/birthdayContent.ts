/**
 * Edit everything about the birthday website from this one file.
 * No other file needs to change to update the words, photos, or gifts.
 */

export const RECIPIENT_NAME = "Jacob";

/** Pages of the opening animated book. Keep them short — one line each reads best. */
export const bookPages: string[] = [
  "Happy Birthday, Jacob",
  "I celebrate you Joday💕",
  "Thank you for the person you are.",
  "You are appreciated by Florida, 🥰",
  "Wishing you joy, peace, health, and many more beautiful years, okay?",
];

/** The heartfelt letter that pops out of the envelope. */
export const letterContent = {
  salutation: "Dear Jacob,",
  body: `Happy birthday. I just wanted to remind you that you are appreciated. Thank you for the kindness, wisdom you have shared. I hope this new year brings you peace, success, happiness, and everything good you deserve. Sll love. `,
  signOff: "With love and gratitude.",
};

/** Falling items reveal one of these when caught. Mix of text and photos. */
export type Surprise =
  | { type: "text"; content: string }
  | { type: "photo"; src: string; caption?: string };

export const surprises: Surprise[] = [
  { type: "photo", src:"/7.jfif", caption: "Celebrating you today." },
  { type: "photo", src:"/8.jfif", caption: "Celebrating you today." },
  { type: "text", content: "I apprecate you.🧡" },
  //  { type: "photo", src:"/1.jpg", caption: "A moment worth remembering." },
  { type: "text", content: "I cherish you J.💙" },
  { type: "text", content: "Thank you for your wisdom. I think you are really smart and intelligent." },
  { type: "photo", src:"/2.jpg", caption: "A moment worth remembering." },
  { type: "text", content: "You have a kind and thoughtful heart, and humane too." },
   { type: "photo", src:"/3.jfif", caption: "A moment worth remembering." },
  { type: "text", content: "Mr Sumbua, potato, happy birthday my loves" },
  { type: "photo", src: "/4.jfif", caption: "Good times." },
  { type: "text", content: "You deserve a beautiful year ahead.✨" },
  { type: "text", content: "Thank you for being you." },
  { type: "photo", src: "/5.jfif", caption: "Always smiling." },
  { type: "text", content: "I wish all your dreams come true, okay daddy?🫶" },
  // { type: "photo", src: "/6.jfif", caption: "Celebrating you today." },

];


