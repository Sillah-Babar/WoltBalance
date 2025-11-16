// Mock data for Finnish grocery stores and products
// In a real app, this would come from a database or API
//
// ============================================
// AI TOUCHPOINTS & INTEGRATION GUIDE
// ============================================
//
// This file contains mock implementations of AI-powered features.
// In a production app, these would be replaced with actual AI API calls.
//
// AI FUNCTION 1: getSameStoreAlternatives()
// - Purpose: Find cheaper alternatives within the same store
// - Current: Rule-based matching by category, price, and size
// - Production: Call AI API to understand product similarity beyond category
//   Example: "Valio Milk" vs "Oat Milk" - AI would know these are both milk alternatives
//   API Call: POST /api/ai/same-store-alternatives
//   Input: { product: Product, store: Store }
//   Output: Alternative[]
//
// AI FUNCTION 2: getOtherStoreAlternatives()
// - Purpose: Find the same or similar products at other stores
// - Current: Simple category matching across stores
// - Production: AI would match products by name similarity, brand equivalents, and quality tier
//   Example: "Milbona Milk" at Lidl is equivalent to "Rainbow Milk" at Sale
//   API Call: POST /api/ai/cross-store-alternatives
//   Input: { product: Product, nearbyStores: Store[] }
//   Output: Alternative[]
//
// AI FUNCTION 3: generateSavingsSummary()
// - Purpose: Create natural language summary of savings opportunities
// - Current: Template-based text generation
// - Production: Use LLM to generate personalized, context-aware summaries
//   API Call: POST /api/ai/generate-summary
//   Input: { originalTotal, sameStoreSavings, multiStoreSavings, optimizedStores }
//   Output: string (natural language summary)
//
// AI FUNCTION 4: Product Descriptions & Explanations
// - Purpose: Explain products to international students unfamiliar with Finnish brands
// - Current: Hardcoded descriptions in product data
// - Production: Generate dynamic explanations based on user preferences and dietary needs
//   Example: "Is Milbona good for making coffee?" -> AI explains taste profile
//   API Call: POST /api/ai/explain-product
//   Input: { product: Product, userContext: UserPreferences }
//   Output: string (explanation text)
//
// ADDITIONAL AI OPPORTUNITIES:
// - Smart search: "I want to make pasta" -> suggests pasta, sauce, cheese together
// - Dietary filtering: Automatically exclude items that don't match preferences
// - Price trend prediction: "This item is usually cheaper next week"
// - Recipe suggestions: "With these items, you can make 3 meals"
// - Budget forecasting: "At your current rate, you'll save €20 this month"
//
// ============================================

export interface Product {
  id: string;
  name: string;
  store: Store;
  brand: string;
  category: Category;
  price: number;
  unit: Unit;
  unitSize: number;
  pricePerUnit: number;
  isStoreBrand: boolean;
  tags: string[];
  description?: string;
}

export type Store = "K-Market" | "Prisma" | "Sale" | "Lidl";
export type Category = "milk" | "bread" | "pasta" | "sauce" | "snacks" | "cereal" | "chicken" | "cheese" | "vegetables" | "fruits" | "eggs" | "yogurt" | "rice" | "drinks" | "coffee";
export type Unit = "L" | "kg" | "pack" | "g" | "pcs";

export const stores: Store[] = ["K-Market", "Prisma", "Sale", "Lidl"];

