export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  time: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  calories: number;
  author: string;
  date: string;
  ingredients: string[];
  instructions: string[];
  servings: number;
  tags: string[];
  featured?: boolean;
  trending?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
}

export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  specialty: string;
}

const FOOD_IMAGE_MAP: Record<string, string> = {
  // Recipes
  'garlic shrimp pasta': 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=1200&auto=format&fit=crop&q=80',
  'mediterranean grilled chicken bowl': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&auto=format&fit=crop&q=80',
  'avocado toast poached egg': 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=1200&auto=format&fit=crop&q=80',
  'margherita pizza': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1200&auto=format&fit=crop&q=80',
  'thai coconut curry soup': 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=1200&auto=format&fit=crop&q=80',
  'grilled lemon herb chicken': 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=1200&auto=format&fit=crop&q=80',
  'beef stir fry vegetables': 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200&auto=format&fit=crop&q=80',
  'chocolate lava cake': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1200&auto=format&fit=crop&q=80',
  'strawberry cheesecake': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1200&auto=format&fit=crop&q=80',
  'korean fried chicken': 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=1200&auto=format&fit=crop&q=80',
  'overnight oats berries': 'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=1200&auto=format&fit=crop&q=80',
  'turkey avocado wrap': 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=1200&auto=format&fit=crop&q=80',
  'grilled salmon quinoa': 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1200&auto=format&fit=crop&q=80',
  'vegan buddha bowl': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&auto=format&fit=crop&q=80',
  'mango lassi': 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=1200&auto=format&fit=crop&q=80',
  'blueberry pancakes': 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=1200&auto=format&fit=crop&q=80',
  'mushroom risotto': 'https://source.unsplash.com/1200x900/?mushroom,risotto',
  'tiramisu dessert': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&auto=format&fit=crop&q=80',
  'lentil spinach soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=1200&auto=format&fit=crop&q=80',
  'cucumber mint drink': 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=1200&auto=format&fit=crop&q=80',
  // New recipe images
  'eggs benedict hollandaise': 'https://source.unsplash.com/1200x900/?eggs,benedict',
  'berry smoothie bowl': 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=1200&auto=format&fit=crop&q=80',
  'chicken caesar salad': 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=1200&auto=format&fit=crop&q=80',
  'caprese panini sandwich': 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=1200&auto=format&fit=crop&q=80',
  'spicy ramen noodles': 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1200&auto=format&fit=crop&q=80',
  'quinoa power salad': 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200&auto=format&fit=crop&q=80',
  'salted caramel brownies': 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1200&auto=format&fit=crop&q=80',
  'french macarons': 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=1200&auto=format&fit=crop&q=80',
  'sweet potato black bean tacos': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&auto=format&fit=crop&q=80',
  'chickpea spinach curry': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1200&auto=format&fit=crop&q=80',
  'roasted vegetable pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1200&auto=format&fit=crop&q=80',
  'iced matcha latte': 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200&auto=format&fit=crop&q=80',
  'homemade lemonade': 'https://images.unsplash.com/photo-1570831739435-6601aa3fa4fb?w=1200&auto=format&fit=crop&q=80',
  'spiced hot chocolate': 'https://source.unsplash.com/1200x900/?hot,chocolate',
  // Categories
  'healthy breakfast table': 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=1200&auto=format&fit=crop&q=80',
  'fresh lunch bowl': 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&auto=format&fit=crop&q=80',
  'dinner plate gourmet': 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&auto=format&fit=crop&q=80',
  'dessert table cakes': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&auto=format&fit=crop&q=80',
  'vegan food platter': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&auto=format&fit=crop&q=80',
  'fresh drinks mocktails': 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=1200&auto=format&fit=crop&q=80',
};

const PROFILE_IMAGE_MAP: Record<string, string> = {
  'female chef portrait': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&h=1100&fit=crop&auto=format&q=80',
  'male chef portrait': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&h=1100&fit=crop&auto=format&q=80',
  'nutritionist chef portrait': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=900&h=1100&fit=crop&auto=format&q=80',
  'italian chef portrait': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&h=1100&fit=crop&auto=format&q=80',
  'woman chef portrait': 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=900&h=1100&fit=crop&auto=format&q=80',
};

const toLandscapeFoodImage = (url: string): string => {
  try {
    const normalized = new URL(url);

    if (normalized.hostname.includes('images.unsplash.com')) {
      normalized.searchParams.set('w', '1600');
      normalized.searchParams.set('h', '1000');
      normalized.searchParams.set('fit', 'crop');
      normalized.searchParams.set('crop', 'entropy');
      normalized.searchParams.set('auto', 'format');
      normalized.searchParams.set('q', '80');
      return normalized.toString();
    }

    if (normalized.hostname.includes('source.unsplash.com')) {
      normalized.pathname = '/1600x1000/';
      return normalized.toString();
    }

    if (normalized.hostname.includes('placehold.co')) {
      const pathParts = normalized.pathname.split('/').filter(Boolean);
      if (pathParts.length > 0) {
        pathParts[0] = '1600x1000';
        normalized.pathname = `/${pathParts.join('/')}`;
      }
      return normalized.toString();
    }

    return normalized.toString();
  } catch {
    return url;
  }
};

