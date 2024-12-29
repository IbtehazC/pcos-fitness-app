import { FoodItem } from '../types';

export const pcosFood: FoodItem[] = [
  // EXCELLENT PCOS FOODS
  {
    id: 'avocado',
    name: 'Avocado',
    calories: 160,
    protein: 2,
    carbs: 9,
    fat: 15,
    fiber: 7,
    pcosRating: 'excellent',
    category: 'healthy fats',
    benefits: ['Reduces inflammation', 'Supports hormone production', 'High in fiber', 'Rich in folate']
  },
  {
    id: 'salmon',
    name: 'Salmon (100g)',
    calories: 206,
    protein: 22,
    carbs: 0,
    fat: 12,
    fiber: 0,
    pcosRating: 'excellent',
    category: 'protein',
    benefits: ['Omega-3 fatty acids', 'Anti-inflammatory', 'High protein', 'Supports insulin sensitivity']
  },
  {
    id: 'spinach',
    name: 'Spinach (100g)',
    calories: 23,
    protein: 3,
    carbs: 4,
    fat: 0,
    fiber: 2,
    pcosRating: 'excellent',
    category: 'vegetables',
    benefits: ['High in folate', 'Low glycemic index', 'Rich in antioxidants', 'Iron for energy']
  },
  {
    id: 'chia-seeds',
    name: 'Chia Seeds (1 tbsp)',
    calories: 60,
    protein: 3,
    carbs: 5,
    fat: 4,
    fiber: 5,
    pcosRating: 'excellent',
    category: 'seeds',
    benefits: ['High fiber', 'Omega-3 fatty acids', 'Stabilizes blood sugar', 'Supports weight management']
  },
  {
    id: 'greek-yogurt',
    name: 'Greek Yogurt (plain, 100g)',
    calories: 100,
    protein: 10,
    carbs: 4,
    fat: 0,
    fiber: 0,
    pcosRating: 'excellent',
    category: 'dairy',
    benefits: ['High protein', 'Probiotics for gut health', 'Low sugar', 'Calcium for bone health']
  },
  {
    id: 'broccoli',
    name: 'Broccoli (100g)',
    calories: 34,
    protein: 3,
    carbs: 7,
    fat: 0,
    fiber: 3,
    pcosRating: 'excellent',
    category: 'vegetables',
    benefits: ['Supports liver detox', 'High in vitamin C', 'Anti-inflammatory', 'Low glycemic']
  },
  {
    id: 'almonds',
    name: 'Almonds (28g/1oz)',
    calories: 162,
    protein: 6,
    carbs: 6,
    fat: 14,
    fiber: 4,
    pcosRating: 'excellent',
    category: 'nuts',
    benefits: ['Healthy fats', 'Vitamin E', 'Magnesium for insulin sensitivity', 'Satisfying protein']
  },
  {
    id: 'lentils',
    name: 'Lentils (cooked, 100g)',
    calories: 116,
    protein: 9,
    carbs: 20,
    fat: 0,
    fiber: 8,
    pcosRating: 'excellent',
    category: 'legumes',
    benefits: ['High fiber', 'Plant protein', 'Low glycemic index', 'Folate for hormone balance']
  },

  // GOOD PCOS FOODS
  {
    id: 'quinoa',
    name: 'Quinoa (cooked, 100g)',
    calories: 120,
    protein: 4,
    carbs: 22,
    fat: 2,
    fiber: 3,
    pcosRating: 'good',
    category: 'grains',
    benefits: ['Complete protein', 'Low glycemic index', 'High in fiber', 'Gluten-free']
  },
  {
    id: 'blueberries',
    name: 'Blueberries (100g)',
    calories: 57,
    protein: 1,
    carbs: 14,
    fat: 0,
    fiber: 2,
    pcosRating: 'good',
    category: 'fruits',
    benefits: ['Antioxidants', 'Anti-inflammatory', 'Low sugar impact', 'Supports brain health']
  },
  {
    id: 'sweet-potato',
    name: 'Sweet Potato (baked, 100g)',
    calories: 90,
    protein: 2,
    carbs: 21,
    fat: 0,
    fiber: 3,
    pcosRating: 'good',
    category: 'vegetables',
    benefits: ['Beta-carotene', 'Complex carbs', 'Fiber for satiety', 'Potassium']
  },
  {
    id: 'chicken-breast',
    name: 'Chicken Breast (100g)',
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 4,
    fiber: 0,
    pcosRating: 'good',
    category: 'protein',
    benefits: ['Lean protein', 'B vitamins', 'Low saturated fat', 'Supports muscle mass']
  },
  {
    id: 'olive-oil',
    name: 'Olive Oil (1 tbsp)',
    calories: 119,
    protein: 0,
    carbs: 0,
    fat: 14,
    fiber: 0,
    pcosRating: 'good',
    category: 'healthy fats',
    benefits: ['Monounsaturated fats', 'Anti-inflammatory', 'Heart healthy', 'Vitamin E']
  },

  // MODERATE PCOS FOODS
  {
    id: 'brown-rice',
    name: 'Brown Rice (cooked, 100g)',
    calories: 123,
    protein: 3,
    carbs: 23,
    fat: 1,
    fiber: 2,
    pcosRating: 'moderate',
    category: 'grains',
    benefits: ['Whole grain', 'B vitamins', 'Moderate fiber', 'Energy source']
  },
  {
    id: 'banana',
    name: 'Banana (medium)',
    calories: 105,
    protein: 1,
    carbs: 27,
    fat: 0,
    fiber: 3,
    pcosRating: 'moderate',
    category: 'fruits',
    benefits: ['Potassium', 'Natural sugars', 'Quick energy', 'Vitamin B6']
  },
  {
    id: 'oats',
    name: 'Oats (dry, 40g)',
    calories: 150,
    protein: 5,
    carbs: 27,
    fat: 3,
    fiber: 4,
    pcosRating: 'moderate',
    category: 'grains',
    benefits: ['Beta-glucan fiber', 'Sustained energy', 'Heart healthy', 'Protein']
  },

  // FOODS TO LIMIT (AVOID RATING)
  {
    id: 'white-bread',
    name: 'White Bread (1 slice)',
    calories: 80,
    protein: 3,
    carbs: 15,
    fat: 1,
    fiber: 1,
    pcosRating: 'avoid',
    category: 'processed grains',
    benefits: []
  },
  {
    id: 'soda',
    name: 'Regular Soda (355ml)',
    calories: 140,
    protein: 0,
    carbs: 39,
    fat: 0,
    fiber: 0,
    pcosRating: 'avoid',
    category: 'beverages',
    benefits: []
  },

  // ADDITIONAL EXCELLENT FOODS
  {
    id: 'kale',
    name: 'Kale (100g)',
    calories: 35,
    protein: 3,
    carbs: 6,
    fat: 1,
    fiber: 4,
    pcosRating: 'excellent',
    category: 'vegetables',
    benefits: ['Vitamin K', 'Antioxidants', 'Anti-inflammatory', 'Supports detoxification']
  },
  {
    id: 'walnuts',
    name: 'Walnuts (28g/1oz)',
    calories: 185,
    protein: 4,
    carbs: 4,
    fat: 18,
    fiber: 2,
    pcosRating: 'excellent',
    category: 'nuts',
    benefits: ['Omega-3 fatty acids', 'Brain health', 'Heart healthy', 'Anti-inflammatory']
  },
  {
    id: 'eggs',
    name: 'Eggs (1 large)',
    calories: 70,
    protein: 6,
    carbs: 1,
    fat: 5,
    fiber: 0,
    pcosRating: 'excellent',
    category: 'protein',
    benefits: ['Complete protein', 'Choline for brain health', 'Vitamin D', 'Affordable nutrition']
  },
  {
    id: 'cauliflower',
    name: 'Cauliflower (100g)',
    calories: 25,
    protein: 2,
    carbs: 5,
    fat: 0,
    fiber: 3,
    pcosRating: 'excellent',
    category: 'vegetables',
    benefits: ['Low carb substitute', 'Vitamin C', 'Anti-inflammatory', 'Versatile cooking']
  }
];