export const products: Product[] = [
  // MILK - Multiple options per store
  {
    id: "prisma-valio-milk-1",
    name: "Valio Milk",
    store: "Prisma",
    brand: "Valio",
    category: "milk",
    price: 1.39,
    unit: "L",
    unitSize: 1,
    pricePerUnit: 1.39,
    isStoreBrand: false,
    tags: ["full-fat"],
    description: "Valio is Finland's most popular milk brand. High quality, locally produced."
  },
  {
    id: "prisma-prisma-milk-1",
    name: "Prisma Milk",
    store: "Prisma",
    brand: "Prisma",
    category: "milk",
    price: 0.95,
    unit: "L",
    unitSize: 1,
    pricePerUnit: 0.95,
    isStoreBrand: true,
    tags: ["full-fat"],
    description: "Prisma's store brand. Good quality for everyday use at a lower price."
  },
  {
    id: "lidl-milbona-milk-1",
    name: "Milbona Milk",
    store: "Lidl",
    brand: "Milbona",
    category: "milk",
    price: 0.89,
    unit: "L",
    unitSize: 1,
    pricePerUnit: 0.89,
    isStoreBrand: true,
    tags: ["full-fat"],
    description: "Lidl's store brand. Usually the cheapest option but still decent quality."
  },
  {
    id: "kmarket-valio-milk-1",
    name: "Valio Milk",
    store: "K-Market",
    brand: "Valio",
    category: "milk",
    price: 1.45,
    unit: "L",
    unitSize: 1,
    pricePerUnit: 1.45,
    isStoreBrand: false,
    tags: ["full-fat"],
    description: "Same Valio quality, but K-Market prices are usually slightly higher."
  },
  {
    id: "sale-rainbow-milk-1",
    name: "Rainbow Milk",
    store: "Sale",
    brand: "Rainbow",
    category: "milk",
    price: 0.99,
    unit: "L",
    unitSize: 1,
    pricePerUnit: 0.99,
    isStoreBrand: true,
    tags: ["full-fat"],
    description: "S-Group's affordable store brand. Good value for money."
  },
  {
    id: "prisma-valio-lactose-free-milk",
    name: "Valio Lactose Free Milk",
    store: "Prisma",
    brand: "Valio",
    category: "milk",
    price: 1.69,
    unit: "L",
    unitSize: 1,
    pricePerUnit: 1.69,
    isStoreBrand: false,
    tags: ["lactose-free"],
    description: "High quality lactose-free option for those with lactose intolerance."
  },

  // BREAD - Multiple options per store
  {
    id: "prisma-fazer-rye-bread",
    name: "Fazer Rye Bread",
    store: "Prisma",
    brand: "Fazer",
    category: "bread",
    price: 2.49,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 4.98,
    isStoreBrand: false,
    tags: ["rye", "whole-grain"],
    description: "Traditional Finnish rye bread. Dense, filling, and pairs well with cheese or butter."
  },
  {
    id: "prisma-prisma-rye-bread",
    name: "Prisma Rye Bread",
    store: "Prisma",
    brand: "Prisma",
    category: "bread",
    price: 1.79,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 3.58,
    isStoreBrand: true,
    tags: ["rye", "whole-grain"],
    description: "Store brand rye bread. Similar taste to Fazer but more affordable."
  },
  {
    id: "lidl-toast-bread",
    name: "Golden Toast",
    store: "Lidl",
    brand: "Lidl",
    category: "bread",
    price: 1.29,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 2.58,
    isStoreBrand: true,
    tags: ["white"],
    description: "Soft white toast bread, great for sandwiches."
  },
  {
    id: "kmarket-fazer-rye-bread",
    name: "Fazer Rye Bread",
    store: "K-Market",
    brand: "Fazer",
    category: "bread",
    price: 2.59,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 5.18,
    isStoreBrand: false,
    tags: ["rye", "whole-grain"],
    description: "Same Fazer bread, slightly higher price at K-Market."
  },
  {
    id: "sale-rainbow-rye-bread",
    name: "Rainbow Rye Bread",
    store: "Sale",
    brand: "Rainbow",
    category: "bread",
    price: 1.89,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 3.78,
    isStoreBrand: true,
    tags: ["rye", "whole-grain"],
    description: "Affordable rye bread from S-Group's store brand."
  },

  // PASTA - Multiple options
  {
    id: "prisma-barilla-pasta",
    name: "Barilla Penne",
    store: "Prisma",
    brand: "Barilla",
    category: "pasta",
    price: 1.89,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 3.78,
    isStoreBrand: false,
    tags: ["italian"],
    description: "Premium Italian pasta brand. Holds shape well when cooked."
  },
  {
    id: "prisma-prisma-pasta",
    name: "Prisma Penne",
    store: "Prisma",
    brand: "Prisma",
    category: "pasta",
    price: 0.99,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 1.98,
    isStoreBrand: true,
    tags: ["basic"],
    description: "Budget-friendly store brand pasta. Good for everyday meals."
  },
  {
    id: "lidl-combino-pasta",
    name: "Combino Penne",
    store: "Lidl",
    brand: "Combino",
    category: "pasta",
    price: 0.79,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 1.58,
    isStoreBrand: true,
    tags: ["basic"],
    description: "Lidl's cheapest pasta option. Perfectly fine for basic pasta dishes."
  },
  {
    id: "kmarket-barilla-pasta",
    name: "Barilla Penne",
    store: "K-Market",
    brand: "Barilla",
    category: "pasta",
    price: 1.99,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 3.98,
    isStoreBrand: false,
    tags: ["italian"],
    description: "Same Barilla quality at K-Market prices."
  },
  {
    id: "sale-pirkka-pasta",
    name: "Pirkka Penne",
    store: "Sale",
    brand: "Pirkka",
    category: "pasta",
    price: 0.89,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 1.78,
    isStoreBrand: true,
    tags: ["basic"],
    description: "S-Group's Pirkka brand. Reliable quality at a good price."
  },

  // SAUCE - Pasta sauce options
  {
    id: "prisma-dolmio-sauce",
    name: "Dolmio Bolognese Sauce",
    store: "Prisma",
    brand: "Dolmio",
    category: "sauce",
    price: 2.49,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 4.98,
    isStoreBrand: false,
    tags: ["tomato", "meat"],
    description: "Popular brand pasta sauce with rich flavor."
  },
  {
    id: "prisma-prisma-sauce",
    name: "Prisma Pasta Sauce",
    store: "Prisma",
    brand: "Prisma",
    category: "sauce",
    price: 1.49,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 2.98,
    isStoreBrand: true,
    tags: ["tomato"],
    description: "Store brand pasta sauce. Simple and affordable."
  },
  {
    id: "lidl-combino-sauce",
    name: "Combino Pasta Sauce",
    store: "Lidl",
    brand: "Combino",
    category: "sauce",
    price: 1.19,
    unit: "pack",
    unitSize: 400,
    pricePerUnit: 2.98,
    isStoreBrand: true,
    tags: ["tomato"],
    description: "Budget pasta sauce from Lidl. Gets the job done."
  },

  // CEREAL
  {
    id: "prisma-kellogs-cornflakes",
    name: "Kellogg's Corn Flakes",
    store: "Prisma",
    brand: "Kellogg's",
    category: "cereal",
    price: 3.99,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 7.98,
    isStoreBrand: false,
    tags: ["breakfast"],
    description: "Classic corn flakes. A bit pricey but the original."
  },
  {
    id: "prisma-prisma-cornflakes",
    name: "Prisma Corn Flakes",
    store: "Prisma",
    brand: "Prisma",
    category: "cereal",
    price: 2.29,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 4.58,
    isStoreBrand: true,
    tags: ["breakfast"],
    description: "Store brand corn flakes. Tastes very similar to Kellogg's."
  },
  {
    id: "lidl-crownfield-cornflakes",
    name: "Crownfield Corn Flakes",
    store: "Lidl",
    brand: "Crownfield",
    category: "cereal",
    price: 1.89,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 3.78,
    isStoreBrand: true,
    tags: ["breakfast"],
    description: "Lidl's cereal brand. Great value for breakfast."
  },

  // CHICKEN
  {
    id: "prisma-saarioinen-chicken",
    name: "Chicken Breast Fillets",
    store: "Prisma",
    brand: "Saarioinen",
    category: "chicken",
    price: 6.99,
    unit: "kg",
    unitSize: 0.5,
    pricePerUnit: 13.98,
    isStoreBrand: false,
    tags: ["meat", "protein"],
    description: "Fresh Finnish chicken breast. High quality protein source."
  },
  {
    id: "prisma-prisma-chicken",
    name: "Chicken Breast Fillets",
    store: "Prisma",
    brand: "Prisma",
    category: "chicken",
    price: 5.99,
    unit: "kg",
    unitSize: 0.5,
    pricePerUnit: 11.98,
    isStoreBrand: true,
    tags: ["meat", "protein"],
    description: "Store brand chicken. Good quality at a lower price point."
  },
  {
    id: "lidl-chicken",
    name: "Chicken Breast Fillets",
    store: "Lidl",
    brand: "Lidl",
    category: "chicken",
    price: 5.49,
    unit: "kg",
    unitSize: 0.5,
    pricePerUnit: 10.98,
    isStoreBrand: true,
    tags: ["meat", "protein"],
    description: "Budget-friendly chicken option from Lidl."
  },

  // CHEESE
  {
    id: "prisma-valio-cheese",
    name: "Valio Edam Cheese",
    store: "Prisma",
    brand: "Valio",
    category: "cheese",
    price: 4.29,
    unit: "pack",
    unitSize: 250,
    pricePerUnit: 17.16,
    isStoreBrand: false,
    tags: ["dairy"],
    description: "Classic Finnish Edam cheese from Valio. Great on bread or in cooking."
  },
  {
    id: "prisma-prisma-cheese",
    name: "Prisma Edam Cheese",
    store: "Prisma",
    brand: "Prisma",
    category: "cheese",
    price: 2.99,
    unit: "pack",
    unitSize: 250,
    pricePerUnit: 11.96,
    isStoreBrand: true,
    tags: ["dairy"],
    description: "Store brand Edam. Similar taste, better price."
  },
  {
    id: "lidl-milbona-cheese",
    name: "Milbona Edam Cheese",
    store: "Lidl",
    brand: "Milbona",
    category: "cheese",
    price: 2.69,
    unit: "pack",
    unitSize: 250,
    pricePerUnit: 10.76,
    isStoreBrand: true,
    tags: ["dairy"],
    description: "Lidl's cheese brand. Most affordable option for daily use."
  },

  // SNACKS
  {
    id: "prisma-taffel-chips",
    name: "Taffel Chips",
    store: "Prisma",
    brand: "Taffel",
    category: "snacks",
    price: 2.99,
    unit: "pack",
    unitSize: 200,
    pricePerUnit: 14.95,
    isStoreBrand: false,
    tags: ["salty"],
    description: "Popular Finnish chips brand. Various flavors available."
  },
  {
    id: "lidl-snack-chips",
    name: "Snack Day Chips",
    store: "Lidl",
    brand: "Snack Day",
    category: "snacks",
    price: 1.49,
    unit: "pack",
    unitSize: 200,
    pricePerUnit: 7.45,
    isStoreBrand: true,
    tags: ["salty"],
    description: "Budget chips from Lidl. Perfect for movie nights on a budget."
  },

  // VEGETABLES
  {
    id: "prisma-tomatoes",
    name: "Cherry Tomatoes",
    store: "Prisma",
    brand: "Prisma",
    category: "vegetables",
    price: 2.49,
    unit: "pack",
    unitSize: 250,
    pricePerUnit: 9.96,
    isStoreBrand: true,
    tags: ["fresh", "salad"],
    description: "Fresh cherry tomatoes. Great for salads or snacking."
  },
  {
    id: "lidl-tomatoes",
    name: "Cherry Tomatoes",
    store: "Lidl",
    brand: "Lidl",
    category: "vegetables",
    price: 1.99,
    unit: "pack",
    unitSize: 250,
    pricePerUnit: 7.96,
    isStoreBrand: true,
    tags: ["fresh", "salad"],
    description: "Budget-friendly fresh tomatoes from Lidl."
  },
  {
    id: "prisma-carrots",
    name: "Carrots",
    store: "Prisma",
    brand: "Prisma",
    category: "vegetables",
    price: 1.29,
    unit: "kg",
    unitSize: 1,
    pricePerUnit: 1.29,
    isStoreBrand: true,
    tags: ["fresh"],
    description: "Fresh Finnish carrots. Versatile veggie for cooking."
  },
  {
    id: "sale-carrots",
    name: "Pirkka Carrots",
    store: "Sale",
    brand: "Pirkka",
    category: "vegetables",
    price: 1.19,
    unit: "kg",
    unitSize: 1,
    pricePerUnit: 1.19,
    isStoreBrand: true,
    tags: ["fresh"],
    description: "Good quality carrots at a fair price."
  },

  // FRUITS
  {
    id: "prisma-bananas",
    name: "Bananas",
    store: "Prisma",
    brand: "Prisma",
    category: "fruits",
    price: 1.79,
    unit: "kg",
    unitSize: 1,
    pricePerUnit: 1.79,
    isStoreBrand: false,
    tags: ["fresh", "tropical"],
    description: "Classic student food! Cheap, filling, and portable."
  },
  {
    id: "lidl-bananas",
    name: "Bananas",
    store: "Lidl",
    brand: "Lidl",
    category: "fruits",
    price: 1.49,
    unit: "kg",
    unitSize: 1,
    pricePerUnit: 1.49,
    isStoreBrand: false,
    tags: ["fresh", "tropical"],
    description: "Cheapest bananas in town. Stock up!"
  },
  {
    id: "kmarket-apples",
    name: "Red Apples",
    store: "K-Market",
    brand: "K-Market",
    category: "fruits",
    price: 2.99,
    unit: "kg",
    unitSize: 1,
    pricePerUnit: 2.99,
    isStoreBrand: false,
    tags: ["fresh", "local"],
    description: "Crisp Finnish apples. Great for snacking."
  },
  {
    id: "sale-apples",
    name: "Pirkka Red Apples",
    store: "Sale",
    brand: "Pirkka",
    category: "fruits",
    price: 2.49,
    unit: "kg",
    unitSize: 1,
    pricePerUnit: 2.49,
    isStoreBrand: true,
    tags: ["fresh", "local"],
    description: "Good apples at a better price."
  },

  // EGGS
  {
    id: "prisma-eggs",
    name: "Eggs",
    store: "Prisma",
    brand: "Prisma",
    category: "eggs",
    price: 2.99,
    unit: "pack",
    unitSize: 10,
    pricePerUnit: 0.299,
    isStoreBrand: true,
    tags: ["protein"],
    description: "10-pack of fresh eggs. Student protein essential!"
  },
  {
    id: "lidl-eggs",
    name: "Eggs",
    store: "Lidl",
    brand: "Lidl",
    category: "eggs",
    price: 2.49,
    unit: "pack",
    unitSize: 10,
    pricePerUnit: 0.249,
    isStoreBrand: true,
    tags: ["protein"],
    description: "Cheapest eggs around. Perfect for broke students!"
  },
  {
    id: "kmarket-eggs",
    name: "Eggs",
    store: "K-Market",
    brand: "K-Market",
    category: "eggs",
    price: 3.29,
    unit: "pack",
    unitSize: 10,
    pricePerUnit: 0.329,
    isStoreBrand: true,
    tags: ["protein"],
    description: "Fresh eggs, slightly pricier at K-Market."
  },

  // YOGURT
  {
    id: "prisma-valio-yogurt",
    name: "Valio Yogurt",
    store: "Prisma",
    brand: "Valio",
    category: "yogurt",
    price: 1.99,
    unit: "pack",
    unitSize: 400,
    pricePerUnit: 4.98,
    isStoreBrand: false,
    tags: ["dairy"],
    description: "Finnish yogurt classic. Smooth and tasty."
  },
  {
    id: "prisma-prisma-yogurt",
    name: "Prisma Yogurt",
    store: "Prisma",
    brand: "Prisma",
    category: "yogurt",
    price: 1.29,
    unit: "pack",
    unitSize: 400,
    pricePerUnit: 3.23,
    isStoreBrand: true,
    tags: ["dairy"],
    description: "Store brand yogurt. Just as good, way cheaper!"
  },
  {
    id: "lidl-yogurt",
    name: "Milbona Yogurt",
    store: "Lidl",
    brand: "Milbona",
    category: "yogurt",
    price: 0.99,
    unit: "pack",
    unitSize: 400,
    pricePerUnit: 2.48,
    isStoreBrand: true,
    tags: ["dairy"],
    description: "Lidl's yogurt. Best price for breakfast or snacks!"
  },

  // RICE
  {
    id: "prisma-basmati-rice",
    name: "Basmati Rice",
    store: "Prisma",
    brand: "Tilda",
    category: "rice",
    price: 4.99,
    unit: "pack",
    unitSize: 1000,
    pricePerUnit: 4.99,
    isStoreBrand: false,
    tags: ["grain"],
    description: "Premium basmati rice. Great for curry nights!"
  },
  {
    id: "lidl-rice",
    name: "Long Grain Rice",
    store: "Lidl",
    brand: "Lidl",
    category: "rice",
    price: 1.99,
    unit: "pack",
    unitSize: 1000,
    pricePerUnit: 1.99,
    isStoreBrand: true,
    tags: ["grain"],
    description: "Cheap rice that goes with everything. Student staple!"
  },
  {
    id: "sale-rice",
    name: "Pirkka Rice",
    store: "Sale",
    brand: "Pirkka",
    category: "rice",
    price: 2.29,
    unit: "pack",
    unitSize: 1000,
    pricePerUnit: 2.29,
    isStoreBrand: true,
    tags: ["grain"],
    description: "Good quality rice at a reasonable price."
  },

  // DRINKS
  {
    id: "prisma-juice",
    name: "Orange Juice",
    store: "Prisma",
    brand: "Valio",
    category: "drinks",
    price: 2.99,
    unit: "L",
    unitSize: 1,
    pricePerUnit: 2.99,
    isStoreBrand: false,
    tags: ["beverage"],
    description: "Fresh orange juice. Start your day right!"
  },
  {
    id: "lidl-juice",
    name: "Orange Juice",
    store: "Lidl",
    brand: "Lidl",
    category: "drinks",
    price: 1.79,
    unit: "L",
    unitSize: 1,
    pricePerUnit: 1.79,
    isStoreBrand: true,
    tags: ["beverage"],
    description: "Budget OJ that doesn't taste budget. Score!"
  },
  {
    id: "prisma-cola",
    name: "Coca-Cola",
    store: "Prisma",
    brand: "Coca-Cola",
    category: "drinks",
    price: 2.49,
    unit: "L",
    unitSize: 1.5,
    pricePerUnit: 1.66,
    isStoreBrand: false,
    tags: ["beverage", "soda"],
    description: "Classic Coke. For those late-night study sessions."
  },
  {
    id: "lidl-cola",
    name: "Freeway Cola",
    store: "Lidl",
    brand: "Freeway",
    category: "drinks",
    price: 0.79,
    unit: "L",
    unitSize: 1.5,
    pricePerUnit: 0.53,
    isStoreBrand: true,
    tags: ["beverage", "soda"],
    description: "Tastes like cola, costs like water. Student approved!"
  },

  // COFFEE
  {
    id: "prisma-paulig-coffee",
    name: "Paulig Classic Coffee",
    store: "Prisma",
    brand: "Paulig",
    category: "coffee",
    price: 5.99,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 11.98,
    isStoreBrand: false,
    tags: ["beverage"],
    description: "Finnish coffee icon. Fuel for those 8am lectures!"
  },
  {
    id: "lidl-coffee",
    name: "Bellarom Coffee",
    store: "Lidl",
    brand: "Bellarom",
    category: "coffee",
    price: 3.99,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 7.98,
    isStoreBrand: true,
    tags: ["beverage"],
    description: "Cheap coffee that still wakes you up. Can't complain!"
  },
  {
    id: "sale-pirkka-coffee",
    name: "Pirkka Coffee",
    store: "Sale",
    brand: "Pirkka",
    category: "coffee",
    price: 4.49,
    unit: "pack",
    unitSize: 500,
    pricePerUnit: 8.98,
    isStoreBrand: true,
    tags: ["beverage"],
    description: "Solid everyday coffee at a fair price."
  },
];

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserPreferences {
  nearbyStores: Store[];
  dietaryPreferences: string[];
}

