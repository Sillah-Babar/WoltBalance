# AI Integration Architecture Guide

## Overview

This document provides detailed specifications for replacing mock AI functions with real AI/ML services in production.

---

## 🎯 AI Use Case #1: Same-Store Alternative Recommendations

### Current Implementation
**File**: `/data/mockData.ts`
**Function**: `getSameStoreAlternatives(product: Product): Alternative[]`

**Mock Logic**:
```typescript
// Simple rule-based matching:
// 1. Same store
// 2. Same category
// 3. Lower price
// 4. Similar size (±10%)
```

### Production Implementation

**Endpoint**: `POST /api/ai/same-store-alternatives`

**Input Schema**:
```typescript
{
  product: {
    id: string,
    name: string,
    store: string,
    brand: string,
    category: string,
    price: number,
    unitSize: number,
    unit: string,
    tags: string[]
  },
  userContext: {
    dietaryPreferences: string[],
    preferredBrands?: string[],
    qualityThreshold?: 'budget' | 'mid' | 'premium'
  }
}
```

**AI Processing**:
1. **Semantic Product Matching**: Use embeddings to understand product similarity beyond category
   - Example: "Oat milk" and "Cow milk" are both milk alternatives
   - "Greek yogurt" could substitute for "sour cream" in some recipes

2. **Quality Tier Classification**: AI determines if alternative is comparable quality
   - Brand recognition: Valio (premium) vs Prisma store brand (value)
   - Ingredient analysis: organic, free-range, etc.

3. **Substitutability Scoring**: ML model predicts if products are interchangeable
   - Training data: user acceptance rates of suggested swaps
   - Features: category, brand tier, price ratio, user preferences

4. **Contextual Filtering**: Apply dietary preferences and quality thresholds
   - Exclude if doesn't match halal, vegetarian, lactose-free, etc.
   - Filter out if quality drop is too significant

**Output Schema**:
```typescript
{
  alternatives: [
    {
      product: Product,
      savings: number,
      savingsPercent: number,
      explanation: string,
      confidenceScore: number, // 0-1, how confident the match is
      substitutabilityReason: string // "Store brand equivalent", "Same ingredients", etc.
    }
  ]
}
```

**Recommended AI Stack**:
- **Embeddings**: OpenAI text-embedding-3-small or sentence-transformers
- **Classification**: Fine-tuned BERT model for quality tier prediction
- **Ranking**: LightGBM or XGBoost for substitutability scoring
- **Explanation**: GPT-4 or Claude for natural language generation

---

## 🎯 AI Use Case #2: Cross-Store Product Matching

### Current Implementation
**File**: `/data/mockData.ts`
**Function**: `getOtherStoreAlternatives(product: Product, nearbyStores: Store[]): Alternative[]`

**Mock Logic**:
```typescript
// Simple matching:
// 1. Same category
// 2. Different store (in nearby stores list)
// 3. Lower price
// 4. Similar size
```

### Production Implementation

**Endpoint**: `POST /api/ai/cross-store-alternatives`

**Input Schema**:
```typescript
{
  product: Product,
  nearbyStores: string[],
  userLocation?: { lat: number, lng: number },
  maxDetourMinutes?: number
}
```

**AI Processing**:
1. **Brand Equivalency Mapping**: Understand which brands are equivalent across stores
   - Example: "Milbona" (Lidl) ≈ "Rainbow" (S-Group) ≈ "K-Menu" (K-Market)
   - Maintain knowledge graph of brand relationships

2. **Price Normalization**: Adjust for package size differences
   - AI understands "3-pack" vs "6-pack" and calculates true per-unit cost
   - Handles different units: kg vs g, L vs mL

3. **Product Name Fuzzy Matching**: Handle variations in product naming
   - "Valio Milk 1L" at Prisma = "Valio Milk Full Fat 1L" at K-Market
   - Use Levenshtein distance + semantic embeddings

4. **Store Travel Optimization**: Factor in convenience
   - If stores are far apart, only suggest significant savings
   - Use location data to calculate detour time

**Output Schema**:
```typescript
{
  alternatives: [
    {
      product: Product,
      store: string,
      savings: number,
      savingsPercent: number,
      explanation: string,
      matchType: 'exact' | 'brand_equivalent' | 'similar_product',
      distanceFromCurrent?: number, // meters
      estimatedDetourMinutes?: number
    }
  ]
}
```

**Recommended AI Stack**:
- **Entity Resolution**: Dedupe or similar record linkage libraries
- **Graph Database**: Neo4j to store brand equivalency relationships
- **String Matching**: RapidFuzz for product name similarity
- **Geospatial**: PostGIS or MongoDB geospatial queries for store proximity

---

## 🎯 AI Use Case #3: Savings Summary Generation

