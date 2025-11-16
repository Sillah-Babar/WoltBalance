/**
 * Broke Buddy - Your Grocery Savings Wingman 💸
 * 
 * Main Application Flow:
 * 1. Onboarding: Select stores and dietary preferences
 * 2. Search: Find and add products to cart
 * 3. Cart: Review items with AI insights showing savings opportunities
 * 4. Recommendations: See AI-powered cheaper alternatives (same store & other stores)
 * 5. Multi-Store Summary: Final optimized shopping plan with savings breakdown
 * 6. Checkout: Interactive shopping list with checklist and download/print options
 * 7. Success: Confirmation and option to start over
 * 
 * All AI functions are currently mock implementations located in /data/mockData.ts
 * See AI_INTEGRATION_GUIDE.md for production implementation details
 */

import { useState } from "react";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { SearchScreen } from "./components/SearchScreen";
import { CartScreen } from "./components/CartScreen";
import { RecommendationsScreen } from "./components/RecommendationsScreen";
import { MultiStoreSummaryScreen } from "./components/MultiStoreSummaryScreen";
import { CheckoutScreen } from "./components/CheckoutScreen";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";
import { 
  UserPreferences, 
  CartItem, 
  Product,
  Alternative
} from "./data/mockData";

type Screen = "onboarding" | "search" | "cart" | "recommendations" | "multi-store-summary" | "checkout" | "success";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("onboarding");
  const [preferences, setPreferences] = useState<UserPreferences>({
    nearbyStores: ["Prisma", "Lidl"],
    dietaryPreferences: [],
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedAlternatives, setSelectedAlternatives] = useState<Map<string, Alternative | null>>(new Map());

  // Handle onboarding completion
  const handleOnboardingComplete = (prefs: UserPreferences) => {
    setPreferences(prefs);
    setCurrentScreen("search");
    toast.success("Let's find you some deals! 🎉");
  };

  // Add product to cart
  const handleAddToCart = (product: Product) => {
    const existingItem = cart.find(item => item.product.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
      toast.success(`Added another ${product.name} to cart`);
    } else {
      setCart([...cart, { product, quantity: 1 }]);
      toast.success(`${product.name} added to cart`);
    }
  };

  // Remove product from cart
  const handleRemoveFromCart = (productId: string) => {
    const product = cart.find(item => item.product.id === productId)?.product;
    setCart(cart.filter(item => item.product.id !== productId));
    if (product) {
      toast.success(`${product.name} removed from cart`);
    }
  };

  // Update quantity
  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      ));
    }
  };

  // Apply same-store alternatives
  const handleApplySameStore = (alternatives: Map<string, Alternative | null>) => {
    const newCart = cart.map(item => {
      const alternative = alternatives.get(item.product.id);
      if (alternative) {
        return { ...item, product: alternative.product };
      }
      return item;
    });
    
    // Deduplicate cart items - if multiple items now have the same product ID, merge them
    const deduplicatedCart: CartItem[] = [];
    newCart.forEach(item => {
      const existingItem = deduplicatedCart.find(ci => ci.product.id === item.product.id);
      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        deduplicatedCart.push({ ...item });
      }
    });
    
    setCart(deduplicatedCart);
    setSelectedAlternatives(alternatives);
    toast.success("Cart updated with selected alternatives");
  };

  // View multi-store summary
  const handleViewMultiStore = (alternatives: Map<string, Alternative | null>) => {
    setSelectedAlternatives(alternatives);
    setCurrentScreen("multi-store-summary");
  };

  // Confirm multi-store plan and go to checkout
  const handleConfirmMultiStore = () => {
    // Apply all selected alternatives to cart
    const newCart = cart.map(item => {
      const alternative = selectedAlternatives.get(item.product.id);
      if (alternative) {
        return { ...item, product: alternative.product };
      }
      return item;
    });
    setCart(newCart);
    setCurrentScreen("checkout");
    
    const totalSavings = Array.from(selectedAlternatives.values()).reduce(
      (sum, alt) => {
        if (alt) {
          const cartItem = cart.find(c => c.product.id === alt.product.id);
          return sum + (alt.savings * (cartItem?.quantity || 1));
        }
        return sum;
      },
      0
    );
    
    toast.success(`Let's get shopping! You're saving €${totalSavings.toFixed(2)} 🎉`);
  };

  // Complete checkout and finish
  const handleCompleteCheckout = () => {
    setCurrentScreen("success");
    toast.success("Shopping complete! You're a legend! 🏆");
  };

  // Skip optimization and go directly to checkout
  const handleCheckoutNow = () => {
    setCurrentScreen("checkout");
    toast.success("Let's get shopping! 🛒");
  };

  return (
    <>
      <div className="min-h-screen w-full bg-white">
        {/* Render current screen */}
        {currentScreen === "onboarding" && (
          <OnboardingScreen onComplete={handleOnboardingComplete} />
        )}

        {currentScreen === "search" && (
          <SearchScreen
            cart={cart}
            onAddToCart={handleAddToCart}
            onBack={() => setCurrentScreen("cart")}
          />
        )}

        {currentScreen === "cart" && (
          <CartScreen
            cart={cart}
            preferences={preferences}
            onRemoveFromCart={handleRemoveFromCart}
            onUpdateQuantity={handleUpdateQuantity}
            onAddMore={() => setCurrentScreen("search")}
            onOptimize={() => setCurrentScreen("recommendations")}
            onCheckoutNow={handleCheckoutNow}
          />
        )}

        {currentScreen === "recommendations" && (
          <RecommendationsScreen
            cart={cart}
            preferences={preferences}
            onBack={() => setCurrentScreen("cart")}
            onViewMultiStore={handleViewMultiStore}
            onApplySameStore={(alts) => {
              handleApplySameStore(alts);
              setCurrentScreen("cart");
            }}
          />
        )}

        {currentScreen === "multi-store-summary" && (
          <MultiStoreSummaryScreen
            cart={cart}
            preferences={preferences}
            selectedAlternatives={selectedAlternatives}
            onBack={() => setCurrentScreen("recommendations")}
            onConfirm={handleConfirmMultiStore}
          />
        )}

        {currentScreen === "checkout" && (
          <CheckoutScreen
            cart={cart}
            preferences={preferences}
            selectedAlternatives={selectedAlternatives}
            onBack={() => setCurrentScreen("cart")}
            onComplete={handleCompleteCheckout}
          />
        )}

        {currentScreen === "success" && (
          <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 p-8 flex flex-col items-center justify-center">
            <div className="text-center max-w-lg">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl animate-bounce">
                <svg
                  className="w-16 h-16 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h1 className="text-purple-900 mb-3">Shopping Complete! 🎉</h1>
              <p className="text-gray-700 mb-2">
                You're a savings legend! Your wallet is doing a happy dance. 💃
              </p>
              <p className="text-gray-600 text-sm mb-8">
                Time to hit those stores and grab your deals!
              </p>
              
              {/* Savings Recap */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 mb-8 border-2 border-purple-200 shadow-lg">
                <h3 className="text-gray-900 mb-4">💰 Your Impact</h3>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                    <div className="text-green-700 mb-1">Total Saved</div>
                    <div className="text-green-900">€{Array.from(selectedAlternatives.values()).reduce(
                      (sum, alt) => {
                        if (alt) {
                          const cartItem = cart.find(c => c.product.id === alt.product.id);
                          return sum + (alt.savings * (cartItem?.quantity || 1));
                        }
                        return sum;
                      },
                      0
                    ).toFixed(2)}</div>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
                    <div className="text-purple-700 mb-1">Items Bought</div>
                    <div className="text-purple-900">{cart.length}</div>
                  </div>
                </div>
                <p className="text-gray-600 text-xs mt-3">
                  That's money for coffee, entertainment, or just breathing easier! ☕
                </p>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setCart([]);
                    setSelectedAlternatives(new Map());
                    setCurrentScreen("search");
                    toast.success("Ready for your next shopping adventure! 🚀");
                  }}
                  className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl"
                >
                  Start New Shopping List 🛒
                </button>
                <button
                  onClick={() => setCurrentScreen("onboarding")}
                  className="w-full px-6 py-3 border-2 border-purple-300 text-purple-700 rounded-lg hover:bg-purple-50 transition-colors"
                >
                  Change Store Preferences
                </button>
              </div>
              
              <p className="text-gray-500 text-sm mt-6">
                💜 Thanks for using Broke Buddy - Your grocery savings wingman!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Toast notifications */}
      <Toaster position="top-center" />
    </>
  );
}
