import { useState } from "react";
import { ShoppingBag, Store as StoreIcon, Check, Printer, Download, ArrowLeft, Sparkles, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Checkbox } from "./ui/checkbox";
import { 
  CartItem, 
  UserPreferences, 
  Alternative,
  Store
} from "../data/mockData";

interface CheckoutScreenProps {
  cart: CartItem[];
  preferences: UserPreferences;
  selectedAlternatives: Map<string, Alternative | null>;
  onBack: () => void;
  onComplete: () => void;
}

export function CheckoutScreen({
  cart,
  preferences,
  selectedAlternatives,
  onBack,
  onComplete,
}: CheckoutScreenProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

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
  const originalTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const optimizedTotal = storeGroupsArray.reduce((sum, group) => sum + group.total, 0);
  const totalSavings = originalTotal - optimizedTotal;
  const savingsPercent = (totalSavings / originalTotal) * 100;

  const toggleItemCheck = (itemId: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(itemId)) {
      newChecked.delete(itemId);
    } else {
      newChecked.add(itemId);
    }
    setCheckedItems(newChecked);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    let content = "BROKE BUDDY - SHOPPING LIST\n";
    content += "=" .repeat(40) + "\n\n";
    
    storeGroupsArray.forEach((group, index) => {
      content += `STOP ${index + 1}: ${group.store}\n`;
      content += `Total: €${group.total.toFixed(2)}\n`;
      content += "-".repeat(40) + "\n";
      
      group.items.forEach(item => {
        content += `[ ] ${item.product.name}\n`;
        content += `    ${item.product.brand} - ${item.product.unitSize}${item.product.unit}\n`;
        content += `    Qty: ${item.quantity} | €${(item.product.price * item.quantity).toFixed(2)}\n`;
        if (item.isOptimized) {
          content += `    💰 Optimized choice!\n`;
        }
        content += "\n";
      });
      
      content += "\n";
    });
    
    content += "=" .repeat(40) + "\n";
    content += `ORIGINAL TOTAL: €${originalTotal.toFixed(2)}\n`;
    content += `YOUR TOTAL: €${optimizedTotal.toFixed(2)}\n`;
    content += `TOTAL SAVINGS: €${totalSavings.toFixed(2)} (${savingsPercent.toFixed(0)}% off!)\n`;
    content += "\n🎉 You're a savings legend! - Broke Buddy\n";

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `broke-buddy-shopping-list-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const allChecked = optimizedCart.every(item => checkedItems.has(item.product.id));
  const progress = (checkedItems.size / optimizedCart.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white px-6 py-5 sticky top-0 z-10 shadow-md print:hidden">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors mb-3"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag className="w-6 h-6" />
            <h1>Your Shopping List 📝</h1>
          </div>
          <p className="text-white/90 text-sm">
            Ready to save €{totalSavings.toFixed(2)}? Let's go shopping!
          </p>
        </div>

        {/* Print Header (only visible when printing) */}
        <div className="hidden print:block p-6 border-b-4 border-purple-600">
          <h1 className="text-3xl font-bold text-purple-900 mb-2">BROKE BUDDY</h1>
          <p className="text-gray-700">Your Money-Saving Shopping List</p>
          <p className="text-sm text-gray-600 mt-2">Generated: {new Date().toLocaleDateString()}</p>
        </div>

        {/* Savings Summary */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-purple-200 px-4 py-4 print:hidden">
          <Card className="p-4 bg-gradient-to-br from-green-50 via-emerald-50 to-green-50 border-2 border-green-300 shadow-md">
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <div className="text-gray-600 text-sm mb-1">Original Total</div>
                <div className="text-gray-900 line-through">€{originalTotal.toFixed(2)}</div>
              </div>
              <div>
                <div className="text-gray-600 text-sm mb-1">Your Total</div>
                <div className="text-green-700">€{optimizedTotal.toFixed(2)}</div>
              </div>
            </div>
            <div className="text-center py-2 bg-white/50 rounded-lg">
              <div className="text-green-900 mb-1">Total Savings</div>
              <div className="text-green-700">
                €{totalSavings.toFixed(2)}
              </div>
              <Badge className="mt-1 bg-green-600 text-white">
                {savingsPercent.toFixed(0)}% off! 🎉
              </Badge>
            </div>
          </Card>

          {/* Progress */}
          {checkedItems.size > 0 && (
            <div className="mt-3 p-3 bg-purple-100 rounded-lg border-2 border-purple-300">
              <div className="flex items-center justify-between mb-2">
                <span className="text-purple-900 text-sm">Shopping Progress</span>
                <span className="text-purple-700 text-sm">
                  {checkedItems.size}/{optimizedCart.length} items
                </span>
              </div>
              <div className="w-full bg-purple-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 mt-3">
            <Button
              onClick={handlePrint}
              variant="outline"
              size="sm"
              className="flex-1 border-2 border-purple-300 text-purple-700 hover:bg-purple-50"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print List
            </Button>
            <Button
              onClick={handleDownload}
              variant="outline"
              size="sm"
              className="flex-1 border-2 border-purple-300 text-purple-700 hover:bg-purple-50"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </div>

        {/* Shopping List */}
        <div className="p-4 pb-32 print:pb-4">
          <div className="space-y-4">
            {storeGroupsArray.map((group, index) => (
              <Card key={group.store} className="p-4 bg-white border-purple-100 shadow-sm print:break-inside-avoid">
                {/* Store Header */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-purple-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center print:bg-purple-600">
                      <span className="text-white">{index + 1}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-purple-600" />
                        <h3 className="text-gray-900">{group.store}</h3>
                      </div>
                      <p className="text-gray-600 text-sm">
                        {group.items.length} {group.items.length === 1 ? 'item' : 'items'} • €{group.total.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right print:hidden">
                    <Badge variant="outline" className="border-purple-300 text-purple-700">
                      Stop {index + 1}
                    </Badge>
                  </div>
                </div>

                {/* Items List */}
                <div className="space-y-3">
                  {group.items.map((item, itemIndex) => {
                    const isChecked = checkedItems.has(item.product.id);
                    return (
                      <div
                        key={`${group.store}-${item.product.id}-${itemIndex}`}
                        className={`p-3 border-2 rounded-lg transition-all print:break-inside-avoid ${
                          isChecked
                            ? 'border-green-300 bg-green-50'
                            : 'border-purple-100 hover:border-purple-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="print:hidden">
                            <Checkbox
                              checked={isChecked}
                              onCheckedChange={() => toggleItemCheck(item.product.id)}
                              className="mt-1 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
                            />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 flex-wrap mb-1">
                                  <h4 className={`text-gray-900 ${isChecked ? 'line-through' : ''}`}>
                                    {item.product.name}
                                  </h4>
                                  {item.isOptimized && (
                                    <Badge className="bg-green-100 text-green-700 text-xs border-green-300 print:bg-gray-200 print:text-gray-800">
                                      💰 Saved!
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-gray-600 text-sm">
                                  {item.product.brand} • {item.product.unitSize}{item.product.unit}
                                </p>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-gray-500 text-xs">
                                    Qty: {item.quantity}
                                  </span>
                                  <Separator orientation="vertical" className="h-3" />
                                  <span className="text-gray-900">
                                    €{(item.product.price * item.quantity).toFixed(2)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            ))}
          </div>

          {/* Shopping Tips */}
          <Card className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 mt-4 print:break-inside-avoid">
            <h3 className="text-amber-900 mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Pro Shopping Tips 💡
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Visit stores in order - plan your route efficiently!</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Check expiry dates, especially for dairy and produce</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Bring reusable bags (saves €0.10-0.40 per store)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Tick items off as you shop to stay organized 📱</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Bundle up for Finnish weather - you got this! 🧤</span>
              </li>
            </ul>
          </Card>

          {/* Print-only Summary */}
          <div className="hidden print:block mt-6 p-4 border-2 border-purple-600 rounded-lg">
            <h3 className="text-lg font-bold text-purple-900 mb-2">💰 Your Savings Summary</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Original Total:</span>
                <span className="line-through">€{originalTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Your Total:</span>
                <span className="font-bold">€{optimizedTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-green-700 font-bold pt-2 border-t">
                <span>Total Savings:</span>
                <span>€{totalSavings.toFixed(2)} ({savingsPercent.toFixed(0)}% off!)</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-3 text-center">
              🎉 Generated by Broke Buddy - Your Grocery Savings Wingman
            </p>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="bg-white border-t-2 border-purple-200 p-4 space-y-3 fixed bottom-0 left-0 right-0 shadow-lg print:hidden">
          {allChecked ? (
            <div className="text-center mb-2">
              <p className="text-green-700 mb-1">🎉 All done! You're a shopping legend!</p>
              <p className="text-gray-600 text-sm">
                You just saved €{totalSavings.toFixed(2)} - treat yourself to a coffee! ☕
              </p>
            </div>
          ) : (
            <p className="text-center text-gray-600 text-sm">
              Tick off items as you shop to track your progress!
            </p>
          )}
          
          <Button
            onClick={onComplete}
            className="w-full py-6 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-700 hover:via-pink-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all"
          >
            <Check className="w-5 h-5 mr-2" />
            {allChecked ? "Complete Shopping! 🎉" : "Finish Shopping"}
          </Button>
        </div>
      </div>
    </div>
  );
}