export interface Alternative {
  type: "same-store" | "other-store";
  product: Product;
  savings: number;
  savingsPercent: number;
  explanation: string;
}

export interface ProductWithAlternatives {
  original: Product;
  sameStoreAlternatives: Alternative[];
  otherStoreAlternatives: Alternative[];
}

// Category information with emojis and descriptions
export interface CategoryInfo {
  name: Category;
  label: string;
  emoji: string;
  description: string;
}

export const categories: CategoryInfo[] = [
  { name: "milk", label: "Milk & Dairy", emoji: "🥛", description: "Milk, yogurt, and dairy products" },
  { name: "bread", label: "Bread", emoji: "🍞", description: "Fresh bread and bakery items" },
  { name: "fruits", label: "Fruits", emoji: "🍎", description: "Fresh fruits" },
  { name: "vegetables", label: "Vegetables", emoji: "🥕", description: "Fresh veggies" },
  { name: "eggs", label: "Eggs", emoji: "🥚", description: "Fresh eggs" },
  { name: "chicken", label: "Chicken", emoji: "🍗", description: "Fresh chicken" },
  { name: "cheese", label: "Cheese", emoji: "🧀", description: "Various cheeses" },
  { name: "pasta", label: "Pasta", emoji: "🍝", description: "Pasta and noodles" },
  { name: "rice", label: "Rice", emoji: "🍚", description: "Rice and grains" },
  { name: "sauce", label: "Sauces", emoji: "🥫", description: "Cooking sauces" },
  { name: "yogurt", label: "Yogurt", emoji: "🥤", description: "Yogurt varieties" },
  { name: "drinks", label: "Drinks", emoji: "🧃", description: "Juices and soft drinks" },
  { name: "coffee", label: "Coffee", emoji: "☕", description: "Coffee beans and grounds" },
  { name: "cereal", label: "Cereal", emoji: "🥣", description: "Breakfast cereals" },
  { name: "snacks", label: "Snacks", emoji: "🍿", description: "Chips and snacks" },
];

