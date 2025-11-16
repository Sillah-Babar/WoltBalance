import { useState } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Card } from "./ui/card";
import { ShoppingCart, Store, Heart, Sparkles } from "lucide-react";
import { Store as StoreType, UserPreferences, stores } from "../data/mockData";

interface OnboardingScreenProps {
  onComplete: (preferences: UserPreferences) => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [selectedStores, setSelectedStores] = useState<StoreType[]>(["Prisma", "Lidl"]);
  const [dietaryPrefs, setDietaryPrefs] = useState<string[]>([]);

  const toggleStore = (store: StoreType) => {
    setSelectedStores(prev =>
      prev.includes(store)
        ? prev.filter(s => s !== store)
        : [...prev, store]
    );
  };

  const toggleDietaryPref = (pref: string) => {
    setDietaryPrefs(prev =>
      prev.includes(pref)
        ? prev.filter(p => p !== pref)
        : [...prev, pref]
    );
  };

  const handleStart = () => {
    onComplete({
      nearbyStores: selectedStores,
      dietaryPreferences: dietaryPrefs
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 p-8 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center pt-8 pb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4 shadow-lg">
            <ShoppingCart className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-purple-900 mb-3">Hey there, Broke Buddy! 💸</h1>
          <p className="text-gray-700 max-w-lg mx-auto">
            Your pocket's best friend for finding cheaper groceries across Finnish supermarkets. Let's save you some cash!
          </p>
        </div>

        {/* Stores Section */}
        <Card className="p-6 mb-4 bg-white shadow-sm border-purple-100">
          <div className="flex items-center gap-2 mb-3">
            <Store className="w-5 h-5 text-purple-600" />
            <Label className="text-gray-900">
              Which stores can you hit up?
            </Label>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Pick all the ones you can actually get to (we know, walking in Finnish winter is rough 🥶)
          </p>
          <div className="space-y-3">
            {stores.map((store) => (
              <label
                key={store}
                className="flex items-center gap-3 p-4 border-2 border-purple-100 rounded-lg cursor-pointer hover:bg-purple-50 hover:border-purple-300 transition-all"
              >
                <Checkbox
                  checked={selectedStores.includes(store)}
                  onCheckedChange={() => toggleStore(store)}
                  className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                />
                <span className="text-gray-900">{store}</span>
              </label>
            ))}
          </div>
        </Card>

        {/* Dietary Preferences Section */}
        <Card className="p-6 mb-6 bg-white shadow-sm border-purple-100">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-purple-600" />
            <Label className="text-gray-900">
              Any food preferences or restrictions?
            </Label>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Optional, but helps us suggest better alternatives that actually work for you
          </p>
          <div className="space-y-3">
            {["Vegetarian", "Halal-friendly", "Lactose-free", "No Pork"].map((pref) => (
              <label
                key={pref}
                className="flex items-center gap-3 p-4 border-2 border-purple-100 rounded-lg cursor-pointer hover:bg-purple-50 hover:border-purple-300 transition-all"
              >
                <Checkbox
                  checked={dietaryPrefs.includes(pref)}
                  onCheckedChange={() => toggleDietaryPref(pref)}
                  className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                />
                <span className="text-gray-900">{pref}</span>
              </label>
            ))}
          </div>
        </Card>

        {/* CTA Button */}
        <Button
          onClick={handleStart}
          disabled={selectedStores.length === 0}
          className="w-full py-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white mb-4 shadow-md hover:shadow-lg transition-all disabled:opacity-50"
          size="lg"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          Let's Find Some Deals!
        </Button>

        <p className="text-center text-gray-600 text-sm">
          Don't worry, you can change this stuff later 👍
        </p>
      </div>
    </div>
  );
}
