import { Product, TimelineEvent, Recipe, QuizQuestion, FAQItem, Store, Testimonial, FlavorNode } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'original',
    name: 'Dr Pepper Original',
    tagline: 'The Authentic 23-Flavor Masterpiece',
    description: 'Since 1885, Dr Pepper has remained a true original. Our secret recipe—a precise formulation of 23 signature, natural fruit, spice, and botanical flavors—delivers a sensory experience that cannot be copied, duplicated, or defined.',
    flavorNotes: ['Wild Cherry', 'Rich Vanilla', 'Sweet Almond', 'Warm Cinnamon', 'Caramel Molasses', 'Piquant Licorice', 'Allspice'],
    calories: 150,
    sugar: '39g',
    caffeine: '41mg',
    size: '12 FL OZ (355 mL)',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=600', // Premium Unsplash fallback, we can overlay style
    color: 'from-[#611224] to-[#3B0712]',
    accentColor: '#D97706', // gold
    glowColor: 'rgba(97, 18, 36, 0.7)',
    rating: 4.9,
    buyUrl: 'https://www.drpepper.com/en/products/dr-pepper'
  },
  {
    id: 'zero-sugar',
    name: 'Dr Pepper Zero Sugar',
    tagline: 'Zero Compromise, Infinite Taste',
    description: 'Experience the full majesty of the original 23 flavors with absolutely zero sugar. Engineered with a advanced sweetener system that matches the rich mouthfeel and bold, sparkling finish of our classic formula.',
    flavorNotes: ['Bold Cherry', 'Madagascan Vanilla', 'Warm Nutmeg', 'Sweet Toasted Almond', 'Roasted Cocoa', 'Star Anise', 'Citrus Zest'],
    calories: 0,
    sugar: '0g',
    caffeine: '41mg',
    size: '12 FL OZ (355 mL)',
    imageUrl: 'https://images.unsplash.com/photo-1527960656306-ee376a80ab48?auto=format&fit=crop&q=80&w=600',
    color: 'from-[#1E1B1C] to-[#09090A]',
    accentColor: '#FFFFFF', // silver
    glowColor: 'rgba(30, 27, 28, 0.8)',
    rating: 4.8,
    buyUrl: 'https://www.drpepper.com/en/products/dr-pepper-zero-sugar'
  },
  {
    id: 'cherry',
    name: 'Dr Pepper Cherry',
    tagline: 'Smooth Cherry, Deep Refreshment',
    description: 'We took our timeless, legendary blend of 23 flavors and infused it with an extra burst of sweet, smooth wild cherry. The result is a richer, darker, and incredibly satisfying twist on your favorite soft drink.',
    flavorNotes: ['Wild Black Cherry', 'Tart Maraschino', 'Sweet Plum', 'Vanilla Custard', 'Caramel Sugar', 'Nutmeg Essence', 'Clove'],
    calories: 160,
    sugar: '44g',
    caffeine: '39mg',
    size: '12 FL OZ (355 mL)',
    imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
    color: 'from-[#800C25] to-[#450311]',
    accentColor: '#EF4444', // red
    glowColor: 'rgba(128, 12, 37, 0.7)',
    rating: 4.9,
    buyUrl: 'https://www.drpepper.com/en/products/dr-pepper-cherry'
  },
  {
    id: 'cream-soda',
    name: 'Dr Pepper Cream Soda',
    tagline: 'Liquid Gold Meets the 23-Flavor Symphony',
    description: 'A luxurious marriage of two American classics. We have paired our complex 23-flavor recipe with a silky, rich cream soda finish. One sip reveals a velvety texture and an opulent vanilla-forward finish.',
    flavorNotes: ['Bourbon Vanilla', 'Rich Whipped Cream', 'Toasted Marshmallow', 'Brown Sugar', 'Butterscotch', 'Ginger Bloom', 'Cardamom'],
    calories: 150,
    sugar: '40g',
    caffeine: '41mg',
    size: '12 FL OZ (355 mL)',
    imageUrl: 'https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&q=80&w=600',
    color: 'from-[#78350F] to-[#451A03]',
    accentColor: '#F59E0B', // gold cream
    glowColor: 'rgba(120, 53, 15, 0.7)',
    rating: 4.95,
    buyUrl: 'https://www.drpepper.com/en/products/dr-pepper-cream-soda'
  },
  {
    id: 'strawberries-cream',
    name: 'Dr Pepper Strawberries & Cream',
    tagline: 'Sweet Summer Strawberry in a Sea of Cream',
    description: 'Our newest sensory breakthrough. We have layered the vibrant, juicy sweetness of ripe summer strawberries onto our 23 signature ingredients, finished with a smooth, luxurious layer of sweet cream.',
    flavorNotes: ['Vibrant Wild Strawberry', 'Double Sweet Cream', 'Toasted Vanilla Custard', 'Citrus Blossom', 'Caramel Toffee', 'Almond Bark', 'Nutmeg Spice'],
    calories: 150,
    sugar: '39g',
    caffeine: '41mg',
    size: '12 FL OZ (355 mL)',
    imageUrl: 'https://images.unsplash.com/photo-1555529733-0e670560f7e1?auto=format&fit=crop&q=80&w=600',
    color: 'from-[#9F1239] to-[#4C0519]',
    accentColor: '#FDA4AF', // strawberry rose
    glowColor: 'rgba(159, 18, 57, 0.7)',
    rating: 4.9,
    buyUrl: 'https://www.drpepper.com/en/products/dr-pepper-strawberries-and-cream'
  },
  {
    id: 'diet',
    name: 'Dr Pepper Diet',
    tagline: 'The Unmistakable 23 Flavors, 100% Guilt-Free',
    description: 'Created for the true connoisseur. Dr Pepper Diet offers the authentic, rich spice blend of Charles Alderton’s 1885 recipe with zero sugar, zero calories, and zero carbs. Perfectly light, crisp, and fully refreshing.',
    flavorNotes: ['Classic Alderton Blend', 'Toasted Vanilla', 'Allspice Accent', 'Mild Cinnamon', 'Nutmeg Hue', 'Sweet Almond', 'Fizzy Citrus'],
    calories: 0,
    sugar: '0g',
    caffeine: '41mg',
    size: '12 FL OZ (355 mL)',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=600',
    color: 'from-[#4B5563] to-[#1F2937]',
    accentColor: '#9CA3AF', // light gray
    glowColor: 'rgba(75, 85, 99, 0.7)',
    rating: 4.7,
    buyUrl: 'https://www.drpepper.com/en/products/diet-dr-pepper'
  },
  {
    id: 'dark-berry',
    name: 'Dr Pepper Dark Berry',
    tagline: 'Dark Berries in a Deep Velvet Mystery',
    description: 'A rare and highly sought-after seasonal masterpiece. We have fused our 23 signature flavors with a rich, dark fruit blend of blackberry, black currant, and black cherry, crafting a deep, mysterious berry-infused elixir.',
    flavorNotes: ['Wild Blackberry', 'Sweet Black Currant', 'Dark Blueberry', 'Plum Nectar', 'Warm Cinnamon', 'Rich Vanilla', 'Burnt Caramel'],
    calories: 160,
    sugar: '43g',
    caffeine: '39mg',
    size: '12 FL OZ (355 mL)',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=600',
    color: 'from-[#1E1B4B] to-[#0F0E26]',
    accentColor: '#818CF8', // indigo limited
    glowColor: 'rgba(30, 27, 75, 0.8)',
    isLimitedEdition: true,
    rating: 4.98,
    buyUrl: 'https://www.drpepper.com/en/products'
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1885',
    title: 'Charles Alderton’s Discovery',
    description: 'In Morrison’s Old Corner Drug Store in Waco, Texas, pharmacist Charles Alderton experiments with various fruit, herb, and spice extracts. He invents an incredibly popular soda with a completely unique fragrance, beating Coca-Cola to the market by a full year.',
    badge: 'The Oldest Major Soft Drink in America',
    iconType: 'birth'
  },
  {
    year: '1904',
    title: 'The World’s Fair Sensation',
    description: 'Dr Pepper is introduced to almost 20 million visitors at the St. Louis World’s Fair. Set alongside historic breakthroughs like the ice cream cone and hot dog, Dr Pepper becomes an instant national obsession.',
    badge: 'National Launch',
    iconType: 'celebrate'
  },
  {
    year: '1927',
    title: 'The "10, 2, and 4" Phenomenon',
    description: 'Dr. Walter Eddy discovers that the human body experiences a energy slump at 10:30 AM, 2:30 PM, and 4:30 PM. Dr Pepper capitalizes on this scientific discovery, launching the "10, 2, and 4" marketing campaign, encouraging a daily refreshing habit.',
    badge: 'Iconic Ad Campaign',
    iconType: 'bottle'
  },
  {
    year: '1970',
    title: 'The Golden Age of the Clock',
    description: 'Dr Pepper clocks become staple items in diners, gas stations, and homes across America. Featuring a glowing circular face and the iconic numbers, they solidify Dr Pepper as a permanent pillar of Americana culture.',
    badge: 'Cultural Icon',
    iconType: 'logo'
  },
  {
    year: '2021',
    title: 'Zero Sugar Breakthrough',
    description: 'An innovative breakthrough in beverage chemistry allows Keurig Dr Pepper to launch the Zero Sugar line. It offers the full-bodied mouthfeel and authentic 23-flavor punch of original Dr Pepper with zero calories and zero sugar.',
    badge: 'Next-Gen Formulation',
    iconType: 'modern'
  },
  {
    year: '2026',
    title: 'The Sensory Digital Experience',
    description: 'In the digital era, Dr Pepper continues to innovate by engaging younger generations through fully immersive, web-based flavor journeys, gamified loyalty clubs, and personalized flavor profiling.',
    badge: 'Interactive Future',
    iconType: 'celebrate'
  }
];