const foodImage = (query: string): string =>
  toLandscapeFoodImage(
    FOOD_IMAGE_MAP[query] ?? 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop&q=80'
  );
const profileImage = (query: string): string =>
  PROFILE_IMAGE_MAP[query] ?? 'https://randomuser.me/api/portraits/lego/1.jpg';

export const AUTHORS: Author[] = [
  {
    id: '1',
    name: 'Olivia Martinez',
    role: 'Executive Chef',
    bio: '15+ years culinary experience. Specializes in Mediterranean cuisine. Author of several cookbooks.',
    image: profileImage('female chef portrait'),
    specialty: 'Mediterranean'
  },
  {
    id: '2',
    name: 'Daniel Kim',
    role: 'Pastry Chef',
    bio: 'Expert in French pastries and modern desserts. Former head chef at Le Petit Paris.',
    image: profileImage('male chef portrait'),
    specialty: 'Desserts'
  },
  {
    id: '3',
    name: 'Emma Johnson',
    role: 'Nutritionist & Chef',
    bio: 'Combining health and flavor. Specializes in plant-based and gluten-free recipes.',
    image: profileImage('nutritionist chef portrait'),
    specialty: 'Healthy Meals'
  },
  {
    id: '4',
    name: 'Luca Romano',
    role: 'Italian Cuisine Expert',
    bio: 'Born and raised in Tuscany. Bringing authentic Italian flavors to your kitchen.',
    image: profileImage('italian chef portrait'),
    specialty: 'Italian'
  },
  {
    id: '5',
    name: 'Aisha Rahman',
    role: 'Spice Specialist',
    bio: 'Exploring the vibrant flavors of South Asian and Middle Eastern cuisines.',
    image: profileImage('woman chef portrait'),
    specialty: 'Asian Fusion'
  }
];

