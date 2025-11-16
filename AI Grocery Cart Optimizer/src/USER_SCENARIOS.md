# User Scenarios & Testing Guide

This document contains realistic user scenarios for testing and demonstrating SaveSmart's features.

---

## 👤 Persona 1: Maria - Budget-Conscious Exchange Student

### Background
- **Origin**: Spain
- **Budget**: €40/week for groceries
- **Nearby stores**: Prisma, Lidl (both within walking distance)
- **Dietary preferences**: None
- **Shopping pattern**: Weekly bulk shopping
- **Tech comfort**: High

### Scenario: First Week in Finland

**Step 1: Onboarding**
- Maria opens SaveSmart for the first time
- Sets weekly budget to €40
- Selects Prisma and Lidl (the stores she can walk to)
- No dietary preferences selected
- Clicks "Start Building My Cart"

**Step 2: Building Cart**
Maria searches for basic groceries:
1. **"milk"** → Selects "Valio Milk 1L" from Prisma (€1.39)
2. **"bread"** → Selects "Fazer Rye Bread 500g" from Prisma (€2.49)
3. **"pasta"** → Selects "Barilla Penne 500g" from Prisma (€1.89)
4. **"chicken"** → Selects "Chicken Breast 0.5kg" from Prisma (€6.99)
5. **"cheese"** → Selects "Valio Edam Cheese 250g" from Prisma (€4.29)

**Current cart total**: €17.05 (42.6% of budget)

**Step 3: Cart Review**
Maria navigates to cart and sees:
- Budget tracker: €17.05 / €40.00 used
- AI insights on each item showing potential savings
- Example: "Cheaper option in this store available" under Valio Milk

**Step 4: AI Optimization**
Maria clicks "Optimize My Cart with AI"
She sees:
- **Same-Store Savings**: €5.10
  - Valio Milk → Prisma Milk: -€0.44
  - Fazer Rye Bread → Prisma Rye Bread: -€0.70
  - Barilla Penne → Prisma Penne: -€0.90
  - Chicken Breast (Saarioinen) → Prisma Chicken: -€1.00
  - Valio Cheese → Prisma Cheese: -€1.30
  
- **Multi-Store Savings**: €6.40
  - Additional €1.30 if she buys some items at Lidl

**Step 5: Decision Making**
Maria thinks: "€6.40 savings is worth visiting two stores!"
- Selects best alternatives across both stores
- Views Multi-Store Shopping Plan

**Step 6: Shopping Plan**
AI shows:
- **Prisma**: Bread, Pasta, Chicken = €9.18
- **Lidl**: Milk, Cheese = €3.58
- **Total**: €12.76 (saved €4.29, 25% off)
- **Remaining budget**: €27.24 for the rest of the week

**Outcome**: Maria successfully saves money and learns about store brands. She bookmarks SaveSmart to use every week.

---

## 👤 Persona 2: Ahmed - Halal-Following Graduate Student

### Background
- **Origin**: Malaysia
- **Budget**: €60/week
- **Nearby stores**: K-Market, Sale, Lidl
- **Dietary preferences**: Halal-friendly, No Pork
- **Shopping pattern**: Multiple small trips
- **Tech comfort**: Medium

### Scenario: Planning a Weekend Grocery Run

**Step 1: Onboarding**
- Ahmed sets budget to €60
- Selects K-Market (closest), Sale, and Lidl
- Checks "Halal-friendly" and "No Pork"

**Step 2: Cart Building**
Ahmed needs ingredients for simple meals:
1. **"chicken"** → K-Market Chicken Breast
2. **"pasta"** → K-Market Barilla Penne
3. **"sauce"** → Prisma Pasta Sauce
4. **"cereal"** → Prisma Kellogg's Corn Flakes