export const getFoodsByCategory = (category: string): FoodItem[] => {
  return pcosFood.filter(food => food.category === category);
};

export const getFoodsByRating = (rating: FoodItem['pcosRating']): FoodItem[] => {
  return pcosFood.filter(food => food.pcosRating === rating);
};

export const searchFoods = (query: string): FoodItem[] => {
  const lowercaseQuery = query.toLowerCase();
  return pcosFood.filter(food => 
    food.name.toLowerCase().includes(lowercaseQuery) ||
    food.category.toLowerCase().includes(lowercaseQuery) ||
    food.benefits?.some(benefit => benefit.toLowerCase().includes(lowercaseQuery))
  );
};

export const getRecommendedFoods = (symptoms: string[]): FoodItem[] => {
  // Prioritize foods based on PCOS symptoms
  let recommendedFoods = pcosFood.filter(food => food.pcosRating === 'excellent');

  if (symptoms.includes('Weight gain/difficulty losing weight')) {
    recommendedFoods = recommendedFoods.filter(food => 
      food.fiber >= 3 || food.protein >= 5 || food.category === 'vegetables'
    );
  }

  if (symptoms.includes('Irregular periods')) {
    recommendedFoods = recommendedFoods.filter(food => 
      food.benefits?.some(benefit => 
        benefit.includes('hormone') || benefit.includes('folate') || benefit.includes('omega')
      )
    );
  }

  if (symptoms.includes('Fatigue')) {
    recommendedFoods = recommendedFoods.filter(food => 
      food.benefits?.some(benefit => 
        benefit.includes('iron') || benefit.includes('B vitamin') || benefit.includes('energy')
      )
    );
  }

  return recommendedFoods.slice(0, 8); // Return top 8 recommendations
};

export const calculateNutritionTotals = (foods: { foodId: string; quantity: number }[]): {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
} => {
  return foods.reduce((totals, item) => {
    const food = pcosFood.find(f => f.id === item.foodId);
    if (!food) return totals;

    const multiplier = item.quantity / 100; // quantity in grams, food data per 100g
    
    return {
      calories: totals.calories + (food.calories * multiplier),
      protein: totals.protein + (food.protein * multiplier),
      carbs: totals.carbs + (food.carbs * multiplier),
      fat: totals.fat + (food.fat * multiplier),
      fiber: totals.fiber + (food.fiber * multiplier),
    };
  }, { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
};