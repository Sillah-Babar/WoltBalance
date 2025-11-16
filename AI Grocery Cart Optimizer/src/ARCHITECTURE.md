# SaveSmart Architecture

Visual overview of the application structure and data flow.

---

## 📐 Application Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      App.tsx                            │
│                  (Main Container)                       │
│                                                          │
│  State Management:                                      │
│  • currentScreen: Screen                                │
│  • preferences: UserPreferences                         │
│  • cart: CartItem[]                                     │
│  • selectedAlternatives: Map<string, Alternative>      │
└─────────────────────────────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Onboarding   │  │   Search     │  │    Cart      │
│   Screen     │  │   Screen     │  │   Screen     │
└──────────────┘  └──────────────┘  └──────────────┘
        │                  │                  │
        │                  ▼                  │
        │          ┌──────────────┐          │
        │          │ mockData.ts  │◄─────────┤
        │          │  (Products)  │          │
        │          └──────────────┘          │
        │                                     │
        └─────────────────┬───────────────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │  Recommendations      │
              │      Screen           │
              │                       │
              │  AI Functions:        │
              │  • getSameStore...()  │
              │  • getOtherStore...() │
              └───────────────────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │  Multi-Store Summary  │
              │      Screen           │
              │                       │
              │  AI Functions:        │
              │  • generateSummary()  │
              └───────────────────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │   Success Screen      │
              └───────────────────────┘
```

---

## 🔄 User Flow & Screen Transitions

```
START
  │
  ▼
┌─────────────────────┐
│   ONBOARDING        │  User enters:
│                     │  • Weekly budget (€)
│  [Budget Input]     │  • Nearby stores (checkboxes)
│  [Store Selection]  │  • Dietary prefs (optional)
│  [Preferences]      │
│                     │
│  [Start Building]───┼─────────────┐
└─────────────────────┘             │
                                    │
                    ┌───────────────┘
                    │
                    ▼
         ┌─────────────────────┐
    ┌────│   SEARCH & ADD      │
    │    │                     │  User can:
    │    │  [Search Bar]       │  • Search products
    │    │  [Product List]     │  • View details
    │    │  [Add to Cart]      │  • Add to cart
    │    │                     │
    │    │  [← Back to Cart]   │
    │    └─────────────────────┘
    │              │
    │              │
    │              ▼
    │    ┌─────────────────────┐
    │◄───│   CART OVERVIEW     │
    │    │                     │  Shows:
    │    │  [Budget Tracker]   │  • Items by store
    │    │  [Items List]       │  • Budget progress
    │    │  [AI Insights]      │  • Savings hints
    │    │                     │
    │    │  [+ Add More]───────┤  (loops back to search)
    │    │  [✨ Optimize AI]   │
    │    └─────────────────────┘
    │              │
    │              │
    │              ▼
    │    ┌─────────────────────┐
    │    │  RECOMMENDATIONS    │
    │    │                     │  AI shows:
    │    │  [Same Store Tab]   │  • Cheaper alternatives
    │    │  [Other Stores Tab] │  • Savings amounts
    │    │                     │  • Product explanations
    │    │  [Select Options]   │
    │    │                     │  User can:
    │    │  [Apply Changes]────┼───┐  • Select alternatives
    │    │  [View Multi-Store] │   │  • View summaries
    │    └─────────────────────┘   │
    │              │                │
    │              │                │ (applies & back to cart)
    │              ▼                │
    │    ┌─────────────────────┐   │
    │    │  MULTI-STORE        │   │
    │    │  SUMMARY            │   │
    │    │                     │   │  Shows:
    │    │  [Total Savings]    │   │  • Store-by-store plan
    │    │  [Store Groups]     │   │  • Savings breakdown
    │    │  [AI Summary Text]  │   │  • Shopping tips
    │    │  [Shopping Tips]    │   │
    │    │                     │   │
    │    │  [← Back]───────────┼───┤
    │    │  [✓ Save Plan]      │   │
    │    └─────────────────────┘   │
    │              │                │
    │              ▼                │
    │    ┌─────────────────────┐   │
    │    │   SUCCESS           │   │
    │    │                     │   │  Options:
    │    │  [✓ Saved!]         │   │  • View cart
    │    │                     │   │  • Start new cart
    │    │  [View Cart]────────┼───┘
    │    │  [New Cart]         │
    └────└─────────────────────┘
