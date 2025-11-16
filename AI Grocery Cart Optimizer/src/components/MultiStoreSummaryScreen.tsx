import { MapPin, ShoppingBag, TrendingDown, Check, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { 
  CartItem, 
  UserPreferences, 
  Alternative,
  Store,
  generateSavingsSummary 
} from "../data/mockData";

interface MultiStoreSummaryScreenProps {
  cart: CartItem[];
  preferences: UserPreferences;
  selectedAlternatives: Map<string, Alternative | null>;
  onBack: () => void;
  onConfirm: () => void;
}

export function MultiStoreSummaryScreen({
  cart,
  preferences,
  selectedAlternatives,
  onBack,
  onConfirm,
}: MultiStoreSummaryScreenProps) {
  // Calculate original total
  const originalTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Calculate optimized cart with selected alternatives
  const optimizedCart = cart.map(item => {
    const alternative = selectedAlternatives.get(item.product.id);
    return {
      ...item,
      product: alternative?.product || item.product,
      isOptimized: !!alternative,
    };
  });

  // Group by store
  const storeGroups = optimizedCart.reduce((acc, item) => {
    const store = item.product.store;
    if (!acc[store]) {
      acc[store] = {
        store,
        items: [],
        total: 0,
      };
    }
    acc[store].items.push(item);
    acc[store].total += item.product.price * item.quantity;
    return acc;
  }, {} as Record<Store, { store: Store; items: typeof optimizedCart; total: number }>);

  const storeGroupsArray = Object.values(storeGroups);

  // Calculate totals
  const optimizedTotal = storeGroupsArray.reduce((sum, group) => sum + group.total, 0);
  const totalSavings = originalTotal - optimizedTotal;
  const savingsPercent = (totalSavings / originalTotal) * 100;

  // Calculate same-store only savings (for comparison)
  const sameStoreTotal = cart.reduce((sum, item) => {
    const alternative = selectedAlternatives.get(item.product.id);
    if (alternative && alternative.type === 'same-store') {
      return sum + alternative.product.price * item.quantity;
    }
    return sum + item.product.price * item.quantity;
  }, 0);
  const sameStoreSavings = originalTotal - sameStoreTotal;

  // AI: Generate natural language summary
  const aiSummary = generateSavingsSummary(
    originalTotal,
    sameStoreSavings,
    totalSavings,
    storeGroupsArray.map(g => ({ 
      store: g.store, 
      itemCount: g.items.length, 
      total: g.total 
    }))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white px-6 py-5 sticky top-0 z-10 shadow-md">
        <button
          onClick={onBack}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors mb-3"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-6 h-6" />
          <h1>Your Shopping Route 🗺️</h1>
        </div>
        <p className="text-white/90 text-sm">
          Where to buy what (and how much you're saving!)
        </p>
      </div>

      {/* Savings Overview */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-purple-200 px-4 py-4">
        <Card className="p-4 bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 border-2 border-purple-300 shadow-md">
          <div className="text-center mb-3">
            <div className="text-gray-600 text-sm mb-1">Total Savings</div>
            <div className="text-purple-700 mb-1">
              €{totalSavings.toFixed(2)}
            </div>
            <Badge variant="secondary" className="bg-purple-100 text-purple-700">
              {savingsPercent.toFixed(0)}% off! 🎉
            </Badge>
          </div>
          
          <Separator className="my-3 bg-purple-200" />
          
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Original total:</span>
            <span className="text-gray-900 line-through">€{originalTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Same-store savings:</span>
            <span className="text-purple-700">-€{sameStoreSavings.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Multi-store bonus:</span>
            <span className="text-pink-700">-€{(totalSavings - sameStoreSavings).toFixed(2)}</span>
          </div>
          <Separator className="my-2 bg-purple-200" />
          <div className="flex justify-between">
            <span className="text-gray-900">New total:</span>
            <span className="text-purple-700">€{optimizedTotal.toFixed(2)}</span>
          </div>
        </Card>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-32">
        {/* AI Summary */}
        <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 mb-4">
          <div className="flex items-start gap-2 mb-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-purple-900 mb-1">Broke Buddy Says</div>
              <p className="text-gray-700 text-sm leading-relaxed">
                {aiSummary}
              </p>
            </div>
          </div>
        </Card>

        {/* Store-by-Store Breakdown */}
        <div className="mb-4">
          <h2 className="text-purple-900 mb-3">Your Shopping Stops</h2>
          <div className="space-y-4">
            {storeGroupsArray.map((group, index) => (
              <Card key={group.store} className="p-4 bg-white border-purple-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="text-gray-900">{group.store}</h3>
                      <p className="text-gray-600 text-sm">
                        {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-900">€{group.total.toFixed(2)}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  {group.items.map((item, itemIndex) => (
                    <div
                      key={`${group.store}-${item.product.id}-${itemIndex}`}
                      className="flex items-start justify-between gap-3 py-2 border-t border-purple-100"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-gray-900 text-sm">
                            {item.product.name}
                          </span>
                          {item.isOptimized && (
                            <Badge className="bg-green-100 text-green-700 text-xs border-green-300">
                              <TrendingDown className="w-3 h-3 mr-1" />
                              Savings!
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 text-xs">
                          {item.product.brand} • {item.product.unitSize}{item.product.unit}
                          {item.quantity > 1 && ` × ${item.quantity}`}
                        </p>
                      </div>
                      <div className="text-gray-900 text-sm">
                        €{(item.product.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Tips Card */}
        <Card className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
          <h3 className="text-amber-900 mb-2">💡 Pro Tips</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span>Plan your route: hit stores that are close together</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span>Check opening hours (especially on Sundays!)</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span>Bring reusable bags to save €0.10-0.40 per store</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span>Bundle up - Finnish winter grocery runs are no joke! 🥶</span>
            </li>
          </ul>
        </Card>
      </div>

      {/* Bottom Actions */}
      <div className="bg-white border-t-2 border-purple-200 p-4 space-y-2 fixed bottom-0 left-0 right-0 shadow-lg">
        <Button
          onClick={onConfirm}
          className="w-full py-6 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-700 hover:via-pink-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all"
        >
          <ShoppingBag className="w-5 h-5 mr-2" />
          Continue to Shopping List 🛒
        </Button>
        
        <p className="text-center text-gray-600 text-sm">
          You're saving €{totalSavings.toFixed(2)} - that's like {Math.floor(totalSavings / 5)} free coffees! ☕
        </p>
      </div>
      </div>
    </div>
  );
}
