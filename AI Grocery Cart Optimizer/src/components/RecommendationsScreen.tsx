import { useState } from "react";
import { ArrowLeft, Sparkles, TrendingDown, Check, Info, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { 
  CartItem, 
  UserPreferences, 
  getProductAlternatives, 
  ProductWithAlternatives,
  Alternative,
  Product
} from "../data/mockData";

interface RecommendationsScreenProps {
  cart: CartItem[];
  preferences: UserPreferences;
  onBack: () => void;
  onViewMultiStore: (recommendations: Map<string, Alternative | null>) => void;
  onApplySameStore: (recommendations: Map<string, Alternative | null>) => void;
}

export function RecommendationsScreen({
  cart,
  preferences,
  onBack,
  onViewMultiStore,
  onApplySameStore,
}: RecommendationsScreenProps) {
  const [selectedAlternatives, setSelectedAlternatives] = useState<Map<string, Alternative | null>>(new Map());
  const [explanationProduct, setExplanationProduct] = useState<Product | null>(null);

  // AI: Get all recommendations for cart items
  const recommendations: ProductWithAlternatives[] = cart.map(item =>
    getProductAlternatives(item.product, preferences.nearbyStores)
  );

  const toggleAlternative = (productId: string, alternative: Alternative | null) => {
    const newMap = new Map(selectedAlternatives);
    if (newMap.get(productId)?.product.id === alternative?.product.id) {
      newMap.delete(productId);
    } else {
      newMap.set(productId, alternative);
    }
    setSelectedAlternatives(newMap);
  };

  const selectAllSameStore = () => {
    const newMap = new Map<string, Alternative | null>();
    recommendations.forEach(rec => {
      if (rec.sameStoreAlternatives.length > 0) {
        newMap.set(rec.original.id, rec.sameStoreAlternatives[0]);
      }
    });
    setSelectedAlternatives(newMap);
  };

  const selectAllMultiStore = () => {
    const newMap = new Map<string, Alternative | null>();
    recommendations.forEach(rec => {
      const allAlts = [...rec.sameStoreAlternatives, ...rec.otherStoreAlternatives];
      if (allAlts.length > 0) {
        const bestAlt = allAlts.sort((a, b) => b.savings - a.savings)[0];
        newMap.set(rec.original.id, bestAlt);
      }
    });
    setSelectedAlternatives(newMap);
  };

  const calculateTotalSavings = (type: 'same-store' | 'all') => {
    return recommendations.reduce((total, rec) => {
      const cartItem = cart.find(c => c.product.id === rec.original.id);
      if (!cartItem) return total;

      if (type === 'same-store' && rec.sameStoreAlternatives.length > 0) {
        return total + rec.sameStoreAlternatives[0].savings * cartItem.quantity;
      } else if (type === 'all') {
        const allAlts = [...rec.sameStoreAlternatives, ...rec.otherStoreAlternatives];
        if (allAlts.length > 0) {
          const bestAlt = allAlts.sort((a, b) => b.savings - a.savings)[0];
          return total + bestAlt.savings * cartItem.quantity;
        }
      }
      return total;
    }, 0);
  };

  const sameStoreSavings = calculateTotalSavings('same-store');
  const multiStoreSavings = calculateTotalSavings('all');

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
          <Sparkles className="w-6 h-6" />
          <h1>Money-Saving Magic 💰</h1>
        </div>
        <p className="text-white/90 text-sm">
          Found {recommendations.filter(r => r.sameStoreAlternatives.length > 0 || r.otherStoreAlternatives.length > 0).length} ways to stretch your euros!
        </p>
      </div>

        {/* Savings Summary */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-purple-200 px-6 py-4 sticky top-[88px] z-10">
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-300">
            <div className="text-purple-900 text-sm mb-1">Same Store</div>
            <div className="text-purple-700">
              Save €{sameStoreSavings.toFixed(2)}
            </div>
            <p className="text-xs text-purple-600 mt-1">Easy mode 😎</p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-pink-50 to-pink-100 border-pink-300">
            <div className="text-pink-900 text-sm mb-1">Multi-Store</div>
            <div className="text-pink-700">
              Save €{multiStoreSavings.toFixed(2)}
            </div>
            <p className="text-xs text-pink-600 mt-1">Max savings 🚀</p>
          </Card>
        </div>

        <div className="flex gap-2 mt-3">
          <Button
            onClick={selectAllSameStore}
            variant="outline"
            size="sm"
            className="flex-1 border-2 border-purple-300 text-purple-700 hover:bg-purple-50"
          >
            Select All Same Store
          </Button>
          <Button
            onClick={selectAllMultiStore}
            variant="outline"
            size="sm"
            className="flex-1 border-2 border-pink-300 text-pink-700 hover:bg-pink-50"
          >
            <Zap className="w-4 h-4 mr-1" />
            Best Deals
          </Button>
        </div>
      </div>

        {/* Recommendations List */}
        <div className="p-6 pb-32">
        <div className="space-y-4">
          {recommendations.map((rec, recIndex) => {
            const cartItem = cart.find(c => c.product.id === rec.original.id);
            if (!cartItem) return null;

            const hasAlternatives = 
              rec.sameStoreAlternatives.length > 0 || 
              rec.otherStoreAlternatives.length > 0;

            if (!hasAlternatives) {
              return (
                <Card key={`${rec.original.id}-${recIndex}`} className="p-4 bg-white border-purple-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-gray-900 mb-1">{rec.original.name}</h3>
                      <p className="text-gray-600 text-sm">
                        {rec.original.brand} • €{rec.original.price.toFixed(2)}
                      </p>
                    </div>
                    <Badge className="bg-purple-100 text-purple-700">
                      Already the best! ✨
                    </Badge>
                  </div>
                </Card>
              );
            }

            return (
              <Card key={`${rec.original.id}-${recIndex}`} className="p-4 bg-white border-purple-100 shadow-sm hover:shadow-md transition-shadow">
                {/* Original Product */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-gray-500 text-sm">You picked:</span>
                    <Badge variant="outline" className="border-purple-300 text-purple-700">{rec.original.store}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-gray-900 mb-1">{rec.original.name}</h3>
                      <p className="text-gray-600 text-sm">
                        {rec.original.brand} • {rec.original.unitSize}{rec.original.unit}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-gray-900">€{rec.original.price.toFixed(2)}</div>
                      {cartItem.quantity > 1 && (
                        <div className="text-gray-500 text-xs">×{cartItem.quantity}</div>
                      )}
                    </div>
                  </div>
                </div>

                <Tabs defaultValue="same-store" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-purple-100">
                    <TabsTrigger value="same-store" className="data-[state=active]:bg-white data-[state=active]:text-purple-700">
                      Same Store
                      {rec.sameStoreAlternatives.length > 0 && (
                        <span className="ml-1 text-xs">({rec.sameStoreAlternatives.length})</span>
                      )}
                    </TabsTrigger>
                    <TabsTrigger value="other-stores" className="data-[state=active]:bg-white data-[state=active]:text-purple-700">
                      Other Stores
                      {rec.otherStoreAlternatives.length > 0 && (
                        <span className="ml-1 text-xs">({rec.otherStoreAlternatives.length})</span>
                      )}
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="same-store" className="space-y-2 mt-3">
                    {rec.sameStoreAlternatives.length === 0 ? (
                      <p className="text-gray-500 text-sm text-center py-4">
                        Nothing cheaper at {rec.original.store} 🤷
                      </p>
                    ) : (
                      rec.sameStoreAlternatives.map((alt) => (
                        <AlternativeCard
                          key={alt.product.id}
                          alternative={alt}
                          isSelected={selectedAlternatives.get(rec.original.id)?.product.id === alt.product.id}
                          onToggle={() => toggleAlternative(rec.original.id, alt)}
                          onViewExplanation={() => setExplanationProduct(alt.product)}
                          quantity={cartItem.quantity}
                        />
                      ))
                    )}
                  </TabsContent>

                  <TabsContent value="other-stores" className="space-y-2 mt-3">
                    {rec.otherStoreAlternatives.length === 0 ? (
                      <p className="text-gray-500 text-sm text-center py-4">
                        Already the cheapest option! 🎉
                      </p>
                    ) : (
                      rec.otherStoreAlternatives.map((alt) => (
                        <AlternativeCard
                          key={alt.product.id}
                          alternative={alt}
                          isSelected={selectedAlternatives.get(rec.original.id)?.product.id === alt.product.id}
                          onToggle={() => toggleAlternative(rec.original.id, alt)}
                          onViewExplanation={() => setExplanationProduct(alt.product)}
                          quantity={cartItem.quantity}
                        />
                      ))
                    )}
                  </TabsContent>
                </Tabs>
              </Card>
            );
          })}
        </div>
      </div>

        {/* Bottom Actions */}
        <div className="bg-white border-t-2 border-purple-200 p-6 space-y-2 fixed bottom-0 left-0 right-0 shadow-lg">
        <Button
          onClick={() => onApplySameStore(selectedAlternatives)}
          disabled={selectedAlternatives.size === 0}
          variant="outline"
          className="w-full border-2 border-purple-300 text-purple-700 hover:bg-purple-50 disabled:opacity-50"
        >
          Apply Selected Changes
        </Button>
        
        <Button
          onClick={() => onViewMultiStore(selectedAlternatives)}
          className="w-full py-6 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-700 hover:via-pink-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          See Full Shopping Plan
        </Button>
      </div>

        {/* AI Product Explanation Dialog */}
        <Dialog open={!!explanationProduct} onOpenChange={() => setExplanationProduct(null)}>
        <DialogContent className="max-w-md border-purple-200">
          {explanationProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-purple-900">{explanationProduct.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-4">
                  <div className="flex items-start gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span className="text-purple-900 text-sm">Broke Buddy Says</span>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {explanationProduct.description || "This is a good quality product suitable for everyday use."}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Store</span>
                    <Badge variant="outline" className="border-purple-300 text-purple-700">{explanationProduct.store}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Brand</span>
                    <span className="text-gray-900">{explanationProduct.brand}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price</span>
                    <span className="text-gray-900">€{explanationProduct.price.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

interface AlternativeCardProps {
  alternative: Alternative;
  isSelected: boolean;
  onToggle: () => void;
  onViewExplanation: () => void;
  quantity: number;
}

function AlternativeCard({ 
  alternative, 
  isSelected, 
  onToggle, 
  onViewExplanation,
  quantity 
}: AlternativeCardProps) {
  const totalSavings = alternative.savings * quantity;

  return (
    <div
      className={`border-2 rounded-lg p-3 cursor-pointer transition-all ${
        isSelected
          ? 'border-purple-500 bg-purple-50 shadow-md'
          : 'border-purple-200 hover:border-purple-300 hover:shadow-sm'
      }`}
      onClick={onToggle}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-gray-900">{alternative.product.name}</h4>
            {isSelected && (
              <div className="w-5 h-5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
          <p className="text-gray-600 text-sm">
            {alternative.product.brand} • {alternative.product.unitSize}{alternative.product.unit}
          </p>
          {alternative.type === "other-store" && (
            <Badge variant="outline" className="mt-1 text-xs border-purple-300 text-purple-700">
              {alternative.product.store}
            </Badge>
          )}
        </div>
        <div className="text-right">
          <div className="text-gray-900">€{alternative.product.price.toFixed(2)}</div>
          {quantity > 1 && (
            <div className="text-gray-500 text-xs">×{quantity}</div>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-300 rounded px-3 py-2 mb-2 flex items-center gap-2">
        <TrendingDown className="w-4 h-4 text-green-700 flex-shrink-0" />
        <span className="text-green-900 text-sm">
          Save €{totalSavings.toFixed(2)} ({alternative.savingsPercent.toFixed(0)}% off) 💰
        </span>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onViewExplanation();
        }}
        className="text-purple-600 text-sm hover:underline flex items-center gap-1"
      >
        <Info className="w-3 h-3" />
        Why is this cheaper?
      </button>
    </div>
  );
}