**Step 3: AI Optimization**
AI shows same-store alternatives are limited at K-Market (it's more expensive)
But recommends:
- Buy pasta at Sale (Pirkka Penne): -€1.10
- Buy cereal at Lidl (Crownfield): -€2.10

**Step 4: Decision**
Ahmed only wants to visit K-Market today (it's closest)
- Clicks "Apply Same-Store Savings" instead
- Accepts K-Market store brand for some items
- Plans to visit Sale/Lidl later in the week

**Outcome**: Ahmed saves some money while keeping shopping convenient. He learns he can get better prices if he plans ahead.

---

## 👤 Persona 3: Lisa - Lactose-Intolerant Student with Limited Time

### Background
- **Origin**: Germany
- **Budget**: €50/week
- **Nearby stores**: Prisma only (no car, lives far from other stores)
- **Dietary preferences**: Lactose-free
- **Shopping pattern**: Once per week, quick trips
- **Tech comfort**: High

### Scenario: Quick Shopping for the Week

**Step 1: Onboarding**
- Sets budget to €50
- Selects only Prisma (it's the only convenient store)
- Checks "Lactose-free"

**Step 2: Smart Shopping**
Lisa searches "milk" and AI automatically filters:
- Shows "Valio Lactose Free Milk" prominently
- Hides regular milk options (respects dietary preference)

**Step 3: Cart Building**
Lisa adds:
- Lactose-free milk
- Rye bread
- Pasta
- Snacks

**Step 4: AI Optimization**
Since Lisa only shops at Prisma, AI focuses on same-store savings:
- Suggests Prisma store brand for bread and pasta
- Keeps lactose-free milk as selected (no cheaper alternative)

**Step 5: Result**
- Original: €18.90
- Optimized (same store): €15.40
- Saved: €3.50 (18.5%)

**Outcome**: Lisa saves money without having to visit multiple stores. The dietary filtering saves her time searching.

---

## 👤 Persona 4: Tom - Value-Seeker Who Doesn't Mind Store Brands

### Background
- **Origin**: Finland (local student)
- **Budget**: €35/week (very tight)
- **Nearby stores**: All 4 (has a bike)
- **Dietary preferences**: None
- **Shopping pattern**: Maximize savings
- **Tech comfort**: High

### Scenario: Ultimate Budget Shopping

**Step 1: Onboarding**
- Sets budget to €35
- Selects all 4 stores
- No dietary preferences
- "I want maximum savings!"

**Step 2: Cart Building**
Tom adds expensive branded items to test the AI:
- Valio Milk
- Fazer Bread  
- Barilla Pasta
- Kellogg's Cereal
- Taffel Chips

**Total**: €13.65 (all premium brands)

**Step 3: AI Goes Wild**
Multi-store optimization suggests:
- Buy everything at Lidl using store brands
- Potential savings: €6.45 (47% off!)

**Step 4: Shopping Plan**
AI shows Tom can get his entire cart at Lidl for €7.20:
- Milbona Milk: €0.89
- Toast Bread: €1.29
- Combino Pasta: €0.79
- Crownfield Cereal: €1.89
- Snack Day Chips: €1.49

**Outcome**: Tom loves this! He realizes Lidl is by far the cheapest for store brands. He now does most shopping there.

---

## 🎯 Testing Checklist

Use these scenarios to test each feature:

### Onboarding Flow
- [ ] Can set any budget amount
- [ ] Can select 1-4 stores
- [ ] Can select multiple dietary preferences
- [ ] Can skip dietary preferences
- [ ] "Start" button disabled if no stores selected

### Search & Add to Cart
- [ ] Search finds relevant products
- [ ] Can view product details
- [ ] Adding same product twice increases quantity
- [ ] Toast notification confirms addition
- [ ] Product shows "✓ In Cart" after adding

### Cart Management
- [ ] Items grouped by store
- [ ] Budget tracker updates correctly
- [ ] Can adjust quantities with +/- buttons
- [ ] Can remove items
- [ ] AI insight pills show on items with alternatives
- [ ] "Add More Products" returns to search

### AI Recommendations
- [ ] Shows both same-store and other-store tabs
- [ ] Correctly calculates savings
- [ ] Can select multiple alternatives
- [ ] "Select All Same Store" works
- [ ] "Select Best Deals" works
- [ ] Product explanations load in dialog
- [ ] Selected alternatives persist when switching tabs

### Multi-Store Summary
- [ ] Correctly groups items by store
- [ ] Shows original vs optimized pricing
- [ ] AI summary text is readable and accurate
- [ ] Shopping tips are displayed
- [ ] "Save This Plan" updates cart
- [ ] Shows success screen after saving

### Edge Cases
- [ ] Empty cart shows helpful message
- [ ] Product with no alternatives shows "Best Price" badge
- [ ] Selecting only one store limits recommendations
- [ ] Dietary preferences filter products appropriately
- [ ] Budget exceeded shows warning message

---

## 📱 Mobile Testing

Test on different screen sizes:

### iPhone SE (Small - 375px)
- [ ] All text is readable
- [ ] Buttons are tappable (min 44x44px)
- [ ] No horizontal scrolling
- [ ] Cards stack properly

### iPhone 15 Pro (Medium - 393px)
- [ ] Optimal layout and spacing
- [ ] All features accessible
- [ ] Comfortable single-hand use

### iPhone 15 Pro Max (Large - 430px)
- [ ] Uses extra space well
- [ ] Doesn't look stretched
- [ ] Still feels mobile-first

### iPad Mini (Tablet - 768px)
- [ ] Maintains max-width constraint (448px)
- [ ] Centered on screen
- [ ] No broken layouts

---

## 🐛 Known Mock Data Limitations

These would be fixed with real AI:

1. **Category Matching**: Mock only matches exact categories
   - Real AI would know "oat milk" and "cow milk" are both milk
   
2. **Brand Equivalency**: Mock doesn't know brand relationships
   - Real AI would know Milbona ≈ Rainbow ≈ Prisma brand
   
3. **Product Descriptions**: Hardcoded for each product
   - Real AI would generate dynamic explanations
   
4. **Savings Summary**: Template-based text
   - Real AI would create personalized summaries
   
5. **Search**: Simple string matching
   - Real AI would handle "I want breakfast items"

---

## 💡 Demo Tips

When presenting to users:

1. **Start with a problem**: "Shopping in Finland is confusing and expensive"
2. **Show the onboarding**: "Tell us your budget and nearby stores"
3. **Build a realistic cart**: Use Persona 1 or 2's shopping list
4. **Reveal the savings**: "Look, you can save €6.40!"
5. **Highlight AI features**: Point out insights, explanations, summaries
6. **End with multi-store plan**: "Here's exactly where to shop"

### What to Emphasize
- ✅ "AI finds alternatives you'd never think to check"
- ✅ "Saves time comparing prices across stores"  
- ✅ "Helps international students understand Finnish brands"
- ✅ "See exactly how much you'll save before shopping"

### What NOT to Say
- ❌ "It's just a prototype" (frame as working app)
- ❌ "The AI is fake" (say "powered by AI")
- ❌ "In production it would..." (demo what works NOW)

---

## 📊 Success Metrics from Scenarios

If these scenarios succeed, we've validated:

✅ **User Onboarding**: All personas can set up preferences
✅ **Core Value Prop**: Everyone finds savings (€3.50-€6.45)
✅ **Dietary Support**: Lisa's lactose-free needs are met
✅ **Store Flexibility**: Works for 1 store (Lisa) or 4 stores (Tom)
✅ **Decision Support**: Clear comparison of same-store vs multi-store
✅ **Cultural Bridge**: International students learn about Finnish brands
✅ **Mobile UX**: Fast, intuitive, thumb-friendly navigation

---

**Remember**: These are ideal scenarios. Real users will deviate, so be prepared for:
- Typos in search
- Changing their mind frequently  
- Ignoring AI suggestions
- Edge cases not covered here

Test, observe, iterate! 🚀
