# Student SaveSmart – AI Grocery Cart Optimizer

A mobile-first web application designed for international students in Finland to optimize their grocery shopping across multiple supermarkets (K-Market, Prisma, Sale, Lidl).

```
🛒 Student Problem → 🤖 AI Solution → 💰 Save 20-40%

1. Setup Budget & Stores → 2. Build Cart → 3. Get AI Recommendations → 4. Save Money!
```

**🚀 [Quick Start Guide](QUICK_START.md)** | **🤖 [AI Integration](AI_INTEGRATION_GUIDE.md)** | **👥 [User Scenarios](USER_SCENARIOS.md)** | **🏗️ [Architecture](ARCHITECTURE.md)**

---

## 🎯 Problem Statement

International students in Finland face:
- High grocery costs across confusing supermarket options
- Difficulty knowing which store has the best prices for specific products
- Uncertainty about when cheaper alternatives exist (store brands vs. premium brands)
- Limited time and budget to compare prices manually

## ✨ Solution

SaveSmart uses AI to:
1. Suggest cheaper alternatives within the same store
2. Show where products are cheaper at other nearby stores
3. Calculate and visualize total potential savings
4. Provide context-aware product explanations for students new to Finland

## 📱 User Flows

### 1. Onboarding & Setup
- Set weekly grocery budget (€)
- Select nearby stores (K-Market, Prisma, Sale, Lidl)
- Choose dietary preferences (Vegetarian, Halal-friendly, Lactose-free, No Pork)

### 2. Product Search & Add to Cart
- Search for products by name or category
- View product details: store, brand, price, unit price, tags
- Get AI-powered product descriptions explaining Finnish brands
- Add items to cart with one tap

### 3. Cart Overview with AI Insights
- See all cart items grouped by store
- Track spending against weekly budget
- View AI insights showing potential savings for each item
- Quick quantity adjustments and item removal

### 4. AI Optimization & Recommendations
- View cheaper alternatives for each cart item:
  - **Same Store**: Switch to store brands or on-sale items
  - **Other Stores**: Find the same product cheaper elsewhere
- See savings amount and percentage for each alternative
- Select which alternatives to accept
- Compare same-store vs multi-store savings totals

### 5. Multi-Store Summary
- Final optimized shopping plan broken down by store
- Visual comparison: Original vs Optimized pricing
- AI-generated natural language summary of savings
- Shopping tips for visiting multiple stores

## 🤖 AI Integration Points

All AI features currently use **mock implementations** with clear annotations. In production, these would connect to AI APIs:

### AI Function 1: Same-Store Alternatives
**Location**: `/data/mockData.ts` - `getSameStoreAlternatives()`

**Purpose**: Find cheaper products in the same store
- Current: Rule-based category matching
- Production: AI API understands product similarity, quality tiers, and substitutability

```typescript
// Production API Call
POST /api/ai/same-store-alternatives
Input: { product: Product, store: Store }
Output: Alternative[]
```

### AI Function 2: Cross-Store Alternatives
**Location**: `/data/mockData.ts` - `getOtherStoreAlternatives()`

**Purpose**: Match products across different stores
- Current: Simple category filtering
- Production: AI recognizes brand equivalents and quality matches

```typescript
// Production API Call
POST /api/ai/cross-store-alternatives
Input: { product: Product, nearbyStores: Store[] }
Output: Alternative[]
```

### AI Function 3: Savings Summary Generation
**Location**: `/data/mockData.ts` - `generateSavingsSummary()`

**Purpose**: Create natural language explanations of savings
- Current: Template-based text
- Production: LLM generates personalized summaries

```typescript
// Production API Call
POST /api/ai/generate-summary
Input: { originalTotal, sameStoreSavings, multiStoreSavings, stores }
Output: string
```

### AI Function 4: Product Explanations
**Location**: Product descriptions throughout UI

**Purpose**: Help international students understand Finnish brands
- Current: Pre-written descriptions
- Production: Dynamic AI explanations based on user context

```typescript
// Production API Call
POST /api/ai/explain-product
Input: { product: Product, userContext: UserPreferences }
Output: string
```

## 🛠️ Technical Stack

- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS v4.0
- **UI Components**: shadcn/ui
- **State Management**: React hooks (useState)
- **Icons**: Lucide React
- **Notifications**: Sonner