```

---

## 💾 Data Models

### UserPreferences
```typescript
{
  weeklyBudget: number,        // e.g. 50 (euros)
  nearbyStores: Store[],       // e.g. ["Prisma", "Lidl"]
  dietaryPreferences: string[] // e.g. ["Halal-friendly", "Lactose-free"]
}
```

### Product
```typescript
{
  id: string,              // "prisma-valio-milk-1"
  name: string,            // "Valio Milk"
  store: Store,            // "Prisma"
  brand: string,           // "Valio"
  category: Category,      // "milk"
  price: number,           // 1.39
  unit: Unit,              // "L"
  unitSize: number,        // 1
  pricePerUnit: number,    // 1.39 (calculated)
  isStoreBrand: boolean,   // false
  tags: string[],          // ["full-fat"]
  description?: string     // AI explanation text
}
```

### CartItem
```typescript
{
  product: Product,
  quantity: number
}
```

### Alternative
```typescript
{
  type: "same-store" | "other-store",
  product: Product,
  savings: number,           // 0.44 (euros)
  savingsPercent: number,    // 31.65 (percent)
  explanation: string        // AI-generated text
}
```

---

## 🤖 AI Function Flow

### Function 1: getSameStoreAlternatives()
```
INPUT: product: Product
  │
  ├─ Filter by: same store, same category
  ├─ Filter by: price < original price
  ├─ Filter by: size within ±10%
  │
OUTPUT: Alternative[] (sorted by savings)
```

### Function 2: getOtherStoreAlternatives()
```
INPUT: product: Product, nearbyStores: Store[]
  │
  ├─ Filter by: different store (in nearby list)
  ├─ Filter by: same category
  ├─ Filter by: price < original price
  ├─ Filter by: size within ±10%
  │
OUTPUT: Alternative[] (sorted by savings)
```

### Function 3: getProductAlternatives()
```
INPUT: product: Product, nearbyStores: Store[]
  │
  ├─ Call getSameStoreAlternatives(product)
  ├─ Call getOtherStoreAlternatives(product, nearbyStores)
  │
OUTPUT: {
  original: Product,
  sameStoreAlternatives: Alternative[],
  otherStoreAlternatives: Alternative[]
}
```

### Function 4: generateSavingsSummary()
```
INPUT: 
  - originalTotal: number
  - sameStoreSavings: number
  - multiStoreSavings: number
  - optimizedStores: { store, itemCount, total }[]
  │
  ├─ Calculate percentages
  ├─ Identify best savings opportunities
  ├─ Generate natural language text
  │
OUTPUT: string (2-4 sentences)
```

---

## 🎨 Component Hierarchy

```
App
├── Toaster (notifications)
│
└── Screen Router (conditionally renders based on currentScreen)
    │
    ├── OnboardingScreen
    │   ├── Card (budget input)
    │   ├── Card (store selection)
    │   │   └── Checkbox[] (one per store)
    │   ├── Card (dietary preferences)
    │   │   └── Checkbox[] (one per preference)
    │   └── Button (start)
    │
    ├── SearchScreen
    │   ├── Input (search bar)
    │   ├── Product Cards[]
    │   │   ├── Badge (store, tags)
    │   │   └── Button (add to cart)
    │   └── Dialog (product details)
    │       ├── Product info
    │       └── AI explanation
    │
    ├── CartScreen
    │   ├── Card (budget tracker)
    │   │   └── Progress (visual bar)
    │   ├── Store Groups[]
    │   │   └── Cart Item Cards[]
    │   │       ├── AI insight pill
    │   │       ├── Quantity controls
    │   │       └── Remove button
    │   ├── Button (add more)
    │   └── Button (optimize)
    │
    ├── RecommendationsScreen
    │   ├── Card (savings summary)
    │   ├── Product Cards[]
    │   │   ├── Original product display
    │   │   └── Tabs (same-store vs other-stores)
    │   │       └── Alternative Cards[]
    │   │           ├── Checkbox (selection)
    │   │           ├── Savings badge
    │   │           └── Explanation button
    │   ├── Dialog (product explanation)
    │   └── Buttons (apply / view multi-store)
    │
    ├── MultiStoreSummaryScreen
    │   ├── Card (total savings)
    │   ├── Card (AI summary)
    │   ├── Store Group Cards[]
    │   │   └── Item list with prices
    │   ├── Card (shopping tips)
    │   └── Button (save plan)
    │
    └── SuccessScreen
        ├── Success icon
        ├── Confirmation text
        ├── Button (view cart)
        └── Button (start new)
```

---

## 📦 File Dependencies

```
App.tsx
├── imports: React (useState)
├── imports: Screen Components
│   ├── OnboardingScreen.tsx
│   │   └── imports: Button, Label, Checkbox, Card
│   ├── SearchScreen.tsx
│   │   └── imports: Button, Badge, Card, Dialog
│   ├── CartScreen.tsx
│   │   └── imports: Button, Card, Badge, Progress
│   ├── RecommendationsScreen.tsx
│   │   └── imports: Button, Card, Badge, Tabs, Dialog
│   └── MultiStoreSummaryScreen.tsx
│       └── imports: Button, Card, Badge, Separator
├── imports: Toaster, toast (sonner)
└── imports: Data Models & Functions
    └── data/mockData.ts
        ├── exports: Types (Product, CartItem, etc.)
        ├── exports: Data (products[], stores[])
        └── exports: AI Functions
            ├── searchProducts()
            ├── getSameStoreAlternatives()
            ├── getOtherStoreAlternatives()
            ├── getProductAlternatives()
            └── generateSavingsSummary()