export const RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Creamy Garlic Butter Shrimp Pasta',
    description: 'Succulent shrimp tossed in a rich, velvety garlic butter sauce with perfectly cooked linguine.',
    image: foodImage('garlic shrimp pasta'),
    category: 'Dinner',
    time: '25 mins',
    difficulty: 'Easy',
    calories: 450,
    author: 'Olivia Martinez',
    date: 'March 15, 2024',
    ingredients: ['8oz Linguine', '1lb Shrimp', '4 cloves Garlic', '1/2 cup Heavy Cream', '2 tbsp Butter', 'Parmesan Cheese', 'Fresh Parsley'],
    instructions: ['Boil pasta until al dente.', 'Sauté shrimp in butter and garlic.', 'Add cream and simmer.', 'Toss pasta with sauce.', 'Garnish with parsley and cheese.'],
    servings: 4,
    tags: ['Seafood', 'Pasta', 'Quick'],
    featured: true,
    trending: true
  },
  {
    id: '2',
    title: 'Mediterranean Grilled Chicken Bowl',
    description: 'A vibrant and healthy bowl packed with grilled chicken, fresh veggies, and zesty tzatziki.',
    image: foodImage('mediterranean grilled chicken bowl'),
    category: 'Healthy Meals',
    time: '35 mins',
    difficulty: 'Medium',
    calories: 380,
    author: 'Emma Johnson',
    date: 'March 14, 2024',
    ingredients: ['Chicken Breast', 'Quinoa', 'Cucumber', 'Cherry Tomatoes', 'Kalamata Olives', 'Feta Cheese', 'Tzatziki'],
    instructions: ['Grill chicken until cooked through.', 'Cook quinoa according to package.', 'Chop veggies.', 'Assemble bowl with all ingredients.', 'Drizzle with tzatziki.'],
    servings: 2,
    tags: ['Healthy', 'Chicken', 'Gluten-Free'],
    featured: true,
    trending: true
  },
  {
    id: '3',
    title: 'Healthy Avocado Breakfast Toast',
    description: 'The ultimate breakfast toast with smashed avocado, poached egg, and a sprinkle of chili flakes.',
    image: foodImage('avocado toast poached egg'),
    category: 'Breakfast',
    time: '15 mins',
    difficulty: 'Easy',
    calories: 320,
    author: 'Emma Johnson',
    date: 'March 13, 2024',
    ingredients: ['Sourdough Bread', 'Ripe Avocado', 'Eggs', 'Red Pepper Flakes', 'Lemon Juice', 'Salt & Pepper'],
    instructions: ['Toast the bread.', 'Mash avocado with lemon juice and salt.', 'Poach the eggs.', 'Spread avocado on toast.', 'Top with egg and chili flakes.'],
    servings: 1,
    tags: ['Breakfast', 'Vegetarian', 'Quick'],
    featured: true,
    trending: false
  },
  {
    id: '4',
    title: 'Classic Italian Margherita Pizza',
    description: 'Authentic thin-crust pizza topped with fresh mozzarella, tomatoes, and basil leaves.',
    image: foodImage('margherita pizza'),
    category: 'Dinner',
    time: '45 mins',
    difficulty: 'Medium',
    calories: 520,
    author: 'Luca Romano',
    date: 'March 12, 2024',
    ingredients: ['Pizza Dough', 'San Marzano Tomatoes', 'Fresh Mozzarella', 'Fresh Basil', 'Olive Oil'],
    instructions: ['Preheat oven to 500°F.', 'Roll out dough.', 'Spread tomato sauce.', 'Add mozzarella slices.', 'Bake for 10-12 mins.', 'Top with fresh basil.'],
    servings: 2,
    tags: ['Italian', 'Pizza', 'Vegetarian'],
    featured: true,
    trending: true
  },
  {
    id: '5',
    title: 'Thai Coconut Curry Soup',
    description: 'A fragrant and spicy coconut curry soup with rice noodles and fresh herbs.',
    image: foodImage('thai coconut curry soup'),
    category: 'Dinner',
    time: '30 mins',
    difficulty: 'Medium',
    calories: 410,
    author: 'Aisha Rahman',
    date: 'March 11, 2024',
    ingredients: ['Coconut Milk', 'Red Curry Paste', 'Rice Noodles', 'Tofu or Chicken', 'Bell Peppers', 'Cilantro', 'Lime'],
    instructions: ['Sauté curry paste.', 'Add coconut milk and broth.', 'Simmer with veggies and protein.', 'Cook noodles separately.', 'Combine and serve with lime.'],
    servings: 3,
    tags: ['Thai', 'Soup', 'Spicy'],
    featured: true,
    trending: false
  },
  {
    id: '6',
    title: 'Grilled Lemon Herb Chicken',
    description: 'Juicy chicken breasts marinated in lemon, garlic, and fresh herbs.',
    image: foodImage('grilled lemon herb chicken'),
    category: 'Dinner',
    time: '40 mins',
    difficulty: 'Easy',
    calories: 350,
    author: 'Olivia Martinez',
    date: 'March 10, 2024',
    ingredients: ['Chicken Breast', 'Lemon', 'Garlic', 'Rosemary', 'Thyme'],
    instructions: ['Marinate chicken.', 'Grill for 6-8 mins per side.', 'Rest before serving.'],
    servings: 4,
    tags: ['Chicken', 'Dinner', 'Healthy'],
    trending: true
  },
  {
    id: '7',
    title: 'Beef Stir Fry with Vegetables',
    description: 'Quick and easy beef stir fry with a savory soy-ginger sauce.',
    image: foodImage('beef stir fry vegetables'),
    category: 'Dinner',
    time: '20 mins',
    difficulty: 'Easy',
    calories: 420,
    author: 'Daniel Kim',
    date: 'March 9, 2024',
    ingredients: ['Flank Steak', 'Broccoli', 'Carrots', 'Soy Sauce', 'Ginger', 'Garlic'],
    instructions: ['Slice beef thinly.', 'Sauté beef until browned.', 'Add veggies and sauce.', 'Stir fry until tender.'],
    servings: 4,
    tags: ['Beef', 'Quick', 'Asian'],
    trending: true
  },
  {
    id: '8',
    title: 'Chocolate Lava Cake',
    description: 'Decadent chocolate cake with a gooey, molten center.',
    image: foodImage('chocolate lava cake'),
    category: 'Desserts',
    time: '20 mins',
    difficulty: 'Medium',
    calories: 480,
    author: 'Daniel Kim',
    date: 'March 8, 2024',
    ingredients: ['Dark Chocolate', 'Butter', 'Eggs', 'Sugar', 'Flour'],
    instructions: ['Melt chocolate and butter.', 'Whisk eggs and sugar.', 'Combine and add flour.', 'Bake at 425°F for 12 mins.'],
    servings: 2,
    tags: ['Chocolate', 'Dessert', 'Baking'],
    trending: true
  },
  {
    id: '9',
    title: 'Strawberry Cheesecake',
    description: 'Creamy New York style cheesecake topped with fresh strawberry glaze.',
    image: foodImage('strawberry cheesecake'),
    category: 'Desserts',
    time: '60 mins',
    difficulty: 'Hard',
    calories: 550,
    author: 'Daniel Kim',
    date: 'March 7, 2024',
    ingredients: ['Cream Cheese', 'Graham Crackers', 'Sugar', 'Eggs', 'Strawberries'],
    instructions: ['Make crust.', 'Mix filling.', 'Bake in water bath.', 'Chill overnight.', 'Top with strawberries.'],
    servings: 12,
    tags: ['Cake', 'Dessert', 'Fruit'],
    trending: true
  },
  {
    id: '10',
    title: 'Spicy Korean Fried Chicken',
    description: 'Extra crispy fried chicken coated in a sweet and spicy gochujang sauce.',
    image: foodImage('korean fried chicken'),
    category: 'Dinner',
    time: '45 mins',
    difficulty: 'Medium',
    calories: 580,
    author: 'Daniel Kim',
    date: 'March 6, 2024',
    ingredients: ['Chicken Wings', 'Potato Starch', 'Gochujang', 'Honey', 'Soy Sauce', 'Rice Vinegar'],
    instructions: ['Season and coat chicken wings in starch.', 'Double-fry for extra crisp texture.', 'Simmer gochujang, honey, soy sauce, and vinegar.', 'Toss hot chicken in sauce just before serving.'],
    servings: 4,
    tags: ['Asian', 'Chicken', 'Spicy'],
    trending: true
  },
  {
    id: '11',
    title: 'Overnight Chia Berry Oats',
    description: 'Creamy oats with chia seeds, Greek yogurt, and mixed berries for an easy make-ahead breakfast.',
    image: foodImage('overnight oats berries'),
    category: 'Breakfast',
    time: '10 mins + chill',
    difficulty: 'Easy',
    calories: 300,
    author: 'Emma Johnson',
    date: 'March 5, 2024',
    ingredients: ['Rolled Oats', 'Chia Seeds', 'Greek Yogurt', 'Milk', 'Honey', 'Mixed Berries'],
    instructions: ['Mix oats, chia, yogurt, milk, and honey in a jar.', 'Refrigerate overnight.', 'Top with fresh berries before serving.'],
    servings: 2,
    tags: ['Breakfast', 'Healthy', 'Meal Prep'],
    trending: true
  },
  {
    id: '12',
    title: 'Turkey Avocado Club Wrap',
    description: 'A satisfying lunch wrap loaded with roasted turkey, avocado, crisp lettuce, and tomato.',
    image: foodImage('turkey avocado wrap'),
    category: 'Lunch',
    time: '15 mins',
    difficulty: 'Easy',
    calories: 430,
    author: 'Olivia Martinez',
    date: 'March 4, 2024',
    ingredients: ['Large Tortilla', 'Sliced Turkey', 'Avocado', 'Romaine Lettuce', 'Tomato', 'Mustard Mayo'],
    instructions: ['Spread mustard mayo over the tortilla.', 'Layer turkey, avocado, lettuce, and tomato.', 'Roll tightly and slice in half.'],
    servings: 1,
    tags: ['Lunch', 'Quick', 'High Protein']
  },
  {
    id: '13',
    title: 'Grilled Salmon Quinoa Plate',
    description: 'Omega-3 rich salmon served over fluffy quinoa with roasted asparagus and lemon.',
    image: foodImage('grilled salmon quinoa'),
    category: 'Healthy Meals',
    time: '30 mins',
    difficulty: 'Medium',
    calories: 510,
    author: 'Emma Johnson',
    date: 'March 3, 2024',
    ingredients: ['Salmon Fillets', 'Quinoa', 'Asparagus', 'Olive Oil', 'Lemon', 'Garlic Powder'],
    instructions: ['Cook quinoa and set aside.', 'Season salmon and grill skin-side down first.', 'Roast asparagus with olive oil and salt.', 'Serve salmon over quinoa with lemon wedges.'],
    servings: 2,
    tags: ['Healthy', 'Seafood', 'Gluten-Free'],
    trending: true
  },
  {
    id: '14',
    title: 'Rainbow Vegan Buddha Bowl',
    description: 'A colorful bowl of roasted chickpeas, brown rice, crunchy vegetables, and tahini dressing.',
    image: foodImage('vegan buddha bowl'),
    category: 'Vegan',
    time: '35 mins',
    difficulty: 'Easy',
    calories: 420,
    author: 'Emma Johnson',
    date: 'March 2, 2024',
    ingredients: ['Brown Rice', 'Chickpeas', 'Red Cabbage', 'Carrots', 'Cucumber', 'Tahini', 'Lemon'],
    instructions: ['Roast seasoned chickpeas until crisp.', 'Cook brown rice.', 'Slice vegetables thinly.', 'Whisk tahini with lemon and water.', 'Assemble and drizzle dressing.'],
    servings: 2,
    tags: ['Vegan', 'Healthy', 'Meal Prep'],
    featured: true,
    trending: true
  },
  {
    id: '15',
    title: 'Mango Lassi Smoothie',
    description: 'A refreshing and creamy Indian-style yogurt drink blended with sweet ripe mango.',
    image: foodImage('mango lassi'),
    category: 'Drinks',
    time: '8 mins',
    difficulty: 'Easy',
    calories: 210,
    author: 'Aisha Rahman',
    date: 'March 1, 2024',
    ingredients: ['Ripe Mango', 'Greek Yogurt', 'Milk', 'Honey', 'Cardamom', 'Ice Cubes'],
    instructions: ['Add all ingredients to a blender.', 'Blend until smooth and frothy.', 'Serve chilled with a pinch of cardamom.'],
    servings: 2,
    tags: ['Drinks', 'Quick', 'Vegetarian']
  },
  {
    id: '16',
    title: 'Blueberry Buttermilk Pancakes',
    description: 'Fluffy pancakes packed with juicy blueberries and served with warm maple syrup.',
    image: foodImage('blueberry pancakes'),
    category: 'Breakfast',
    time: '25 mins',
    difficulty: 'Easy',
    calories: 390,
    author: 'Daniel Kim',
    date: 'February 29, 2024',
    ingredients: ['Flour', 'Buttermilk', 'Egg', 'Baking Powder', 'Blueberries', 'Butter', 'Maple Syrup'],
    instructions: ['Whisk dry ingredients in one bowl and wet ingredients in another.', 'Combine gently and fold in blueberries.', 'Cook batter on a buttered griddle until golden.', 'Serve with maple syrup.'],
    servings: 4,
    tags: ['Breakfast', 'Sweet', 'Family Favorite']
  },
  {
    id: '17',
    title: 'Parmesan Mushroom Risotto',
    description: 'Creamy arborio rice slowly cooked with mushrooms, stock, and parmesan cheese.',
    image: foodImage('mushroom risotto'),
    category: 'Dinner',
    time: '40 mins',
    difficulty: 'Hard',
    calories: 470,
    author: 'Luca Romano',
    date: 'February 28, 2024',
    ingredients: ['Arborio Rice', 'Mushrooms', 'Shallot', 'Vegetable Stock', 'White Wine', 'Parmesan', 'Butter'],
    instructions: ['Saute shallot and mushrooms.', 'Toast arborio rice and deglaze with wine.', 'Add warm stock gradually while stirring.', 'Finish with butter and parmesan.'],
    servings: 4,
    tags: ['Italian', 'Comfort Food', 'Vegetarian'],
    trending: true
  },
  {
    id: '18',
    title: 'Classic Tiramisu Cups',
    description: 'Coffee-soaked ladyfingers layered with mascarpone cream and cocoa powder.',
    image: foodImage('tiramisu dessert'),
    category: 'Desserts',
    time: '30 mins + chill',
    difficulty: 'Medium',
    calories: 430,
    author: 'Daniel Kim',
    date: 'February 27, 2024',
    ingredients: ['Ladyfingers', 'Espresso', 'Mascarpone', 'Egg Yolks', 'Sugar', 'Cocoa Powder'],
    instructions: ['Whisk egg yolks and sugar until pale.', 'Fold in mascarpone for a smooth cream.', 'Dip ladyfingers briefly in espresso.', 'Layer cream and ladyfingers in cups.', 'Chill and dust with cocoa before serving.'],
    servings: 6,
    tags: ['Dessert', 'Italian', 'No-Bake'],
    trending: true
  },
  {
    id: '19',
    title: 'Hearty Lentil Spinach Soup',
    description: 'Protein-rich lentil soup simmered with vegetables, spinach, and warming spices.',
    image: foodImage('lentil spinach soup'),
    category: 'Vegan',
    time: '45 mins',
    difficulty: 'Easy',
    calories: 340,
    author: 'Emma Johnson',
    date: 'February 26, 2024',
    ingredients: ['Brown Lentils', 'Onion', 'Carrot', 'Celery', 'Spinach', 'Cumin', 'Vegetable Broth'],
    instructions: ['Saute onion, carrot, and celery.', 'Add lentils, cumin, and broth.', 'Simmer until lentils are tender.', 'Stir in spinach and cook for 2 minutes.'],
    servings: 4,
    tags: ['Vegan', 'Healthy', 'Soup']
  },
  {
    id: '20',
    title: 'Cucumber Mint Cooler',
    description: 'A light and refreshing cooler made with cucumber, mint, lime, and sparkling water.',
    image: foodImage('cucumber mint drink'),
    category: 'Drinks',
    time: '10 mins',
    difficulty: 'Easy',
    calories: 70,
    author: 'Aisha Rahman',
    date: 'February 25, 2024',
    ingredients: ['Cucumber', 'Fresh Mint', 'Lime Juice', 'Sparkling Water', 'Honey', 'Ice Cubes'],
    instructions: ['Muddle cucumber and mint lightly.', 'Add lime juice and honey.', 'Top with ice and sparkling water.', 'Stir and serve immediately.'],
    servings: 2,
    tags: ['Drinks', 'Summer', 'Hydrating']
  },
  {
    id: '21',
    title: 'Eggs Benedict with Hollandaise',
    description: 'Classic brunch staple with poached eggs on toasted English muffins, Canadian bacon, and silky hollandaise sauce.',
    image: foodImage('eggs benedict hollandaise'),
    category: 'Breakfast',
    time: '30 mins',
    difficulty: 'Hard',
    calories: 480,
    author: 'Olivia Martinez',
    date: 'February 24, 2024',
    ingredients: ['English Muffins', 'Eggs', 'Canadian Bacon', 'Butter', 'Egg Yolks', 'Lemon Juice', 'White Vinegar'],
    instructions: ['Make hollandaise by whisking yolks with lemon over a double boiler, slowly adding butter.', 'Poach eggs in simmering water with a splash of vinegar.', 'Toast muffins and warm the bacon.', 'Assemble and top generously with hollandaise.'],
    servings: 2,
    tags: ['Breakfast', 'Brunch', 'Classic']
  },
  {
    id: '22',
    title: 'Berry Smoothie Bowl',
    description: 'Thick and creamy mixed berry smoothie bowl topped with granola, fresh fruit, chia seeds, and a drizzle of honey.',
    image: foodImage('berry smoothie bowl'),
    category: 'Breakfast',
    time: '10 mins',
    difficulty: 'Easy',
    calories: 340,
    author: 'Emma Johnson',
    date: 'February 23, 2024',
    ingredients: ['Frozen Mixed Berries', 'Banana', 'Greek Yogurt', 'Almond Milk', 'Granola', 'Honey', 'Chia Seeds'],
    instructions: ['Blend berries, banana, yogurt, and almond milk until thick.', 'Pour into a bowl.', 'Top with granola, fresh berries, and a drizzle of honey.'],
    servings: 1,
    tags: ['Breakfast', 'Healthy', 'Quick'],
    trending: true
  },
  {
    id: '23',
    title: 'Chicken Caesar Salad',
    description: 'Crisp romaine lettuce with grilled chicken strips, parmesan shavings, croutons, and classic creamy Caesar dressing.',
    image: foodImage('chicken caesar salad'),
    category: 'Lunch',
    time: '20 mins',
    difficulty: 'Easy',
    calories: 360,
    author: 'Olivia Martinez',
    date: 'February 22, 2024',
    ingredients: ['Romaine Lettuce', 'Grilled Chicken Breast', 'Parmesan', 'Croutons', 'Caesar Dressing', 'Lemon'],
    instructions: ['Grill chicken and slice into strips.', 'Chop romaine lettuce.', 'Toss with Caesar dressing.', 'Top with chicken, croutons, and parmesan.'],
    servings: 2,
    tags: ['Lunch', 'Salad', 'Quick'],
    trending: true
  },
  {
    id: '24',
    title: 'Caprese Panini',
    description: 'Golden-pressed sandwich with fresh mozzarella, ripe tomatoes, basil, and a drizzle of balsamic glaze.',
    image: foodImage('caprese panini sandwich'),
    category: 'Lunch',
    time: '15 mins',
    difficulty: 'Easy',
    calories: 400,
    author: 'Luca Romano',
    date: 'February 21, 2024',
    ingredients: ['Ciabatta Bread', 'Fresh Mozzarella', 'Tomatoes', 'Fresh Basil', 'Balsamic Glaze', 'Olive Oil'],
    instructions: ['Layer mozzarella, tomato, and basil on bread.', 'Drizzle with balsamic and olive oil.', 'Press in a panini grill until golden and melted.'],
    servings: 1,
    tags: ['Lunch', 'Italian', 'Vegetarian']
  },
  {
    id: '25',
    title: 'Spicy Tonkotsu Ramen',
    description: 'Rich creamy pork bone broth ramen with soft-boiled egg, chashu pork, nori, and spicy chili paste.',
    image: foodImage('spicy ramen noodles'),
    category: 'Lunch',
    time: '45 mins',
    difficulty: 'Hard',
    calories: 620,
    author: 'Daniel Kim',
    date: 'February 20, 2024',
    ingredients: ['Ramen Noodles', 'Pork Broth', 'Soft-Boiled Egg', 'Chashu Pork', 'Nori', 'Green Onion', 'Chili Paste'],
    instructions: ['Simmer pork broth with miso and chili paste.', 'Cook ramen noodles separately.', 'Layer noodles in broth.', 'Top with egg, pork, nori, and green onion.'],
    servings: 2,
    tags: ['Lunch', 'Asian', 'Spicy']
  },
  {
    id: '26',
    title: 'Mediterranean Quinoa Salad',
    description: 'Light and protein-packed salad with quinoa, cucumber, olives, feta, sun-dried tomatoes, and herb vinaigrette.',
    image: foodImage('quinoa power salad'),
    category: 'Lunch',
    time: '25 mins',
    difficulty: 'Easy',
    calories: 410,
    author: 'Emma Johnson',
    date: 'February 19, 2024',
    ingredients: ['Quinoa', 'Cucumber', 'Kalamata Olives', 'Feta Cheese', 'Sun-Dried Tomatoes', 'Red Onion', 'Herb Vinaigrette'],
    instructions: ['Cook and chill quinoa.', 'Dice cucumber and red onion.', 'Combine all ingredients.', 'Toss with herb vinaigrette and serve.'],
    servings: 3,
    tags: ['Lunch', 'Healthy', 'Mediterranean'],
    trending: true
  },
  {
    id: '27',
    title: 'Salted Caramel Brownies',
    description: 'Dense and fudgy chocolate brownies swirled with gooey salted caramel and finished with sea salt flakes.',
    image: foodImage('salted caramel brownies'),
    category: 'Desserts',
    time: '40 mins',
    difficulty: 'Medium',
    calories: 510,
    author: 'Daniel Kim',
    date: 'February 18, 2024',
    ingredients: ['Dark Chocolate', 'Butter', 'Eggs', 'Sugar', 'Flour', 'Caramel Sauce', 'Sea Salt'],
    instructions: ['Melt chocolate and butter together.', 'Whisk in eggs and sugar.', 'Fold in flour.', 'Swirl in caramel sauce and sprinkle sea salt.', 'Bake at 350°F for 25 mins.'],
    servings: 9,
    tags: ['Dessert', 'Chocolate', 'Baking'],
    trending: true
  },
  {
    id: '28',
    title: 'French Macarons',
    description: 'Delicate almond meringue shells in assorted pastel colors sandwiched with silky buttercream filling.',
    image: foodImage('french macarons'),
    category: 'Desserts',
    time: '90 mins',
    difficulty: 'Hard',
    calories: 160,
    author: 'Daniel Kim',
    date: 'February 17, 2024',
    ingredients: ['Almond Flour', 'Powdered Sugar', 'Egg Whites', 'Granulated Sugar', 'Butter', 'Heavy Cream', 'Food Coloring'],
    instructions: ['Sift almond flour and powdered sugar.', 'Whip egg whites to stiff peaks with sugar.', 'Fold dry ingredients into meringue.', 'Pipe onto baking sheet and rest 30 mins.', 'Bake at 300°F, cool, then fill.'],
    servings: 24,
    tags: ['Dessert', 'French', 'Baking']
  },
  {
    id: '29',
    title: 'Sweet Potato Black Bean Tacos',
    description: 'Smoky roasted sweet potato and black bean tacos with avocado crema, pickled red onion, and fresh jalapeño.',
    image: foodImage('sweet potato black bean tacos'),
    category: 'Vegan',
    time: '30 mins',
    difficulty: 'Easy',
    calories: 380,
    author: 'Emma Johnson',
    date: 'February 16, 2024',
    ingredients: ['Corn Tortillas', 'Sweet Potato', 'Black Beans', 'Avocado', 'Red Onion', 'Jalapeño', 'Lime'],
    instructions: ['Cube and roast sweet potato at 425°F until caramelized.', 'Warm black beans with cumin and garlic.', 'Blend avocado with lime juice for crema.', 'Assemble tacos and garnish with pickled onion.'],
    servings: 4,
    tags: ['Vegan', 'Mexican', 'Gluten-Free'],
    trending: true
  },
  {
    id: '30',
    title: 'Chickpea Spinach Curry',
    description: 'Hearty warming curry with tender chickpeas, wilted spinach, and aromatic garam masala in a creamy tomato base.',
    image: foodImage('chickpea spinach curry'),
    category: 'Vegan',
    time: '35 mins',
    difficulty: 'Easy',
    calories: 370,
    author: 'Aisha Rahman',
    date: 'February 15, 2024',
    ingredients: ['Chickpeas', 'Spinach', 'Diced Tomatoes', 'Onion', 'Garam Masala', 'Cumin', 'Coconut Milk'],
    instructions: ['Sauté onion with cumin and garam masala.', 'Add tomatoes and simmer 5 mins.', 'Add chickpeas and coconut milk.', 'Stir in spinach until wilted and serve with rice.'],
    servings: 4,
    tags: ['Vegan', 'Indian', 'High Protein']
  },
  {
    id: '31',
    title: 'Roasted Veggie Pasta Primavera',
    description: 'Colorful roasted seasonal vegetables tossed with al dente penne in a light garlic olive oil sauce.',
    image: foodImage('roasted vegetable pasta'),
    category: 'Vegan',
    time: '40 mins',
    difficulty: 'Easy',
    calories: 420,
    author: 'Luca Romano',
    date: 'February 14, 2024',
    ingredients: ['Penne Pasta', 'Zucchini', 'Bell Peppers', 'Cherry Tomatoes', 'Asparagus', 'Garlic', 'Olive Oil', 'Fresh Basil'],
    instructions: ['Roast vegetables with olive oil at 400°F for 20 mins.', 'Cook pasta until al dente.', 'Warm garlic in olive oil in a large pan.', 'Toss pasta with roasted veggies, garlic oil, and basil.'],
    servings: 4,
    tags: ['Vegan', 'Italian', 'Pasta']
  },
  {
    id: '32',
    title: 'Iced Matcha Latte',
    description: 'Smooth ceremonial-grade matcha whisked with hot water and shaken with oat milk and honey over ice.',
    image: foodImage('iced matcha latte'),
    category: 'Drinks',
    time: '5 mins',
    difficulty: 'Easy',
    calories: 120,
    author: 'Aisha Rahman',
    date: 'February 13, 2024',
    ingredients: ['Ceremonial Matcha Powder', 'Oat Milk', 'Honey', 'Ice Cubes', 'Hot Water'],
    instructions: ['Sift matcha and whisk with 2oz hot water until frothy.', 'Add honey and stir.', 'Fill a glass with ice and pour cold oat milk.', 'Pour matcha over milk and gently stir.'],
    servings: 1,
    tags: ['Drinks', 'Healthy', 'Vegan'],
    trending: true
  },
  {
    id: '33',
    title: 'Homemade Strawberry Lemonade',
    description: 'Freshly squeezed lemonade swirled with sweet strawberry purée and bright mint leaves.',
    image: foodImage('homemade lemonade'),
    category: 'Drinks',
    time: '15 mins',
    difficulty: 'Easy',
    calories: 130,
    author: 'Emma Johnson',
    date: 'February 12, 2024',
    ingredients: ['Lemons', 'Strawberries', 'Sugar', 'Cold Water', 'Ice', 'Fresh Mint'],
    instructions: ['Blend strawberries until smooth and strain.', 'Make simple syrup with sugar and hot water.', 'Mix lemon juice, strawberry purée, syrup, and cold water.', 'Serve over ice garnished with mint.'],
    servings: 4,
    tags: ['Drinks', 'Summer', 'Fruit']
  },
  {
    id: '34',
    title: 'Spiced Hot Chocolate',
    description: 'Velvety dark hot chocolate with cinnamon, vanilla, and a pinch of cayenne for a warming spiced kick.',
    image: foodImage('spiced hot chocolate'),
    category: 'Drinks',
    time: '10 mins',
    difficulty: 'Easy',
    calories: 200,
    author: 'Daniel Kim',
    date: 'February 11, 2024',
    ingredients: ['Whole Milk', 'Dark Cocoa Powder', 'Dark Chocolate', 'Sugar', 'Cinnamon', 'Cayenne Pepper', 'Vanilla Extract'],
    instructions: ['Warm milk over medium heat.', 'Whisk in cocoa, chocolate, and sugar until smooth.', 'Add cinnamon, vanilla, and a pinch of cayenne.', 'Pour into mugs and top with whipped cream.'],
    servings: 2,
    tags: ['Drinks', 'Warm', 'Chocolate']
  }
];