## 📂 Project Structure

```
/
├── App.tsx                          # Main app with screen routing
├── components/
│   ├── OnboardingScreen.tsx         # Budget & preferences setup
│   ├── SearchScreen.tsx             # Product search & add to cart
│   ├── CartScreen.tsx               # Cart overview with AI insights
│   ├── RecommendationsScreen.tsx    # AI alternative suggestions
│   ├── MultiStoreSummaryScreen.tsx  # Final optimized shopping plan
│   └── ui/                          # shadcn components
├── data/
│   └── mockData.ts                  # Mock data & AI functions
└── styles/
    └── globals.css                  # Global styles & design tokens
```

## 🎨 Design System

### Color Palette
- **Primary**: Green (#16a34a) - Represents savings and success
- **Secondary**: Blue (#2563eb) - Trust and optimization
- **Accent**: Amber (#f59e0b) - Highlights potential savings
- **Neutrals**: Gray scale for text and backgrounds

### Typography
- Clean, readable sans-serif
- Large touch targets (minimum 44x44px)
- Clear hierarchy: prices are emphasized
- Friendly, student-focused microcopy

### Components
- **Product Cards**: Show name, brand, price, store, tags
- **Savings Badges**: Highlight discount amounts and percentages
- **AI Insight Pills**: Inline suggestions with context
- **Budget Tracker**: Visual progress bar against weekly budget
- **Store Badges**: Quick visual identification of supermarkets

## 📊 Mock Data

The app includes realistic mock data for Finnish supermarkets:

### Stores
- K-Market
- Prisma
- Sale
- Lidl

### Product Categories
- Milk (Valio, store brands, lactose-free options)
- Bread (Fazer rye bread, toast, store brands)
- Pasta (Barilla, Combino, Pirkka)
- Sauce (Dolmio, store brands)
- Cereal (Kellogg's, store brands)
- Chicken (Fresh, various quality tiers)
- Cheese (Valio Edam, store brands)
- Snacks (Taffel chips, budget options)

Each product includes:
- Realistic Finnish brand names
- Accurate price ranges
- Store brand vs premium brand options
- Unit sizes and price-per-unit calculations
- Helpful descriptions for international students

## 🚀 Future Enhancements

### AI-Powered Features
1. **Smart Search**: "I want to make pasta" → suggests complementary items
2. **Dietary Intelligence**: Auto-exclude items based on preferences
3. **Price Trends**: "This item is usually cheaper next week"
4. **Recipe Suggestions**: "With these items, you can make 3 meals"
5. **Budget Forecasting**: "At your current rate, you'll save €20/month"

### User Features
1. **Shopping Lists**: Save and reuse common grocery lists
2. **Store Locator**: Map integration with nearest stores
3. **Price Alerts**: Notifications when products go on sale
4. **Shared Carts**: Roommates can collaborate on shopping
5. **Receipt Scanner**: Import past purchases to track spending

### Technical Improvements
1. **Backend API**: Real product database with live prices
2. **User Authentication**: Personal accounts and preferences
3. **Data Caching**: Offline support for product browsing
4. **Analytics**: Track savings over time
5. **Multi-language**: Support for multiple languages

## 💡 Usage Tips

### For Students
- Update your weekly budget based on actual spending
- Mark all nearby stores you can realistically visit
- Use dietary preferences to filter out unsuitable products
- Start with same-store savings before trying multi-store trips
- Check opening hours before visiting multiple stores

### For Developers
- All AI touchpoints are clearly marked with comments
- Mock functions return realistic data structures
- Replace mock functions with actual API calls as needed
- Product descriptions are internationalization-ready
- Design is mobile-first but responsive to larger screens

## 📝 Notes

- This is a **frontend prototype** with mock data
- No backend or database required to run
- All AI features use rule-based mock implementations
- Product prices and availability are fictional but realistic
- Designed specifically for the Finnish grocery market

## 🎓 Target Audience

International students in Finland who:
- Are on a tight budget
- Are unfamiliar with Finnish supermarket brands
- Want to maximize savings without spending hours comparing prices
- Are comfortable using digital tools
- Care about both price and acceptable quality

---

**Built with ❤️ for students trying to make their money go further in Finland**
