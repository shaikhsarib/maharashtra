export interface Product {
  id: string;
  name: string;
  subName: string;
  price: number;
  description: string;
  image: string;
  themeColor: string;
  folderPath: string;
  gradient: string;
  features: string[];
  stats: { label: string; val: string }[];
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  detailsSection: { title: string; description: string };
  buyNowSection: { 
    price: string; 
    unit: string; 
    deliveryPromise: string; 
    returnPolicy: string; 
  };
}

export const products: Product[] = [
  {
    id: "almond-stick",
    name: "Almond Stick",
    subName: "Crispy & Buttery.",
    price: 250,
    description: "Roasted Almonds - Pure Butter - Perfect Crunch",
    image: "/images/cookies/almond.png",
    folderPath: "/images/almond",
    themeColor: "#D4AF37",
    gradient: "linear-gradient(135deg, #F3E5AB 0%, #D4AF37 100%)",
    features: ["Slow Roasted Almonds", "100% Real Butter", "Eggless"],
    stats: [
      { label: "Butter", val: "30%" },
      { label: "Almonds", val: "25%" },
      { label: "Crunch", val: "Max" }
    ],
    section1: { title: "Almond Stick.", subtitle: "Crispy & Buttery." },
    section2: { title: "The perfect dip.", subtitle: "Elongated golden perfection, baked to hold its crunch in your morning coffee." },
    section3: { title: "Nutty richness.", subtitle: "Loaded with slow-roasted California almonds for a deep, toasty flavor profile." },
    detailsSection: { 
      title: "Crafted for Texture", 
      description: "Our Almond Sticks are rolled by hand to ensure the perfect density. The high butter content creates a flaky, melt-in-your-mouth texture that contrasts beautifully with the sharp crunch of premium almonds." 
    },
    buyNowSection: { 
      price: "₹250", 
      unit: "per 250g box", 
      deliveryPromise: "Baked fresh to order. Shipped within 24 hours.", 
      returnPolicy: "Crushed in transit? We replace it instantly." 
    }
  },
  {
    id: "raisin-oats",
    name: "Raisins & Oats",
    subName: "Wholesome & Chewy.",
    price: 220,
    description: "Rolled Oats - Plump Raisins - Cinnamon Hint",
    image: "/images/cookies/raisin.png",
    folderPath: "/images/raisin",
    themeColor: "#8B5A2B",
    gradient: "linear-gradient(135deg, #DEB887 0%, #8B5A2B 100%)",
    features: ["High Fiber", "Naturally Sweet", "Whole Grains"],
    stats: [
      { label: "Oats", val: "40%" },
      { label: "Sugar", val: "Low" },
      { label: "Texture", val: "Chewy" }
    ],
    section1: { title: "Raisins & Oats.", subtitle: "Wholesome & Chewy." },
    section2: { title: "Comfort in a bite.", subtitle: "Thick, hearty oats combined with naturally sweet, sun-dried Afghan raisins." },
    section3: { title: "A hint of warmth.", subtitle: "Spiced with premium Ceylon cinnamon to elevate the earthy oat flavor." },
    detailsSection: { 
      title: "Guilt-Free Indulgence", 
      description: "We use whole rolled oats instead of processed flour to give this cookie a robust, satisfying chew. It's the perfect balance of a sweet treat and a hearty, fiber-rich snack." 
    },
    buyNowSection: { 
      price: "₹220", 
      unit: "per 250g box", 
      deliveryPromise: "Vacuum sealed for ultimate chewiness.", 
      returnPolicy: "100% Satisfaction Guarantee." 
    }
  },
  {
    id: "walnut",
    name: "Walnut Cookies",
    subName: "Earthy & Rich.",
    price: 280,
    description: "Kashmiri Walnuts - Dark Brown Sugar - Melted Butter",
    image: "/images/cookies/walnut.png",
    folderPath: "/images/walnut",
    themeColor: "#5C4033",
    gradient: "linear-gradient(135deg, #A0522D 0%, #5C4033 100%)",
    features: ["Omega-3 Rich", "Deep Flavor", "Premium Nuts"],
    stats: [
      { label: "Walnuts", val: "35%" },
      { label: "Bake", val: "Soft" },
      { label: "Flavor", val: "Intense" }
    ],
    section1: { title: "Walnut Cookies.", subtitle: "Earthy & Rich." },
    section2: { title: "A dark, caramelly depth.", subtitle: "Made with dark brown sugar for a rich, toffee-like base that perfectly complements the walnuts." },
    section3: { title: "Premium Kashmiri crunch.", subtitle: "Generously loaded with high-oil Kashmiri walnuts for a luxurious mouthfeel." },
    detailsSection: { 
      title: "The Gourmet Choice", 
      description: "Walnuts are delicate. We toast them lightly before folding them into our dough to release their natural oils without adding bitterness. The result is a highly sophisticated, adult flavor profile." 
    },
    buyNowSection: { 
      price: "₹280", 
      unit: "per 250g box", 
      deliveryPromise: "Premium packaging to protect delicate oils.", 
      returnPolicy: "Taste the difference or your money back." 
    }
  },
  {
    id: "muesli",
    name: "Muesli Cookies",
    subName: "Nutrient Dense.",
    price: 240,
    description: "Mixed Seeds - Dried Fruits - Honey Glazed",
    image: "/images/cookies/muesli.png",
    folderPath: "/images/muesli",
    themeColor: "#556B2F",
    gradient: "linear-gradient(135deg, #8FBC8F 0%, #556B2F 100%)",
    features: ["Superfoods", "Energy Boost", "No Refined Sugar"],
    stats: [
      { label: "Seeds", val: "5 types" },
      { label: "Fruits", val: "20%" },
      { label: "Health", val: "A+" }
    ],
    section1: { title: "Muesli Cookies.", subtitle: "Nutrient Dense." },
    section2: { title: "Your morning powerhouse.", subtitle: "Packed with pumpkin seeds, flax, dried cranberries, and toasted almonds." },
    section3: { title: "Naturally sweetened.", subtitle: "Bound together with raw organic honey instead of processed sugars." },
    detailsSection: { 
      title: "Fuel for the Day", 
      description: "Designed for the active lifestyle. These cookies are practically a meal replacement, offering sustained energy release through a carefully curated mix of complex carbohydrates and healthy fats." 
    },
    buyNowSection: { 
      price: "₹240", 
      unit: "per 250g box", 
      deliveryPromise: "Packed in resealable pouches for on-the-go.", 
      returnPolicy: "Quality guaranteed on every batch." 
    }
  },
  {
    id: "choco-chip",
    name: "Choco Chips",
    subName: "Classic & Gooey.",
    price: 260,
    description: "Belgian Chocolate - Sea Salt - Brown Butter",
    image: "/images/cookies/chocochip.png",
    folderPath: "/images/chocochip",
    themeColor: "#3E2723",
    gradient: "linear-gradient(135deg, #795548 0%, #3E2723 100%)",
    features: ["Belgian Callebaut", "Brown Butter Base", "Sea Salt Topped"],
    stats: [
      { label: "Chocolate", val: "40%" },
      { label: "Center", val: "Gooey" },
      { label: "Edges", val: "Crisp" }
    ],
    section1: { title: "Choco Chips.", subtitle: "Classic & Gooey." },
    section2: { title: "Elevating the classic.", subtitle: "We brown our butter to add a nutty, caramelized depth to the dough." },
    section3: { title: "Puddles of chocolate.", subtitle: "Using massive Belgian chocolate chunks that melt into glorious pools." },
    detailsSection: { 
      title: "The Perfect Bite", 
      description: "A study in contrasts. Crisp, caramelized edges give way to a thick, under-baked, gooey center. Finished with a sprinkle of Maldon sea salt to cut through the richness and elevate the cocoa flavor." 
    },
    buyNowSection: { 
      price: "₹260", 
      unit: "per 250g box", 
      deliveryPromise: "Heat briefly before eating for molten chocolate.", 
      returnPolicy: "Best-seller guarantee." 
    }
  },
  {
    id: "shrewsbury",
    name: "Shrewsbury",
    subName: "Melt-in-mouth.",
    price: 300,
    description: "Heritage Recipe - Pure Ghee & Butter - Subtle Vanilla",
    image: "/images/cookies/shrewsbury.png",
    folderPath: "/images/shrewsbury",
    themeColor: "#FFC0CB",
    gradient: "linear-gradient(135deg, #FFF0F5 0%, #FFB6C1 100%)",
    features: ["Traditional Recipe", "High Fat Content", "Tea-time Classic"],
    stats: [
      { label: "Texture", val: "Crumbly" },
      { label: "Richness", val: "Extreme" },
      { label: "History", val: "Iconic" }
    ],
    section1: { title: "Shrewsbury.", subtitle: "Melt-in-mouth." },
    section2: { title: "A taste of nostalgia.", subtitle: "Baked using a heritage recipe that prioritizes absolute richness and a crumbly, sandy texture." },
    section3: { title: "Pure decadence.", subtitle: "Made with a luxurious blend of pure butter and clarified ghee." },
    detailsSection: { 
      title: "The Crown Jewel", 
      description: "Our Shrewsbury cookies are delicate and require masterful baking. They are stamped with our signature crest and baked just until the edges turn a pale golden hue, ensuring they dissolve perfectly the moment they hit your tongue." 
    },
    buyNowSection: { 
      price: "₹300", 
      unit: "per 250g box", 
      deliveryPromise: "Extremely fragile. Handled with VIP courier care.", 
      returnPolicy: "Arrival in perfect condition guaranteed." 
    }
  }
];