export const RECIPES: Recipe[] = [
  {
    id: 'wings',
    name: 'Spicy Dr Pepper Glazed BBQ Wings',
    category: 'cocktail', // Serving category / Savory style
    description: 'Crispy, baked chicken wings tossed in a sweet and spicy barbecue glaze infused with caramelized Dr Pepper. The soda’s cherry and vanilla notes caramelize perfectly to create a sticky, finger-licking finish.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800',
    ingredients: [
      '2 lbs Chicken wings, split',
      '1 can (12 oz) Dr Pepper Original',
      '1 cup Hickory-smoked barbecue sauce',
      '1/4 cup Apple cider vinegar',
      '2 tbsp Sriracha (or hot sauce of choice)',
      '1 tbsp Grated fresh garlic',
      '1 tsp Smoked paprika',
      'Toasted sesame seeds and chopped green onion'
    ],
    instructions: [
      'Preheat your oven to 425°F (220°C) and line a baking sheet with parchment paper.',
      'Toss the chicken wings with olive oil, salt, pepper, and smoked paprika. Bake for 35-40 minutes until deeply golden and crispy.',
      'While the wings bake, combine the Dr Pepper can, BBQ sauce, apple cider vinegar, sriracha, and grated garlic in a medium saucepan.',
      'Bring to a boil, then reduce heat to medium-low and simmer for 15-20 minutes until the glaze reduces by half and turns thick and sticky.',
      'Toss the hot, crispy wings directly in the warm Dr Pepper glaze until fully coated.',
      'Garnish with sesame seeds and green onions. Serve immediately with extra glaze for dipping.'
    ],
    prepTime: '50 Min',
    difficulty: 'Medium',
    likes: 1245
  },
  {
    id: 'float',
    name: 'Bourbon Vanilla Dr Pepper Float',
    category: 'float',
    description: 'The ultimate adult upgrade to a childhood classic. We combine cold, fizzy Dr Pepper Cream Soda with luxurious vanilla bean ice cream, a splash of premium Kentucky bourbon, and a hint of dark cherry syrup.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800',
    ingredients: [
      '1 can (12 oz) Dr Pepper Cream Soda (chilled)',
      '2 scoops Premium Vanilla Bean Ice Cream',
      '1.5 oz Kentucky Straight Bourbon Whiskey (optional)',
      '1 tbsp Amarena cherry syrup',
      'Fresh whipped cream and dark maraschino cherries'
    ],
    instructions: [
      'Pour the bourbon and Amarena cherry syrup into the bottom of a tall, chilled soda parlor glass.',
      'Gently add two large, firm scoops of vanilla bean ice cream into the glass.',
      'Slowly pour the chilled Dr Pepper Cream Soda over the ice cream, tilting the glass slightly to control the carbonation foam.',
      'Top with a dollop of fresh whipped cream and a dark maraschino cherry. Serve immediately with a straw and spoon.'
    ],
    prepTime: '5 Min',
    difficulty: 'Easy',
    likes: 938
  },
  {
    id: 'cake',
    name: 'Double Chocolate Dr Pepper Fudge Cake',
    category: 'dessert',
    description: 'An incredibly rich, moist, and decadent chocolate cake. The carbonation of Dr Pepper acts as a natural rising agent, creating an airy crumb, while its 23 spices deepen the rich cocoa flavor notes.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800',
    ingredients: [
      '2 cups All-purpose flour',
      '2 cups Granulated sugar',
      '1 cup Unsalted butter',
      '1 cup Dr Pepper Original',
      '1/2 cup Unsweetened cocoa powder',
      '1/2 cup Buttermilk',
      '2 large Eggs, beaten',
      '1 tsp Baking soda',
      '1 tsp Pure vanilla extract',
      'For Frosting: 1/2 cup butter, 6 tbsp Dr Pepper, 1/4 cup cocoa, 3 cups powdered sugar'
    ],
    instructions: [
      'Preheat your oven to 350°F (175°C). Grease and flour a 9x13 inch baking pan.',
      'In a large bowl, combine the flour and granulated sugar.',
      'In a saucepan, heat the butter, Dr Pepper, and cocoa powder over medium heat, bringing it just to a boil. Pour over the flour mixture and stir gently.',
      'Add the buttermilk, beaten eggs, baking soda, and vanilla. Whisk until the batter is smooth.',
      'Pour the batter into the prepared baking pan and bake for 30-35 minutes until a toothpick inserted in the center comes out clean.',
      'Make frosting by heating butter, Dr Pepper, and cocoa to a boil in a saucepan, then whisking in powdered sugar. Pour warm frosting over the warm cake.'
    ],
    prepTime: '45 Min',
    difficulty: 'Advanced',
    likes: 2154
  },
  {
    id: 'elixir',
    name: 'The Crimson Cherry Elixir Mocktail',
    category: 'mocktail',
    description: 'A refreshing, citrus-forward mocktail. The tartness of fresh lime juice and sweetness of pomegranate juice cut through the rich body of Dr Pepper Cherry, creating a highly balanced, sophisticated refresher.',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800',
    ingredients: [
      '6 oz Dr Pepper Cherry (chilled)',
      '2 oz Organic pomegranate juice',
      '0.5 oz Freshly squeezed lime juice',
      '3-4 Fresh mint leaves',
      'Lime wheel and fresh rosemary sprig for garnish',
      'Crushed ice'
    ],
    instructions: [
      'In a cocktail shaker, gently muddle the fresh mint leaves with the lime juice and pomegranate juice.',
      'Fill a highball glass to the brim with crushed ice.',
      'Strain the muddled pomegranate-citrus-mint mixture over the crushed ice.',
      'Top off the glass slowly with the chilled Dr Pepper Cherry.',
      'Gently stir with a bar spoon to create a beautiful gradient effect.',
      'Garnish with a fresh lime wheel and a rosemary sprig. Enjoy!'
    ],
    prepTime: '8 Min',
    difficulty: 'Easy',
    likes: 812
  }
];