### Current Implementation
**File**: `/data/mockData.ts`
**Function**: `generateSavingsSummary(...): string`

**Mock Logic**:
```typescript
// Template-based text with variable insertion
```

### Production Implementation

**Endpoint**: `POST /api/ai/generate-summary`

**Input Schema**:
```typescript
{
  originalCart: {
    items: CartItem[],
    total: number,
    storeCount: number
  },
  optimizedCart: {
    items: CartItem[],
    total: number,
    storeCount: number,
    appliedAlternatives: Alternative[]
  },
  userContext: {
    weeklyBudget: number,
    preferredStores: string[],
    isFirstTime: boolean
  }
}
```

**AI Processing**:
1. **Context-Aware Generation**: Tailor message to user situation
   - First-time user: Explain multi-store concept
   - Budget-conscious: Emphasize percentage saved
   - Time-poor: Suggest same-store savings only

2. **Tone Adaptation**: Friendly, student-focused language
   - Avoid financial jargon
   - Use encouraging language ("Great choices!", "Nice savings!")
   - Be specific: "If you visit Lidl for milk..." not "Consider alternative stores"

3. **Actionable Insights**: Provide next steps
   - "Your biggest saving is on milk - switching to Lidl's Milbona saves €1.80"
   - "All your other items are already the best price!"

**Output Schema**:
```typescript
{
  summary: string, // 2-4 sentences, conversational tone
  keyInsights: [
    {
      type: 'biggest_saving' | 'best_store' | 'optimization_tip',
      message: string
    }
  ]
}
```

**Recommended AI Stack**:
- **LLM**: GPT-4, Claude 3, or Llama 3 for generation
- **Prompt Engineering**: Use few-shot examples of good summaries
- **Output Validation**: Check for hallucinations or incorrect numbers

---

## 🎯 AI Use Case #4: Product Explanations for International Students

### Current Implementation
**File**: Product descriptions in `/data/mockData.ts` + UI dialogs

**Mock Logic**:
```typescript
// Hardcoded description strings per product
```

### Production Implementation

**Endpoint**: `POST /api/ai/explain-product`

**Input Schema**:
```typescript
{
  product: Product,
  userQuestion?: string, // Optional: "Is this good for baking?"
  userContext: {
    nationality?: string,
    dietaryPreferences: string[],
    isNewToFinland: boolean
  }
}
```

**AI Processing**:
1. **Cultural Context**: Explain unfamiliar Finnish products
   - "Rye bread is dense and filling, popular for breakfast with cheese"
   - Compare to foods from user's home country when possible

2. **Brand Knowledge**: Provide context on brand reputation
   - "Valio is Finland's most trusted dairy brand, slightly more expensive"
   - "Pirkka is S-Group's store brand - reliable quality at lower prices"

3. **Use Case Suggestions**: Help students understand how to use products
   - "Great for making pasta dishes" (pasta sauce)
   - "Traditional Finnish breakfast item, pair with butter or cheese" (rye bread)

4. **Dietary Information**: Clarify if suitable for dietary needs
   - Automatically flag if contains common allergens
   - Explain lactose-free, halal, kosher certifications

**Output Schema**:
```typescript
{
  explanation: string, // 2-3 sentences, easy to understand
  useCases: string[], // ["breakfast", "lunch_meal", "snack"]
  culturalNote?: string, // Optional: "This is a traditional Finnish..."
  dietaryInfo: {
    suitable: boolean,
    reason?: string // If not suitable, explain why
  }
}
```

**Recommended AI Stack**:
- **LLM**: GPT-4 or Claude 3 (Sonnet) for nuanced cultural explanations
- **Knowledge Base**: Maintain database of Finnish product/brand information
- **RAG**: Retrieve relevant product information before generation
- **Translation**: DeepL API for non-English speakers

---

## 🔄 Additional AI Opportunities

### 1. Smart Search & Query Understanding
**Use Case**: "I want to make pasta" → suggests pasta, sauce, cheese together

**Implementation**:
```typescript
POST /api/ai/smart-search
Input: { query: string, userContext: UserPreferences }
Output: { 
  products: Product[], 
  relatedProducts: Product[],
  recipeIdeas?: string[] 
}
```

**AI Stack**: 
- Intent classification (spaCy or custom BERT model)
- Knowledge graph for ingredient relationships
- Recipe database integration

### 2. Price Trend Prediction
**Use Case**: "This item is usually cheaper next week"

**Implementation**:
```typescript
POST /api/ai/price-forecast
Input: { product: Product, weeks: number }
Output: { 
  predictedPrices: Array<{ date: string, price: number }>,
  recommendation: 'buy_now' | 'wait' 
}
```

**AI Stack**: 
- Time series forecasting (Prophet, ARIMA, or LSTM)
- Historical price data collection
- Seasonal trend analysis

