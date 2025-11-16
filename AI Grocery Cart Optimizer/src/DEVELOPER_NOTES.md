# Developer Notes - Quick Reference

Quick tips and gotchas for working with SaveSmart.

---

## 🔧 Common Tasks

### Adding a New Product
**File**: `/data/mockData.ts`

```typescript
{
  id: "store-brand-product-1",        // Unique ID
  name: "Product Name",                // Display name
  store: "Prisma",                     // Must match Store type
  brand: "Brand Name",                 // e.g., "Valio", "Prisma"
  category: "milk",                    // Must match Category type
  price: 1.99,                         // Price in euros
  unit: "L",                           // "L", "kg", "pack", "g"
  unitSize: 1,                         // Numeric size
  pricePerUnit: 1.99,                  // price / unitSize
  isStoreBrand: false,                 // true if store brand
  tags: ["tag1", "tag2"],              // For filtering
  description: "Optional AI explanation text"
}
```

**Don't forget**: Add to the `products` array!

---

### Adding a New Store
**File**: `/data/mockData.ts`

1. Update the Store type:
```typescript
export type Store = "K-Market" | "Prisma" | "Sale" | "Lidl" | "NEW_STORE";
```

2. Update the stores array:
```typescript
export const stores: Store[] = ["K-Market", "Prisma", "Sale", "Lidl", "NEW_STORE"];
```

3. Add products for that store to the `products` array

---

### Adding a New Category
**File**: `/data/mockData.ts`

1. Update the Category type:
```typescript
export type Category = "milk" | "bread" | ... | "new_category";
```

2. Add products in that category

---

### Creating a New Screen
**Files**: `/components/YourScreen.tsx` + `/App.tsx`

1. Create component file:
```typescript
// /components/YourScreen.tsx
interface YourScreenProps {
  onNext: () => void;
  // ... other props
}

export function YourScreen({ onNext }: YourScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Your UI here */}
    </div>
  );
}
```

2. Add to App.tsx:
```typescript
// Add to Screen type
type Screen = "..." | "your-screen";

// Add to render logic
{currentScreen === "your-screen" && (
  <YourScreen onNext={() => setCurrentScreen("next-screen")} />
)}
```

---

### Modifying AI Logic

**File**: `/data/mockData.ts`

All AI functions are in this file:

1. **getSameStoreAlternatives()** - Line ~220
   - Filters by: same store, same category, lower price, similar size
   - Returns: Alternative[]

2. **getOtherStoreAlternatives()** - Line ~240
   - Filters by: different store, same category, lower price, similar size
   - Returns: Alternative[]

3. **getProductAlternatives()** - Line ~260
   - Combines both above functions
   - Returns: ProductWithAlternatives

4. **generateSavingsSummary()** - Line ~270
   - Creates natural language text
   - Returns: string

**To modify**: Change the filtering logic or text templates

**For production**: Replace with API calls (see AI_INTEGRATION_GUIDE.md)

---

## 🎨 Styling Tips

### Using Tailwind Classes

**Do**:
```tsx
<div className="px-4 py-3 bg-green-50 rounded-lg">
```

**Don't** (unless user asks):
```tsx
<div className="text-2xl font-bold">  {/* Overrides global typography */}
```

Typography is handled by `/styles/globals.css` - let it do its job!

---

### Color Palette Quick Reference

```
Green (Savings):     bg-green-50, bg-green-100, bg-green-500, text-green-700
Blue (AI):           bg-blue-50, bg-blue-100, bg-blue-500, text-blue-700
Amber (Insights):    bg-amber-50, bg-amber-100, text-amber-900
Gray (Neutral):      bg-gray-50, bg-gray-100, text-gray-600, text-gray-900
```

---

### Common Patterns

**Card with padding**:
```tsx
<Card className="p-4">
  {/* Content */}
</Card>
```

**Badge for store/tag**:
```tsx
<Badge variant="outline">Prisma</Badge>
```

**Savings badge**:
```tsx
<Badge className="bg-green-100 text-green-700">
  Save €1.50
</Badge>
```

**Button (primary action)**:
```tsx
<Button className="bg-green-600 hover:bg-green-700">
  Continue
</Button>
```

---

## 🐛 Common Issues & Fixes

### Issue: "Product not showing up in search"
**Fix**: Check that:
1. Product is in `products` array in mockData.ts
2. Search term matches name, brand, or category
3. No typos in the product object

---

### Issue: "Alternative not being suggested"
**Fix**: Check that:
1. Alternative has same category as original
2. Alternative price is lower
3. Alternative size is within ±10% (or adjust tolerance)
4. For other stores: store is in user's nearbyStores list

---

### Issue: "Savings calculation is wrong"
**Fix**: 
1. Check `pricePerUnit` is correctly calculated (price / unitSize)
2. Verify quantity is being multiplied correctly
3. Check that savings = original price - alternative price

---

### Issue: "Screen not rendering"
**Fix**: Check:
1. Screen is imported in App.tsx
2. Screen is in the Screen type union
3. Conditional render logic in App.tsx
4. No TypeScript errors in console

---

### Issue: "Toast notification not showing"
**Fix**: 
1. Ensure `<Toaster />` is in App.tsx
2. Import toast from "sonner@2.0.3" (with version!)
3. Check toast.success() or toast.error() is being called

---

## 📝 Code Conventions