export const FLAVOR_NODES: FlavorNode[] = [
  { name: 'Sarsaparilla & Licorice', description: 'Deep, earthy base notes that anchor the drink’s sweet and spicy herbal undertones.', color: '#451A03', intensity: 8 },
  { name: 'Dark Wild Cherry', description: 'A bold, fruity top-note that provides our signature stone-fruit sweetness and vibrant aroma.', color: '#9F1239', intensity: 10 },
  { name: 'Madagascar Vanilla', description: 'Smooth, creamy, and warm, rounding out the sharper citrus and spice notes with velvet luxury.', color: '#FCD34D', intensity: 7 },
  { name: 'Cassia Cinnamon', description: 'A sharp, aromatic baking spice that provides a delightful tingle of warmth on the finish.', color: '#B45309', intensity: 9 },
  { name: 'Bitter Almond Bark', description: 'An elegant, nutty note reminiscent of premium marzipan, giving a complex depth of flavor.', color: '#78350F', intensity: 6 },
  { name: 'Spiced Nutmeg & Clove', description: 'Exotic winter spices that provide complexity and a nostalgic, aromatic warmth.', color: '#7C2D12', intensity: 8 },
  { name: 'Zesty Sweet Orange', description: 'A burst of bright, tangy citrus oil that cuts through the rich spices to ensure clean refreshment.', color: '#EA580C', intensity: 5 },
  { name: 'Molasses & Brown Sugar', description: 'Deep, caramelized sugar notes that give Dr Pepper its iconic dark color and heavy mouthfeel.', color: '#1E1B1C', intensity: 9 }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Marcus Sterling',
    role: 'Sponsorship Director & Soda Sommelier',
    location: 'Austin, TX',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    comment: "Most sodas have one or two flavor profiles—sweet and cola, or tart and lemon. Dr Pepper is an orchestra. The way the cinnamon and dark cherry interlock with vanilla is a masterclass in food science. There is nothing else like it on Earth.",
    rating: 5,
    date: 'June 14, 2026'
  },
  {
    id: '2',
    name: 'Elena Rostova',
    role: 'Creative Designer & Lifelong Fan',
    location: 'Chicago, IL',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    comment: "The new Dr Pepper Strawberries & Cream is an absolute dream. It tastes like a luxury strawberry dessert but retains that classic, fizzy, spicy bite that makes Dr Pepper so iconic. This website feels exactly like the drink tastes—pure premium magic!",
    rating: 5,
    date: 'May 28, 2026'
  },
  {
    id: '3',
    name: 'Dr. Jason Vance',
    role: 'History Professor & Americana Collector',
    location: 'Waco, TX',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    comment: "Being from Waco, Dr Pepper is practically in our blood. It’s older than Coca-Cola and holds a unique place in American cultural history. The timeline on this site is incredibly accurate and beautifully interactive. A true love letter to Alderton's legacy.",
    rating: 5,
    date: 'July 2, 2026'
  }
];

