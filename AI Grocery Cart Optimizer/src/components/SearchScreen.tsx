import { useState } from "react";
import { Search, Plus, ArrowLeft, Sparkles, ShoppingBag, TrendingUp, X, Home } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Product, searchProducts, CartItem, categories, getFeaturedProducts, getProductsByCategory, Category } from "../data/mockData";

interface SearchScreenProps {
  cart: CartItem[];
  onAddToCart: (product: Product) => void;
  onBack: () => void;
}

export function SearchScreen({ cart, onAddToCart, onBack }: SearchScreenProps) {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    setSelectedCategory(null);
    if (searchQuery.trim().length > 1) {
      const results = searchProducts(searchQuery);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleCategoryClick = (category: Category) => {
    setSelectedCategory(category);
    setQuery("");
    const results = getProductsByCategory(category);
    setSearchResults(results);
  };

  const handleBackToHome = () => {
    setQuery("");
    setSelectedCategory(null);
    setSearchResults([]);
  };

  const handleAddToCart = (product: Product) => {
    onAddToCart(product);
    setSelectedProduct(null);
  };

  const isInCart = (productId: string) => {
    return cart.some(item => item.product.id === productId);
  };

  const featuredProducts = getFeaturedProducts(6);
  const showDefaultView = query.length === 0 && !selectedCategory;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-purple-200 px-6 py-4 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            {!showDefaultView ? (
              <button
                onClick={handleBackToHome}
                className="p-2 hover:bg-purple-100 rounded-lg transition-colors"
                title="Back to categories"
              >
                <Home className="w-5 h-5 text-purple-700" />
              </button>
            ) : (
              <button
                onClick={onBack}
                className="p-2 hover:bg-purple-100 rounded-lg transition-colors"
                title="Back to cart"
              >
                <ArrowLeft className="w-5 h-5 text-purple-700" />
              </button>
            )}
            <h2 className="text-purple-900 flex-1">Find Your Groceries</h2>
            {!showDefaultView && (
              <button
                onClick={onBack}
                className="p-2 hover:bg-purple-100 rounded-lg transition-colors"
                title="Back to cart"
              >
                <ShoppingBag className="w-5 h-5 text-purple-700" />
              </button>
            )}
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-purple-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search for anything... milk, pasta, snacks"
              className="w-full pl-10 pr-4 py-3 border-2 border-purple-200 rounded-lg text-gray-900 placeholder:text-purple-400 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 bg-white"
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 pb-20">
          {/* Hero Section - Only show when no search query */}
          {!query && (
            <div className="mb-6 relative overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white shadow-lg">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <ShoppingBag className="w-6 h-6" />
                  <h3 className="text-xl">Welcome to Broke Buddy!</h3>
                </div>
                <p className="text-white/90 text-sm mb-3">
                  Browse categories or search for products. We'll help you find the cheapest options! 💰
                </p>
                <div className="flex gap-2">
                  <Badge className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                    {cart.length} items in cart
                  </Badge>
                </div>
              </div>
            </div>
          )}

          {/* Categories Grid - Always visible unless searching */}
          {!query && (
            <div className="mb-6">
              <h3 className="text-gray-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                Shop by Category
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => handleCategoryClick(cat.name)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all group ${
                      selectedCategory === cat.name
                        ? 'bg-gradient-to-br from-purple-100 to-pink-100 border-purple-400 shadow-md'
                        : 'bg-white border-purple-100 hover:border-purple-300 hover:shadow-md'
                    }`}
                  >
                    <span className={`text-3xl transition-transform ${
                      selectedCategory === cat.name ? 'scale-110' : 'group-hover:scale-110'
                    }`}>
                      {cat.emoji}
                    </span>
                    <span className={`text-xs text-center leading-tight ${
                      selectedCategory === cat.name ? 'text-purple-900 font-medium' : 'text-gray-700'
                    }`}>
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Products Section */}
          {selectedCategory || query ? (
            // Show filtered products
            <>
              {searchResults.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-gray-700 mb-2">Oops, nothing found! 😅</p>
                  <p className="text-gray-500 text-sm mb-4">Try searching for something else</p>
                  <Button
                    onClick={handleBackToHome}
                    variant="outline"
                    className="border-2 border-purple-300 text-purple-700 hover:bg-purple-50"
                  >
                    <Home className="w-4 h-4 mr-2" />
                    Back to Categories
                  </Button>
                </div>
              ) : (
                <>
                  {/* Filter/Search Header */}
                  <div className="mb-4 bg-white/60 backdrop-blur-sm p-4 rounded-lg border-2 border-purple-200">
                    <div className="flex items-center justify-between">
                      <div>
                        {selectedCategory && !query ? (
                          <>
                            <h3 className="text-gray-900 mb-1">
                              {categories.find(c => c.name === selectedCategory)?.emoji}{" "}
                              {categories.find(c => c.name === selectedCategory)?.label}
                            </h3>
                            <p className="text-gray-600 text-sm">
                              {searchResults.length} products found
                            </p>
                          </>
                        ) : (
                          <>
                            <h3 className="text-gray-900 mb-1">
                              🔍 Search results for "{query}"
                            </h3>
                            <p className="text-gray-600 text-sm">
                              {searchResults.length} products found
                            </p>
                          </>
                        )}
                      </div>
                      {query && (
                        <Button
                          onClick={handleBackToHome}
                          variant="outline"
                          size="sm"
                          className="border-2 border-purple-300 text-purple-700 hover:bg-purple-50"
                        >
                          <X className="w-4 h-4 mr-1" />
                          Clear
                        </Button>
                      )}
                    </div>
                  </div>

              <div className="space-y-3">
                {searchResults.map((product) => (
                  <Card
                    key={product.id}
                    className="p-4 hover:shadow-lg transition-all cursor-pointer border-purple-100 bg-white hover:border-purple-300"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-start gap-2 mb-1 flex-wrap">
                          <h3 className="text-gray-900">{product.name}</h3>
                          {product.isStoreBrand && (
                            <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                              Budget Pick
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mb-2">
                          {product.brand} • {product.unitSize}{product.unit}
                        </p>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="outline" className="text-xs border-purple-300 text-purple-700">
                            {product.store}
                          </Badge>
                          {product.tags.slice(0, 2).map(tag => (
                            <Badge key={tag} variant="outline" className="text-xs border-purple-200">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-gray-900 mb-1">
                          €{product.price.toFixed(2)}
                        </div>
                        <div className="text-gray-500 text-xs mb-2">
                          €{product.pricePerUnit.toFixed(2)}/{product.unit}
                        </div>
                      </div>
                    </div>
                    
                    {isInCart(product.id) ? (
                      <div className="mt-3 pt-3 border-t border-purple-100">
                        <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                          ✓ Already in Cart
                        </Badge>
                      </div>
                    ) : (
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                        size="sm"
                        className="w-full mt-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Add to Cart
                      </Button>
                    )}
                  </Card>
                ))}
              </div>
            </>
          )}
        </>
      ) : (
        // Show popular picks when no category/search selected
        <div>
          <h3 className="text-gray-900 mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            Popular Picks (Cheapest Options)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {featuredProducts.map((product) => (
              <Card
                key={product.id}
                className="p-4 hover:shadow-lg transition-all cursor-pointer border-purple-100 bg-white hover:border-purple-300"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-start gap-2 mb-1 flex-wrap">
                      <h3 className="text-gray-900">{product.name}</h3>
                      {product.isStoreBrand && (
                        <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                          Budget Pick
                        </Badge>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-2">
                      {product.brand} • {product.unitSize}{product.unit}
                    </p>
                    <Badge variant="outline" className="text-xs border-purple-300 text-purple-700">
                      {product.store}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-900 mb-1">
                      €{product.price.toFixed(2)}
                    </div>
                    {!isInCart(product.id) && (
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                        size="sm"
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-xs"
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add
                      </Button>
                    )}
                    {isInCart(product.id) && (
                      <Badge className="bg-purple-100 text-purple-700 text-xs">
                        ✓ In Cart
                      </Badge>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
        </div>

        {/* Product Detail Dialog */}
        <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-md border-purple-200">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-purple-900">{selectedProduct.name}</DialogTitle>
                <DialogDescription className="sr-only">
                  Product details for {selectedProduct.name}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Store</span>
                    <Badge variant="outline" className="border-purple-300 text-purple-700">
                      {selectedProduct.store}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Brand</span>
                    <span className="text-gray-900">{selectedProduct.brand}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Size</span>
                    <span className="text-gray-900">{selectedProduct.unitSize}{selectedProduct.unit}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Price per unit</span>
                    <span className="text-gray-900">€{selectedProduct.pricePerUnit.toFixed(2)}/{selectedProduct.unit}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedProduct.isStoreBrand && (
                    <Badge variant="secondary" className="bg-purple-100 text-purple-700">Budget Pick</Badge>
                  )}
                  {selectedProduct.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="border-purple-200">{tag}</Badge>
                  ))}
                </div>

                {/* AI Product Description */}
                {selectedProduct.description && (
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-4">
                    <div className="flex items-start gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-purple-600 mt-0.5" />
                      <span className="text-purple-900 text-sm">Broke Buddy Says</span>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {selectedProduct.description}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-purple-200">
                  <div>
                    <div className="text-gray-500 text-sm">Price</div>
                    <div className="text-gray-900">€{selectedProduct.price.toFixed(2)}</div>
                  </div>
                  <Button
                    onClick={() => handleAddToCart(selectedProduct)}
                    disabled={isInCart(selectedProduct.id)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    {isInCart(selectedProduct.id) ? (
                      <>✓ In Cart</>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-1" />
                        Add to Cart
                      </>
                    )}
                  </Button>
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
