# Quick Start Guide

Get SaveSmart up and running in 2 minutes!

---

## 🚀 Running the App

The app is already running! It's a React + TypeScript application using:
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Mock data** for Finnish grocery products

Simply interact with the app to see all features in action.

---

## 📱 User Flow Walkthrough

### Step 1: Onboarding (Setup)
**What you'll see**: Welcome screen with SaveSmart logo

**Actions**:
1. Set your weekly budget (e.g., €50)
2. Select nearby stores:
   - ✅ K-Market
   - ✅ Prisma
   - ✅ Sale
   - ✅ Lidl
3. (Optional) Choose dietary preferences:
   - Vegetarian
   - Halal-friendly
   - Lactose-free
   - No Pork
4. Click **"Start Building My Cart"**

---

### Step 2: Search Products
**What you'll see**: Search bar with placeholder text

**Try searching for**:
- `milk` - See options from different stores and brands
- `bread` - Try Fazer vs store brands
- `pasta` - Compare Barilla vs budget options
- `chicken` - Check price differences
- `cheese` - Valio vs alternatives

**Actions**:
1. Type a product name
2. Click on any product to see details
3. Click **"Add to Cart"** (or the ➕ button)
4. Repeat for 4-5 products
5. Once done, click the ← back arrow to view cart

---

### Step 3: Cart Overview
**What you'll see**: Your items grouped by store, budget tracker, AI insights

**Notice**:
- 💰 Budget tracker shows how much of your €50 you've spent
- ⚠️ Yellow pills showing "Save €X in same store" or "Cheaper in Lidl"
- Items grouped by which store they're from

**Actions**:
1. Review your items
2. (Optional) Adjust quantities with +/- buttons
3. (Optional) Remove items with 🗑️ trash icon
4. Click **"Optimize My Cart with AI"** ✨

---

### Step 4: AI Recommendations
**What you'll see**: Side-by-side comparison of your choices vs cheaper alternatives

**Key Features**:
- **Two tabs**: "Same Store" and "Other Stores"
- **Green savings badges**: "Save €0.44 (32% off)"
- **Explanations**: Click "Why is this cheaper?" to learn about products
- **Selection**: Click cards to select alternatives

**Try this**:
1. Click **"Select All Same Store"** - see total savings
2. Then click **"Select Best Deals"** - see even more savings!
3. Click on individual alternative cards to select specific ones
4. Click the ℹ️ "Why is this cheaper?" to see AI explanations
5. Click **"View Multi-Store Shopping Plan"**

---

### Step 5: Multi-Store Summary
**What you'll see**: Your optimized shopping route

**Notice**:
- 💚 Total savings in euros and percentage
- 📍 Which store to buy what at (Store 1, Store 2, etc.)
- 🤖 AI-generated summary in plain language
- 💡 Shopping tips

**Example AI Summary**:
> "If you switch to store-brand alternatives where available, you'll save €4.20 while shopping at the same stores. If you're willing to visit multiple stores (Prisma, Lidl), you can save an additional €2.10, bringing your total savings to €6.30. That's 37% off your original shopping list!"

**Actions**:
1. Review the plan
2. Click **"Save This Plan"** ✅

---

### Step 6: Success!
**What you'll see**: Confirmation screen

**Actions**:
- Click **"View My Cart"** to see your optimized cart
- Or **"Start New Cart"** to shop again

---

## 🎨 Design Highlights

### Color System
- **Green**: Savings, success, primary actions
- **Blue**: AI features, optimization
- **Amber/Yellow**: Warnings, savings opportunities
- **Gray**: Neutral content

### Mobile-First
- Designed for iPhone-sized screens (375px-430px)
- Large touch targets (minimum 44x44px)
- One-handed operation friendly
- Smooth scrolling for all screens

### Typography
- Clear hierarchy (h1 > h2 > h3 > body)
- Prices are emphasized and easy to scan
- Friendly, student-focused language

---

## 🤖 AI Features Demonstrated

All of these use **mock implementations** - see `/data/mockData.ts` for code:

### 1. Same-Store Alternatives
**Location**: Recommendations screen → "Same Store" tab
**Logic**: Finds cheaper products in the same store, same category, similar size
**Example**: Valio Milk (€1.39) → Prisma Milk (€0.95)

### 2. Cross-Store Alternatives
**Location**: Recommendations screen → "Other Stores" tab
**Logic**: Finds the same product cheaper at different stores
**Example**: Prisma Milk (€0.95) → Lidl Milbona (€0.89)

### 3. Savings Summary
**Location**: Multi-Store Summary screen
**Logic**: Natural language explanation of savings strategy
**Example**: "If you stick to Prisma and switch to store-brand milk..."

### 4. Product Explanations
**Location**: Search screen → Click product → See description
**Logic**: Contextual info for international students
**Example**: "Milbona is Lidl's store brand. Usually cheaper than Valio but still decent quality."

---

## 📊 Mock Data Overview

### Stores (4)
- **K-Market**: Slightly more expensive, convenience-focused
- **Prisma**: Mid-range pricing, wide selection
- **Sale**: S-Group store, good value
- **Lidl**: Usually cheapest, strong store brands

### Product Categories (8)
- **Milk**: Valio, Milbona, Prisma, Rainbow (1L)
- **Bread**: Fazer, store brands (500g rye bread, toast)
- **Pasta**: Barilla, Combino, Prisma (500g penne)
- **Sauce**: Dolmio, store brands (pasta sauce)
- **Cereal**: Kellogg's, Crownfield, Prisma (corn flakes)
- **Chicken**: Fresh breast fillets (per 0.5kg)
- **Cheese**: Valio Edam, store brands (250g)
- **Snacks**: Taffel chips, budget brands (200g)