export const STORES: Store[] = [
  {
    id: 'store-1',
    name: 'Morrison’s Corner Market (Historic Site)',
    address: '117 S 4th St',
    city: 'Waco',
    state: 'TX',
    zip: '76701',
    distance: '0.4 miles away',
    lat: 31.5513,
    lng: -97.1294,
    phone: '(254) 757-1530',
    hours: '8:00 AM - 10:00 PM',
    isPartner: true,
    logo: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'store-2',
    name: 'SuperTarget Austin North',
    address: '12900 N Interstate 35',
    city: 'Austin',
    state: 'TX',
    zip: '78753',
    distance: '3.2 miles away',
    lat: 30.4015,
    lng: -97.6744,
    phone: '(512) 835-1200',
    hours: '7:00 AM - 11:00 PM',
    isPartner: true,
    logo: 'https://images.unsplash.com/photo-1580793241553-e9f1cce1d1af?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'store-3',
    name: 'Whole Foods Downtown Austin',
    address: '525 N Lamar Blvd',
    city: 'Austin',
    state: 'TX',
    zip: '78703',
    distance: '4.8 miles away',
    lat: 30.2706,
    lng: -97.7523,
    phone: '(512) 476-1201',
    hours: '8:00 AM - 10:00 PM',
    isPartner: false,
    logo: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'store-4',
    name: 'Kroger Fresh Fare Houston',
    address: '10306 S Post Oak Rd',
    city: 'Houston',
    state: 'TX',
    zip: '77035',
    distance: '7.1 miles away',
    lat: 29.6642,
    lng: -95.4674,
    phone: '(713) 721-0022',
    hours: '6:00 AM - Midnight',
    isPartner: true,
    logo: 'https://images.unsplash.com/photo-1601599561263-60a4e045917a?auto=format&fit=crop&q=80&w=100'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'What are the 23 secret flavors in Dr Pepper?',
    answer: 'The exact formulation of our 23 flavors remains an incredibly secure corporate secret, guarded inside a highly fortified vault in Texas. However, flavor experts generally agree that the unique taste profile is a sophisticated, balanced blend of cherry, vanilla, almond, caramel, licorice, ginger, orange, lemon, nutmeg, clove, cinnamon, and cardamon, among other natural fruit and spice extracts.',
    category: 'Recipe & Ingredients'
  },
  {
    question: 'Is Dr Pepper older than Coca-Cola?',
    answer: 'Yes! Dr Pepper was first formulated by pharmacist Charles Alderton in Waco, Texas, in 1885. It was officially served nationwide in 1885, beating Coca-Cola to the market by a full year (Coke was introduced in 1886). This makes Dr Pepper the oldest major soft drink brand in America.',
    category: 'History & Brand'
  },
  {
    question: 'What is the "10, 2, and 4" campaign?',
    answer: 'In the 1920s and 30s, scientific research proved that human blood sugar drops to its lowest levels at 10:30 AM, 2:30 PM, and 4:30 PM, causing a physical slump. Dr Pepper introduced the iconic "10, 2, and 4" clock, urging fans to drink Dr Pepper at those specific times to recharge their energy levels. It remains one of the most successful advertising campaigns in American history.',
    category: 'History & Brand'
  },
  {
    question: 'Are there gluten or animal products in Dr Pepper?',
    answer: 'Dr Pepper and all its flavor variants are completely gluten-free. Additionally, we do not use any animal-derived ingredients or byproducts, making Dr Pepper entirely vegan-friendly.',
    category: 'Nutritional Info'
  },
  {
    question: 'How does the Pepper Perks loyalty program work?',
    answer: 'Pepper Perks is our exclusive rewards club! By signing up, you earn points for every Dr Pepper purchase you make. Just upload your retail receipts or scan barcodes through our digital portal to redeem points for limited-edition merchandise, concert tickets, streaming gift cards, and exclusive brand apparel.',
    category: 'Rewards & Community'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: 'When it comes to dessert, what is your ultimate indulgence?',
    options: [
      { text: 'A classic, warm, spiced apple pie with cinnamon', score: { original: 3, diet: 3, cherry: 1 } },
      { text: 'A rich, decadent triple chocolate fudge cake', score: { cherry: 4, 'dark-berry': 3 } },
      { text: 'A silky, velvet vanilla bean crème brûlée', score: { 'cream-soda': 5, 'strawberries-cream': 2 } },
      { text: 'A bowl of freshly picked summer strawberries with heavy cream', score: { 'strawberries-cream': 5, 'cream-soda': 1 } }
    ]
  },
  {
    id: 2,
    text: 'Select your ideal environment/atmosphere:',
    options: [
      { text: 'A cozy, vintage mahogany-lined library with warm lighting', score: { original: 4, diet: 3, 'cream-soda': 2 } },
      { text: 'A neon-lit, futuristic rooftop lounge in a major metropolis', score: { 'zero-sugar': 4, 'dark-berry': 4 } },
      { text: 'An elegant, sun-drenched greenhouse filled with wild roses', score: { 'strawberries-cream': 4, cherry: 2 } },
      { text: 'A bustling, nostalgic 1950s diner with vinyl booths', score: { original: 2, diet: 3, 'cream-soda': 4 } }
    ]
  },
  {
    id: 3,
    text: 'How do you take your daily refreshments?',
    options: [
      { text: 'Fruity, bold, and bursting with vibrant berry juice', score: { cherry: 4, 'dark-berry': 5, 'strawberries-cream': 3 } },
      { text: 'Deep, rich, sweet, and incredibly creamy', score: { 'cream-soda': 5, 'strawberries-cream': 4 } },
      { text: 'Crisp, punchy, classic, and absolutely sugar-free', score: { 'zero-sugar': 5, diet: 5 } },
      { text: 'The timeless, authentic original, exactly as nature intended', score: { original: 5 } }
    ]
  },
  {
    id: 4,
    text: 'What is your favorite kind of adventure?',
    options: [
      { text: 'Exploring a historical town, finding hidden museum treasures', score: { original: 4, diet: 3 } },
      { text: 'Going to an underground indie-rock concert with high energy', score: { 'zero-sugar': 3, 'dark-berry': 5, cherry: 3 } },
      { text: 'A beautiful beach picnic under pastel-colored sunsets', score: { 'strawberries-cream': 4, 'cream-soda': 3 } },
      { text: 'A midnight stargazing session far away from city lights', score: { 'dark-berry': 4, 'zero-sugar': 4 } }
    ]
  }
];
