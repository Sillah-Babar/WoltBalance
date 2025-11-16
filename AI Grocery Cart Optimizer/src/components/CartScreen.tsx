import { ShoppingCart, Sparkles, TrendingDown, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { CartItem, UserPreferences, getProductAlternatives } from "../data/mockData";

interface CartScreenProps {
  cart: CartItem[];
  preferences: UserPreferences;
  onRemoveFromCart: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onAddMore: () => void;
  onOptimize: () => void;
  onCheckoutNow: () => void;
}

export function CartScreen({
  cart,
  preferences,
  onRemoveFromCart,
  onUpdateQuantity,
  onAddMore,
  onOptimize,
  onCheckoutNow,
}: CartScreenProps) {
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  // Group cart items by store
  const itemsByStore = cart.reduce((acc, item) => {
    const store = item.product.store;
    if (!acc[store]) acc[store] = [];
    acc[store].push(item);
    return acc;
  }, {} as Record<string, CartItem[]>);

  // AI: Check for savings opportunities for each item
  const getSavingsInsight = (item: CartItem): string | null => {
    const alternatives = getProductAlternatives(item.product, preferences.nearbyStores);
    
    if (alternatives.sameStoreAlternatives.length > 0) {
      const bestSameStore = alternatives.sameStoreAlternatives[0];
      return `Save €${bestSameStore.savings.toFixed(2)} in same store! 💰`;
    }
    
    if (alternatives.otherStoreAlternatives.length > 0) {
      const bestOtherStore = alternatives.otherStoreAlternatives[0];
      return `${bestOtherStore.product.store}: €${bestOtherStore.savings.toFixed(2)} cheaper!`;
    }
    
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-purple-200 px-6 py-6 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-purple-900">Your Cart</h1>
              <p className="text-gray-600 text-sm">
                Total: <span className="text-purple-700">€{total.toFixed(2)}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="p-6 pb-32">
        {cart.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-10 h-10 text-white" />
            </div>
            <p className="text-gray-700 mb-1">Your cart's looking lonely 😢</p>
            <p className="text-gray-500 text-sm mb-4">
              Add some groceries and I'll help you save money!
            </p>
            <Button onClick={onAddMore} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-md">
              <Plus className="w-4 h-4 mr-2" />
              Let's Go Shopping
            </Button>
          </div>
        ) : (
          <>
            {Object.entries(itemsByStore).map(([store, items]) => {
              const storeTotal = items.reduce(
                (sum, item) => sum + item.product.price * item.quantity,
                0
              );

              return (
                <div key={store} className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-sm border-purple-300 text-purple-700">
                        {store}
                      </Badge>
                      <span className="text-gray-600 text-sm">
                        {items.length} {items.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>
                    <span className="text-gray-900">
                      €{storeTotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {items.map((item, index) => {
                      const insight = getSavingsInsight(item);
                      
                      return (
                        <Card key={`${store}-${item.product.id}-${index}`} className="p-4 bg-white border-purple-100 hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex-1">
                              <h3 className="text-gray-900 mb-1">
                                {item.product.name}
                              </h3>
                              <p className="text-gray-600 text-sm">
                                {item.product.brand} • {item.product.unitSize}{item.product.unit}
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="text-gray-900">
                                €{(item.product.price * item.quantity).toFixed(2)}
                              </div>
                              <div className="text-gray-500 text-xs">
                                €{item.product.price.toFixed(2)} each
                              </div>
                            </div>
                          </div>

                          {/* AI Insight Pill */}
                          {insight && (
                            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-lg px-3 py-2 mb-3 flex items-center gap-2">
                              <TrendingDown className="w-4 h-4 text-amber-600 flex-shrink-0" />
                              <span className="text-amber-900 text-sm">{insight}</span>
                            </div>
                          )}

                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between pt-3 border-t border-purple-100">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                className="w-8 h-8 rounded-lg border-2 border-purple-300 text-purple-700 flex items-center justify-center hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                              >
                                -
                              </button>
                              <span className="w-8 text-center text-gray-900">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-lg border-2 border-purple-300 text-purple-700 flex items-center justify-center hover:bg-purple-50 transition-colors"
                              >
                                +
                              </button>
                            </div>
                            <button
                              onClick={() => onRemoveFromCart(item.product.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>

        {/* Bottom Action Bar */}
        {cart.length > 0 && (
          <div className="bg-white border-t-2 border-purple-200 p-6 space-y-3 fixed bottom-0 left-0 right-0 shadow-lg">
          <Button
            onClick={onAddMore}
            variant="outline"
            className="w-full border-2 border-purple-300 text-purple-700 hover:bg-purple-50"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add More Stuff
          </Button>
          
          <Button
            onClick={onOptimize}
            className="w-full py-6 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-700 hover:via-pink-700 hover:to-purple-700 text-white shadow-md hover:shadow-lg transition-all"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Show Me The Savings! 🤑
          </Button>
          
          <p className="text-center text-gray-600 text-sm mb-2">
            I'll find you cheaper alternatives (both same & different stores)
          </p>
          
          <Button
            onClick={onCheckoutNow}
            variant="outline"
            className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Skip & Checkout Now
          </Button>
          </div>
        )}
      </div>
    </div>
  );
}