// Helper function to search products
export function searchProducts(query: string, store?: Store): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(p => {
    const matchesQuery = 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.brand.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery);
    const matchesStore = !store || p.store === store;
    return matchesQuery && matchesStore;
  });
}

// Helper function to get products by category
export function getProductsByCategory(category: Category): Product[] {
  return products.filter(p => p.category === category);
}

// Helper function to get popular/featured products
export function getFeaturedProducts(limit: number = 8): Product[] {
  // Return a mix of popular items from different categories
  const featured = [
    products.find(p => p.id === "lidl-milbona-milk-1"),
    products.find(p => p.id === "lidl-eggs"),
    products.find(p => p.id === "lidl-bananas"),
    products.find(p => p.id === "lidl-combino-pasta"),
    products.find(p => p.id === "prisma-prisma-yogurt"),
    products.find(p => p.id === "sale-carrots"),
    products.find(p => p.id === "lidl-rice"),
    products.find(p => p.id === "lidl-coffee"),
  ].filter(Boolean) as Product[];
  
  return featured.slice(0, limit);
}

// AI FUNCTION 1: Get cheaper alternatives in the same store
// In a real app, this would call an AI API to understand product similarity
export function getSameStoreAlternatives(product: Product): Alternative[] {
  const alternatives = products.filter(p => 
    p.store === product.store &&
    p.category === product.category &&
    p.id !== product.id &&
    p.price < product.price &&
    Math.abs(p.unitSize - product.unitSize) / product.unitSize <= 0.1 // Within 10% of size
  );

  return alternatives.map(alt => ({
    type: "same-store" as const,
    product: alt,
    savings: product.price - alt.price,
    savingsPercent: ((product.price - alt.price) / product.price) * 100,
    explanation: `${alt.brand} is ${alt.isStoreBrand ? 'the store brand' : 'another option'}. ${alt.description || 'Good alternative for everyday use.'}`
  })).sort((a, b) => b.savings - a.savings);
}