```

---

## 🔌 Integration Points (Future)

### Frontend → Backend API
```
┌─────────────────┐
│   React App     │
│   (Frontend)    │
└────────┬────────┘
         │ HTTP/REST
         ▼
┌─────────────────┐
│   API Gateway   │
│   (Backend)     │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
┌─────┐   ┌─────┐
│ DB  │   │ AI  │
│     │   │ API │
└─────┘   └─────┘
```

### API Endpoints (Proposed)
```
GET  /api/products?search={query}&store={store}
GET  /api/products/{id}
POST /api/ai/same-store-alternatives
POST /api/ai/cross-store-alternatives
POST /api/ai/generate-summary
POST /api/ai/explain-product
GET  /api/stores?lat={lat}&lng={lng}
POST /api/carts (save cart)
GET  /api/carts/{userId}
```

---

## 🎯 State Management Flow

```
User Action → Handler Function → State Update → UI Re-render

Example: Adding to Cart
┌──────────────────┐
│ User clicks      │
│ "Add to Cart"    │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ handleAddToCart()│  1. Check if item exists
│                  │  2. Update quantity or add new
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ setCart([...])   │  State update triggers re-render
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ CartScreen       │  UI updates with new item
│ re-renders       │
└──────────────────┘
```

---

## 🔄 Data Transformation Pipeline

```
RAW PRODUCT DATA (mockData.ts)
         │
         ▼
     Search/Filter
         │
         ▼
   DISPLAYED PRODUCTS (SearchScreen)
         │
         │ (user selects)
         ▼
    CART ITEMS (CartScreen)
         │
         │ (AI processing)
         ▼
  PRODUCT WITH ALTERNATIVES (RecommendationsScreen)
         │
         │ (user selects)
         ▼
  OPTIMIZED CART (MultiStoreSummaryScreen)
         │
         │ (user confirms)
         ▼
  FINAL SHOPPING LIST (SuccessScreen)
```

---

## 🎨 Styling Architecture

```
globals.css
├── CSS Variables (colors, spacing)
├── Base Typography (h1, h2, p, etc.)
└── Tailwind Configuration

       ▼ (applied to)

Component Classes
├── Utility Classes (px-4, py-3, bg-green-600)
├── Responsive Classes (md:, lg:)
└── State Classes (hover:, focus:, disabled:)

       ▼ (rendered as)

HTML/JSX Elements
```

---

## 🧪 Testing Flow

```
UNIT TESTS (Future)
├── AI Functions
│   ├── getSameStoreAlternatives() → correct filtering
│   ├── getOtherStoreAlternatives() → correct cross-store matching
│   └── generateSavingsSummary() → accurate calculations
│
INTEGRATION TESTS (Future)
├── Add to cart flow
├── Optimization flow
└── Multi-store summary generation
│
MANUAL TESTING (Current)
└── User Scenarios (see USER_SCENARIOS.md)
    ├── Persona 1: Maria
    ├── Persona 2: Ahmed
    ├── Persona 3: Lisa
    └── Persona 4: Tom
```

---

## 📊 Performance Considerations

### Current (Prototype)
- ✅ All data in-memory (fast)
- ✅ No network calls (instant)
- ✅ Simple filtering (< 1ms)
- ❌ No caching needed
- ❌ No pagination needed

### Production (Future)
- 🔄 Product data from API (cache with Redis)
- 🔄 AI calls async (show loading states)
- 🔄 Debounce search input (300ms)
- 🔄 Pagination for large result sets
- 🔄 Image optimization (lazy loading)

---

## 🔐 Security Architecture (Future)

```
┌─────────────────┐
│   Frontend      │
│   (Public)      │
└────────┬────────┘
         │ HTTPS
         │ JWT Token
         ▼
┌─────────────────┐
│   API Gateway   │
│   Auth Middleware
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Backend       │
│   Services      │
│   • Rate limiting
│   • Input validation
│   • SQL injection protection
└─────────────────┘
```

---

## 📈 Scalability Path

```
v1.0 (Current)
└── Static mock data, single user, no persistence

v2.0
└── Real product API, user accounts, cart persistence

v3.0
└── AI integration, recommendations engine, price tracking

v4.0
└── Multi-tenant, analytics, mobile app, admin dashboard

v5.0
└── ML models, predictive shopping, social features
```

---

This architecture supports the current prototype and provides a clear path for scaling to production. All components are modular and can be enhanced independently.