### 3. Budget Forecasting
**Use Case**: "At your current rate, you'll save €20 this month"

**Implementation**:
```typescript
POST /api/ai/budget-forecast
Input: { 
  userHistory: CartItem[][],
  currentBudget: number,
  optimizationLevel: number 
}
Output: { 
  monthlySavings: number,
  budgetUtilization: number,
  recommendations: string[] 
}
```

**AI Stack**: 
- User behavior modeling
- Regression for spending prediction
- Anomaly detection for unusual purchases

### 4. Recipe Suggestions
**Use Case**: "With these items, you can make 3 meals"

**Implementation**:
```typescript
POST /api/ai/recipe-suggestions
Input: { cartItems: Product[], dietaryPreferences: string[] }
Output: { 
  recipes: Array<{
    name: string,
    description: string,
    usesItems: string[],
    additionalItemsNeeded: Product[]
  }>
}
```

**AI Stack**: 
- Recipe database (Spoonacular API or custom)
- Ingredient matching with NLP
- Dietary constraint filtering

---

## 📊 Data Requirements for Production

### Product Database
- **Scale**: 10,000-50,000 products across 4 major stores
- **Update Frequency**: Daily price updates, weekly product additions
- **Schema**: 
  ```sql
  CREATE TABLE products (
    id UUID PRIMARY KEY,
    name VARCHAR(255),
    brand VARCHAR(100),
    store VARCHAR(50),
    category VARCHAR(50),
    price DECIMAL(10,2),
    unit_size DECIMAL(10,2),
    unit VARCHAR(10),
    is_store_brand BOOLEAN,
    embedding VECTOR(1536), -- For semantic search
    last_updated TIMESTAMP
  );
  ```

### User Behavior Data (for ML training)
- Cart acceptance/rejection rates for alternatives
- Time spent comparing products
- Actual purchases vs recommendations
- Savings achieved vs predicted

### Store & Location Data
- Store addresses and coordinates
- Opening hours
- Store layout data (for in-store navigation)
- Real-time inventory (if available via API)

---

## 🔐 Privacy & Security Considerations

### Data Handling
- **PII**: Minimize collection. Don't store purchase history without consent.
- **Anonymization**: Aggregate user behavior data for ML training
- **GDPR Compliance**: Allow users to export/delete their data
- **Local Storage**: Cache product data locally to reduce API calls

### AI Safety
- **Hallucination Prevention**: Validate all AI-generated numbers against source data
- **Bias Mitigation**: Ensure recommendations don't discriminate based on user attributes
- **Explainability**: Always provide reasons for recommendations
- **Fallback**: If AI fails, show manual alternative sorting by price

---

## 🎯 Implementation Phases

### Phase 1: Enhanced Mock (Current → +2 weeks)
- Add more realistic mock data
- Implement client-side filtering based on dietary preferences
- Improve explanation texts

### Phase 2: API Integration (+2-4 weeks)
- Connect to product price API (e.g., Alkuviiva, Hintaopas)
- Replace mock data with real Finnish supermarket prices
- Implement basic search and filtering

### Phase 3: Basic AI (+1-2 months)
- Implement semantic product search with embeddings
- Add brand equivalency mapping (manual database)
- Simple price trend tracking

### Phase 4: Advanced AI (+2-3 months)
- LLM-powered explanations and summaries
- ML-based substitutability scoring
- Personalized recommendations based on user history

### Phase 5: Full Production (+3-6 months)
- Recipe suggestions
- Price forecasting
- Multi-user household support
- Mobile app with barcode scanning

---

## 📚 Recommended Libraries & Services

### AI/ML Services
- **OpenAI API**: GPT-4 for explanations, text-embedding-3-small for search
- **Anthropic Claude**: Alternative to GPT-4 for summaries
- **Hugging Face**: Open-source models for classification tasks
- **Pinecone**: Vector database for semantic search

### Backend Stack
- **Database**: PostgreSQL with pgvector extension
- **API**: FastAPI (Python) or Express (Node.js)
- **Caching**: Redis for product data
- **Queue**: Celery or Bull for async AI processing

### Data Sources
- **Product Prices**: Web scraping (check ToS) or official APIs
- **Store Locations**: OpenStreetMap API
- **Recipes**: Spoonacular API, Edamam API

---

## 📈 Success Metrics

### User Engagement
- % of users who complete onboarding
- Average cart size
- % of users who optimize their cart
- Time spent in app per session

### AI Performance
- Alternative acceptance rate (target: >40%)
- Savings accuracy (predicted vs actual)
- Explanation helpfulness score (user rating)
- Search result relevance (click-through rate)

### Business Impact
- Average savings per user per week
- User retention rate (weekly active users)
- Multi-store visit conversion rate
- User satisfaction score (NPS)

---

**Note**: This is a living document. Update as you implement and learn from user feedback.
