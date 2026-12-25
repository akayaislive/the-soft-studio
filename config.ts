import {newProducts,contact} from "./collection";
export const insta="https://www.instagram.com/thesoftstudio17?jplx=MXdycnBla2xybTBwcA==";
export const palette = {
  Burgundy:"#841932",Red:"#c52033",Purple:"#8530a5",
  Caramel: "#c48751",
  Blush: "#ed9cab",
  Cream: "#fff2dd",
  Sage: "#98b390",
  Butter: "#fdd268",
  Lavender: "#bb9cdd",
  Sky: "#8bc4ed",
  Peach: "#ffae84",
  Chocolate: "#623f32",
  White: "#fff",
  Black: "#383336",
};
export const defaults = {
  ...contact,
  collectionVersion:2, artistVersion:1,
  artist: "Bhumika",
  city: "Delhi, India",
  bio: "For the past two years, I’ve been turning simple strands of yarn into little companions and gifts. My favourite part is choosing the details that make a piece feel like someone you know. A scarf in their favourite green. A flower that reminds them of home. A name stitched in just for them.",
  reviews: "",
  products: [...newProducts,...[
    [
      "Honey the Teddy",
      "Animals",
      "Caramel",
      "A little bear with rosy cheeks, round ears and a cosy sage scarf.",
    ],
    [
      "Bella the Bunny",
      "Animals",
      "Cream",
      "Soft floppy ears and a little bow in the prettiest shade of pink.",
    ],
    [
      "Little Sunshine Duck",
      "Animals",
      "Butter",
      "A sunny desk companion with tiny orange feet.",
    ],
    [
      "Olive the Tiny Frog",
      "Animals",
      "Sage",
      "A pocket-sized smile with a soft cream belly.",
    ],
    [
      "Forever Bloom Bouquet",
      "Flowers",
      "Blush",
      "A handful of tulips tied with a yarn bow.",
    ],
    [
      "Strawberry Keychain",
      "Keychains",
      "Red",
      "A tiny strawberry with a leafy crown to clip onto your keys.",
    ],
    [
      "Daisy Crochet Bag",
      "Bags",
      "Cream",
      "A textured tote finished with a sunny daisy.",
    ],
    [
      "Mini Penguin",
      "Animals",
      "Black",
      "A little penguin with butter-yellow feet.",
    ],
    [
      "Crochet Heart Cushion",
      "Home décor",
      "Blush",
      "A soft heart for a favourite reading corner.",
    ],
  ].map(([name, category, colour, description], i) => ({
    name,
    id: name.toLowerCase().replaceAll(" ", "-"),
    category,
    colour,
    description,
    image: "./p" + i + ".webp",
    price: "",
    details: "",
    sample: true,
    custom: true,
    model: i < 4 ? String(i) : "",
    size: "",
    occasion: "",
    availability: "Enquire",
  }))],
  faq: [
    [
      "Can I customize a crochet product?",
      "Choose a design in Customize, then add your ideas for size, colour and details.",
    ],
    [
      "Can I choose my own colours?",
      "Yes, request a shade and I’ll check the yarn options with you.",
    ],
    [
      "Can I use a reference photo?",
      "Send a photo you have permission to share. We’ll discuss which details can be made in crochet.",
    ],
    [
      "How do I place an order?",
      "Send an enquiry. We’ll confirm the design, price and timing together before work begins.",
    ],
    [
      "How long does it take?",
      "Timing depends on the design and my current projects. Include your preferred date.",
    ],
    [
      "What does a custom piece cost?",
      "Size, yarn and details affect the quote. Share your budget when you enquire.",
    ],
    [
      "Can I add a name or message?",
      "Add your exact spelling in the design studio. I’ll check what fits.",
    ],
    [
      "Is gift packaging available?",
      "Ask about wrapping and a personal note when you enquire.",
    ],
    [
      "Which materials do you use?",
      "Ask for the yarn, filling and decoration details for your chosen design.",
    ],
    [
      "How do I care for my piece?",
      "Keep away from sharp objects. Check with me before washing as care varies by fibre and trim.",
    ],
    [
      "Do you deliver across India?",
      "Send your PIN code to check delivery options and charges.",
    ],
    [
      "Can I request an urgent order?",
      "Include your date so I can check before you commit.",
    ],
    [
      "How can I pay?",
      "We’ll confirm payment options directly before you order.",
    ],
    [
      "Can I change or cancel an order?",
      "Contact me promptly. We’ll discuss what’s possible at that stage.",
    ],
    [
      "Are these suitable for babies?",
      "Small parts such as eyes or buttons can pose a choking hazard. Keep them away from young children. No baby safety certification is implied.",
    ],
  ],
};