const categoryImages: Record<string, string> = {
  Breakfast: foodImage('healthy breakfast table'),
  Lunch: foodImage('fresh lunch bowl'),
  Dinner: foodImage('dinner plate gourmet'),
  Desserts: foodImage('dessert table cakes'),
  Vegan: foodImage('vegan food platter'),
  Drinks: foodImage('fresh drinks mocktails'),
};

export const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Vegan', 'Drinks'].map((name) => ({
  name,
  image: categoryImages[name],
  count: RECIPES.filter((recipe) => recipe.category === name).length,
}));

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '10 Quick Breakfast Recipes for Busy Mornings',
    excerpt: 'Start your day right with these easy and nutritious breakfast ideas that take less than 15 minutes.',
    content: 'Full article content about breakfast...',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800&auto=format&fit=crop&q=80',
    author: 'Emma Johnson',
    date: 'March 10, 2024',
    category: 'Tips'
  },
  {
    id: '2',
    title: '5 Secrets to Perfect Homemade Pizza',
    excerpt: 'Learn the professional techniques for making restaurant-quality pizza in your own kitchen.',
    content: 'Full article content about pizza...',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&auto=format&fit=crop&q=80',
    author: 'Luca Romano',
    date: 'March 8, 2024',
    category: 'Guides'
  },
  {
    id: '3',
    title: 'Healthy Smoothies for Energy',
    excerpt: 'Boost your energy levels with these delicious and nutrient-packed smoothie recipes.',
    content: 'Full article content about smoothies...',
    image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&auto=format&fit=crop&q=80',
    author: 'Emma Johnson',
    date: 'March 5, 2024',
    category: 'Healthy'
  },
  {
    id: '4',
    title: 'Street Food Recipes Around the World',
    excerpt: 'Explore the flavors of global street food with these authentic recipes you can make at home.',
    content: 'Full article content...',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&auto=format&fit=crop&q=80',
    author: 'Aisha Rahman',
    date: 'March 3, 2024',
    category: 'Travel'
  },
  {
    id: '5',
    title: 'Cooking Pasta Like an Italian Chef',
    excerpt: 'Master the art of pasta making with these traditional Italian techniques.',
    content: 'Full article content...',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&auto=format&fit=crop&q=80',
    author: 'Luca Romano',
    date: 'March 1, 2024',
    category: 'Guides'
  }
];

// Add more blog posts
for (let i = 6; i <= 20; i++) {
  BLOG_POSTS.push({
    id: i.toString(),
    title: `Food Blog Article ${i}: Essential Cooking Tips`,
    excerpt: 'Discover new ways to enhance your cooking skills and impress your guests.',
    content: 'Detailed article content...',
    image: [
      'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1504754276286-98c53b4869d6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80',
    ][(i - 6) % 15],
    author: AUTHORS[i % AUTHORS.length].name,
    date: 'February 2024',
    category: ['Tips', 'Guides', 'Healthy', 'Travel'][i % 4]
  });
}