### Typical Price Ranges
- **Premium brands**: 30-50% more expensive
- **Store brands**: Usually 20-40% cheaper
- **Lidl**: Generally 10-30% cheaper overall

---

## 🧪 Testing Scenarios

### Quick Test (2 minutes)
1. Set budget to €50
2. Select Prisma and Lidl
3. Add: Valio Milk, Fazer Bread, Barilla Pasta, Kellogg's Cereal
4. Optimize → Select all same-store
5. View multi-store plan
**Expected Result**: Save around €4-6

### Complete Test (5 minutes)
1. Complete onboarding with all stores
2. Add 8-10 products from different categories
3. Mix premium and store brands
4. Try both "Same Store" and "Multi-Store" optimizations
5. Compare savings
**Expected Result**: See 20-40% savings potential

### Edge Cases to Try
- **Empty cart**: Should show helpful message
- **One store only**: Should limit recommendations
- **Product with no alternatives**: Shows "Best Price" badge
- **Budget exceeded**: Shows warning in red

---

## 📱 Browser Compatibility

Optimized for:
- ✅ Chrome (Desktop & Mobile)
- ✅ Safari (Desktop & Mobile)
- ✅ Firefox
- ✅ Edge

Best viewed at:
- Mobile: 375px - 430px width
- Desktop: Centered with max-width 448px

---

## 🔍 Finding Things in the Code

### Main Application Logic
📁 `/App.tsx` - Screen routing, state management, cart operations

### Screen Components
📁 `/components/OnboardingScreen.tsx` - Budget & store selection
📁 `/components/SearchScreen.tsx` - Product search & cart addition
📁 `/components/CartScreen.tsx` - Cart review with AI insights
📁 `/components/RecommendationsScreen.tsx` - AI alternative suggestions
📁 `/components/MultiStoreSummaryScreen.tsx` - Final shopping plan

### Data & AI Functions
📁 `/data/mockData.ts` - All products & AI logic (mock implementations)

### UI Components
📁 `/components/ui/` - shadcn components (button, card, dialog, etc.)

### Styling
📁 `/styles/globals.css` - Global styles, design tokens

### Documentation
📄 `/README.md` - Project overview
📄 `/AI_INTEGRATION_GUIDE.md` - How to implement real AI
📄 `/USER_SCENARIOS.md` - Detailed user testing scenarios
📄 `/QUICK_START.md` - This file!

---

## 💡 Tips for Demonstrating

### Do
- ✅ Show the complete flow from onboarding to final plan
- ✅ Point out the AI insights and explanations
- ✅ Emphasize the savings numbers (€ and %)
- ✅ Mention it's designed for international students
- ✅ Highlight mobile-first design

### Don't
- ❌ Say "it's fake" or "just a prototype"
- ❌ Apologize for mock data (it's realistic!)
- ❌ Get stuck explaining technical details
- ❌ Skip the AI optimization step (it's the core feature!)

### Good Talking Points
- "This helps international students navigate Finnish supermarkets"
- "AI finds savings you'd never think to check manually"
- "Save 20-40% by switching to store brands"
- "Clearly shows if visiting multiple stores is worth it"
- "Explains Finnish products in plain language"

---

## 🐛 Known Limitations (By Design)

These are intentional for the prototype:

1. **Mock Data Only**: No real-time prices (would need API integration)
2. **Limited Products**: ~40 products vs thousands in real stores
3. **Simple Search**: String matching only (real AI would be semantic)
4. **No Persistence**: Refresh loses your cart (would need database)
5. **No Authentication**: Anyone can use it (would need user accounts)

See `/AI_INTEGRATION_GUIDE.md` for production roadmap.

---

## 🎯 Key Metrics to Observe

When testing, notice:
- ⏱️ **Time to first cart item**: Should be < 30 seconds
- 💰 **Savings found**: Typically 20-40% for mixed carts
- 🤔 **AI accuracy**: Alternatives should make sense
- 📱 **Mobile UX**: Everything easily tappable
- 😊 **User delight**: Savings visualization is satisfying

---

## ❓ FAQ

**Q: Why do prices vary by store?**
A: This reflects reality - K-Market is usually more expensive, Lidl is cheapest.

**Q: Are these real Finnish products?**
A: Yes! Valio, Fazer, Pirkka, etc. are all real brands. Prices are realistic estimates.

**Q: Why suggest store brands?**
A: They're usually 20-40% cheaper with similar quality - perfect for students on a budget.

**Q: Can I use this in a real store?**
A: Not yet! This is a prototype with mock data. Production would need real-time price APIs.

**Q: How does the AI work?**
A: Currently it's rule-based matching. Real production would use ML models and LLMs. See AI_INTEGRATION_GUIDE.md.

---

## 🚀 Next Steps

1. ✅ **You are here**: Explore the working prototype
2. 📝 **Feedback**: Try all user scenarios in USER_SCENARIOS.md
3. 🎨 **Customization**: Modify mock data or add new products
4. 🤖 **AI Integration**: Follow AI_INTEGRATION_GUIDE.md for production
5. 🌍 **Expansion**: Add more stores, categories, or countries

---

**Happy shopping! 🛒💰✨**