// AI FUNCTION 2: Get cheaper alternatives in other stores
// In a real app, this would call an AI API to match products across stores
export function getOtherStoreAlternatives(product: Product, nearbyStores: Store[]): Alternative[] {
  const alternatives = products.filter(p => 
    p.store !== product.store &&
    nearbyStores.includes(p.store) &&
    p.category === product.category &&
    p.price < product.price &&
    Math.abs(p.unitSize - product.unitSize) / product.unitSize <= 0.1
  );

  return alternatives.map(alt => ({
    type: "other-store" as const,
    product: alt,
    savings: product.price - alt.price,
    savingsPercent: ((product.price - alt.price) / product.price) * 100,
    explanation: `At ${alt.store}, ${alt.brand} ${alt.name} costs €${alt.price.toFixed(2)}. ${alt.description || 'Similar quality product.'}`
  })).sort((a, b) => b.savings - a.savings);
}

// AI FUNCTION 3: Get all alternatives for a product
export function getProductAlternatives(product: Product, nearbyStores: Store[]): ProductWithAlternatives {
  return {
    original: product,
    sameStoreAlternatives: getSameStoreAlternatives(product),
    otherStoreAlternatives: getOtherStoreAlternatives(product, nearbyStores)
  };
}

// AI FUNCTION 4: Generate savings summary
// In a real app, this would use AI to generate natural language summaries
export function generateSavingsSummary(
  originalTotal: number,
  sameStoreSavings: number,
  multiStoreSavings: number,
  optimizedStores: { store: Store; itemCount: number; total: number }[]
): string {
  const sameStoreTotal = originalTotal - sameStoreSavings;
  const multiStoreTotal = originalTotal - multiStoreSavings;

  let summary = "";
  
  if (sameStoreSavings > 0) {
    summary += `If you switch to store-brand alternatives where available, you'll save €${sameStoreSavings.toFixed(2)} while shopping at the same stores. `;
  }

  if (multiStoreSavings > sameStoreSavings) {
    const extraSavings = multiStoreSavings - sameStoreSavings;
    const storeNames = optimizedStores.map(s => s.store).join(", ");
    summary += `If you're willing to visit multiple stores (${storeNames}), you can save an additional €${extraSavings.toFixed(2)}, bringing your total savings to €${multiStoreSavings.toFixed(2)}. `;
  }

  if (multiStoreSavings > 0) {
    const percentSaved = (multiStoreSavings / originalTotal * 100).toFixed(0);
    summary += `That's ${percentSaved}% off your original shopping list!`;
  } else {
    summary += "Your current selections are already optimized! Great choices.";
  }

  return summary;
}