### Naming
- **Components**: PascalCase (OnboardingScreen, CartScreen)
- **Files**: Same as component (OnboardingScreen.tsx)
- **Functions**: camelCase (handleAddToCart, getSameStoreAlternatives)
- **Variables**: camelCase (currentScreen, cart, preferences)
- **Types**: PascalCase (Product, CartItem, UserPreferences)

### File Organization
```
Component structure:
1. Imports
2. Interface (props)
3. Component function
4. Return JSX
5. Helper components (if any)

Keep each file focused on one screen/component.
```

### Comments
```typescript
// Single line comment for quick notes

/**
 * Multi-line comment for:
 * - Complex logic explanation
 * - API integration notes
 * - Future TODO items
 */
```

---

## 🔍 Debugging Tips

### Check State in Browser Console
```typescript
// In component:
console.log('Cart:', cart);
console.log('Preferences:', preferences);
console.log('Current Screen:', currentScreen);
```

### Verify AI Logic
```typescript
// In mockData.ts, add console.logs:
export function getSameStoreAlternatives(product: Product) {
  console.log('Finding alternatives for:', product.name);
  const alternatives = products.filter(/* ... */);
  console.log('Found:', alternatives.length, 'alternatives');
  return alternatives.map(/* ... */);
}
```

### Test Navigation
```typescript
// Temporarily add buttons to jump between screens:
<button onClick={() => setCurrentScreen("cart")}>
  Jump to Cart (DEBUG)
</button>
```

---

## 📦 shadcn/ui Components Used

Quick reference for which components are already imported:

- ✅ **Button** - Primary actions
- ✅ **Card** - Content containers
- ✅ **Badge** - Labels and tags
- ✅ **Dialog** - Modal popups
- ✅ **Checkbox** - Multi-select options
- ✅ **Progress** - Budget tracker
- ✅ **Tabs** - Same-store vs Other-store
- ✅ **Separator** - Visual dividers
- ✅ **Label** - Form labels

**Location**: `/components/ui/`

**Usage**: Import from "./components/ui/[component-name]"

---

## 🚀 Performance Notes

### Current Performance
- ✅ All data in-memory (< 1ms)
- ✅ No API calls (instant)
- ✅ Small product dataset (31 items)
- ✅ No images to load

### When Scaling
- 🔄 Add search debouncing (300ms)
- 🔄 Virtualize long product lists
- 🔄 Lazy load images
- 🔄 Cache API responses
- 🔄 Add loading states

---

## 💡 Best Practices

### State Management
```typescript
// ✅ Good: Single source of truth
const [cart, setCart] = useState<CartItem[]>([]);

// ❌ Bad: Duplicated state
const [cart, setCart] = useState([]);
const [cartCount, setCartCount] = useState(0); // Derive from cart!
```

### Prop Passing
```typescript
// ✅ Good: Pass only what's needed
<CartScreen 
  cart={cart}
  onRemove={handleRemove}
/>

// ❌ Bad: Pass everything
<CartScreen {...everything} />
```

### Calculations
```typescript
// ✅ Good: Calculate in render or useMemo
const total = cart.reduce((sum, item) => 
  sum + item.product.price * item.quantity, 0
);

// ❌ Bad: Store derived state
const [total, setTotal] = useState(0); // Will get out of sync!
```

---

## 🔐 Security Notes

### Current (Prototype)
- No authentication needed
- No sensitive data stored
- All client-side processing

### For Production
- Add user authentication (Firebase, Auth0, Supabase)
- Validate all inputs server-side
- Sanitize user-generated content
- Use HTTPS for all API calls
- Store API keys securely (environment variables)
- Implement rate limiting

---

## 📚 Quick Links

### Documentation
- [README.md](README.md) - Project overview
- [QUICK_START.md](QUICK_START.md) - Getting started
- [AI_INTEGRATION_GUIDE.md](AI_INTEGRATION_GUIDE.md) - AI implementation
- [USER_SCENARIOS.md](USER_SCENARIOS.md) - Testing scenarios
- [ARCHITECTURE.md](ARCHITECTURE.md) - System design
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Executive summary

### Code
- [App.tsx](App.tsx) - Main application
- [mockData.ts](data/mockData.ts) - Data & AI functions
- [Components](components/) - Screen components

### External Resources
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)

---

## 🎯 Key Metrics to Watch

### User Experience
- Time to first product added: < 30 seconds
- Time to complete onboarding: < 60 seconds
- Number of clicks to optimize: 3-4
- Average savings shown: €3-8

### Technical
- Page load time: < 2 seconds
- Search response time: < 100ms (instant with mock data)
- State update latency: < 16ms (60fps)
- Bundle size: Keep under 500KB

---

## 🆘 Getting Help

### If you're stuck:
1. Check this file (you're here!)
2. Read the relevant .md file in the root
3. Search the codebase for similar patterns
4. Check console for errors
5. Add console.logs to debug

### Common questions answered in:
- "How do I add X?" → This file
- "How does X work?" → ARCHITECTURE.md
- "What should X do?" → USER_SCENARIOS.md
- "How do I implement AI?" → AI_INTEGRATION_GUIDE.md

---

## 🎉 Tips for Success

1. **Start small**: Change one thing at a time
2. **Test often**: Check your changes immediately
3. **Read the docs**: Don't guess, verify
4. **Use console.log**: Your best debugging friend
5. **Keep it simple**: Don't over-engineer
6. **Mobile-first**: Test on phone sizes
7. **Ask for help**: When truly stuck

---

**Happy coding! 🚀**

Last updated: November 15, 2025
