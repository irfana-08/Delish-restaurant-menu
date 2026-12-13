export type MenuCategoryId = 'south-indian' | 'cakes' | 'pastries' | 'chilled' | 'beverages';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: MenuCategoryId;
  description: string;
  servingNote: string;
  allergens: string;
  featured?: boolean;
  preparationOptions: string[];
}

export interface MenuCategory {
  id: MenuCategoryId;
  title: string;
  subtitle: string;
  batchNote: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'south-indian',
    title: 'SOUTH INDIAN',
    subtitle: 'Stone-ground dosas, steamed idlis, and aromatic filter kaapi served with fresh chutneys and sambar',
    batchNote: 'Prepared to order from the tawa · Served hot',
  },
  {
    id: 'cakes',
    title: 'CAKES',
    subtitle: 'Hand-sliced patisserie cakes layered fresh each morning',
    batchNote: 'Served by the slice · Whole cakes by advance note',
  },
  {
    id: 'pastries',
    title: 'PASTRIES',
    subtitle: 'Laminated viennoiserie and warm hearth-baked morning bakes',
    batchNote: 'Baked at 7:00 AM & 1:30 PM · Best enjoyed lightly warmed',
  },
  {
    id: 'chilled',
    title: 'CHILLED DESSERTS',
    subtitle: 'Silky custards, mousses, and fruit-forward cold sweets',
    batchNote: 'Plated cold from the pastry larder',
  },
  {
    id: 'beverages',
    title: 'JUICES & BEVERAGES',
    subtitle: 'Cold-pressed seasonal fruit juices, churned lassis, and spiced house brews',
    batchNote: 'Pressed fresh to order · Zero artificial syrups',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // SOUTH INDIAN
  {
    id: 'masala-dosa',
    name: 'Masala Dosa',
    price: 145,
    category: 'south-indian',
    description:
      'Crisp fermented rice-and-lentil crepe folded around spiced potato-onion masala, served with coconut chutney, tomato-garlic chutney, and sambar.',
    servingNote: 'Classic tawa-crisp crepe on banana leaf',
    allergens: 'Mustard · Curry Leaves (Vegan)',
    featured: true,
    preparationOptions: ['Classic Crisp', 'Extra Ghee Roast', 'No Onion / No Garlic Masala'],
  },
  {
    id: 'ghee-roast-dosa',
    name: 'Ghee Roast Dosa',
    price: 170,
    category: 'south-indian',
    description:
      'Paper-thin golden dosa slow-roasted with pure clarified cow ghee for a rich, nutty snap alongside three house chutneys and hot sambar.',
    servingNote: 'Aromatic golden roast',
    allergens: 'Dairy (Ghee)',
    featured: true,
    preparationOptions: ['Plain Paper Ghee Roast', 'With Gunpowder Podi'],
  },
  {
    id: 'idli-medu-vada',
    name: 'Steamed Idli & Medu Vada',
    price: 115,
    category: 'south-indian',
    description:
      'Two pillowy steamed rice cakes paired with a crisp spiced urad dal doughnut, fresh coconut chutney, and drumstick sambar.',
    servingNote: 'Light, comforting tiffin combo',
    allergens: 'Lentils · Mustard (Vegan)',
    preparationOptions: ['Classic Idli & Vada Combo', 'Dipped in Hot Sambar'],
  },
  {
    id: 'onion-tomato-uttapam',
    name: 'Onion Tomato Uttapam',
    price: 140,
    category: 'south-indian',
    description:
      'Thick, soft-centered fermented batter pancake griddled with sweet red onions, ripe tomatoes, green chilies, and fresh coriander.',
    servingNote: 'Hearty savory griddle cake',
    allergens: 'Mustard · Curry Leaves',
    preparationOptions: ['Medium Spice', 'Mild (No Green Chili)', 'With Butter'],
  },
  {
    id: 'ven-pongal',
    name: 'Ven Pongal',
    price: 130,
    category: 'south-indian',
    description:
      'Slow-simmered raw rice and roasted moong dal tempered generously with crushed black peppercorns, cumin, roasted cashews, and ghee.',
    servingNote: 'Served warm with coconut chutney & sambar',
    allergens: 'Dairy (Ghee) · Tree Nuts (Cashews)',
    preparationOptions: ['Traditional Ghee Tempering', 'Extra Roasted Cashews'],
  },
  {
    id: 'malabar-parotta-beef-aviyal',
    name: 'Malabar Parotta & Beef Aviyal',
    price: 235,
    category: 'south-indian',
    description:
      'Two flaky, hand-layered Malabar parottas served with slow-braised Kerala-style beef aviyal finished with cold-pressed coconut oil, shallots, and curry leaves.',
    servingNote: 'Flaky layered flatbread & spiced Kerala beef',
    allergens: 'Wheat · Coconut · Dairy (Ghee)',
    preparationOptions: ['Classic 2 Parottas & Beef Aviyal', 'Extra Parotta (+₹45)', 'Extra Gravy'],
  },
  {
    id: 'madras-filter-coffee',
    name: 'Madras Filter Coffee',
    price: 75,
    category: 'south-indian',
    description:
      'Freshly brewed Chikmagalur Arabica and chicory decoction frothed high with scalded milk in a traditional brass davara-tumbler.',
    servingNote: 'Served hot & frothy',
    allergens: 'Dairy',
    featured: true,
    preparationOptions: ['Regular Sugar', 'Less Sugar', 'Black Decoction'],
  },

  // CAKES
  {
    id: 'strawberry-cheesecake',
    name: 'Strawberry Cheesecake',
    price: 195,
    category: 'cakes',
    description:
      'Velvety baked cream cheese over a toasted graham crumb crust, crowned with glazed strawberries and fresh mint.',
    servingNote: 'Served chilled with berry compote',
    allergens: 'Dairy · Wheat · Eggs',
    featured: true,
    preparationOptions: ['Classic Chilled Slice', 'Extra Berry Compote', 'Lightly Whipped Cream Side'],
  },
  {
    id: 'red-velvet-cake',
    name: 'Red Velvet Cake',
    price: 165,
    category: 'cakes',
    description:
      'Tender buttermilk and mild cocoa sponge layered with lightly tangy Madagascar vanilla cream cheese frosting.',
    servingNote: 'Room temperature crumb for soft texture',
    allergens: 'Dairy · Wheat · Eggs',
    preparationOptions: ['Classic Slice', 'Warm Espresso Pairing Note'],
  },
  {
    id: 'mango-cake',
    name: 'Mango Cake',
    price: 185,
    category: 'cakes',
    description:
      'Feather-light vanilla chiffon layered with sweet Alphonso mango puree and airy chantilly cream.',
    servingNote: 'Chilled seasonal house favorite',
    allergens: 'Dairy · Wheat · Eggs',
    featured: true,
    preparationOptions: ['Classic Chilled Slice', 'Extra Mango Coulis'],
  },
  {
    id: 'tiramisu-sliced-cake',
    name: 'Tiramisu Sliced Cake',
    price: 210,
    category: 'cakes',
    description:
      'Espresso-drenched savoiardi sponge folded with whipped mascarpone zabaglione and dusted in dark Dutch cocoa.',
    servingNote: 'Dusted to order before plating',
    allergens: 'Dairy · Wheat · Eggs',
    featured: true,
    preparationOptions: ['Classic Cocoa Dusting', 'Extra Espresso Soak'],
  },
  {
    id: 'chocolate-moist-cake',
    name: 'Chocolate Moist Cake',
    price: 180,
    category: 'cakes',
    description:
      'Deeply fudgy single-origin dark cacao sponge coated in glossy warm-set bittersweet chocolate ganache.',
    servingNote: 'Rich cacao finish, available warmed',
    allergens: 'Dairy · Wheat · Eggs',
    preparationOptions: ['Room Temperature', 'Gently Warmed (Recommended)'],
  },

  // PASTRIES
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    price: 120,
    category: 'pastries',
    description:
      '27-layer hand-laminated pastry folded with cultured butter for a shatteringly crisp golden crust.',
    servingNote: 'Flaky honeycomb crumb inside',
    allergens: 'Dairy · Wheat',
    featured: true,
    preparationOptions: ['Oven Warmed', 'Served Crisp at Room Temp', 'With Whipped Butter & Jam'],
  },
  {
    id: 'cinnamon-roll',
    name: 'Cinnamon Roll',
    price: 140,
    category: 'pastries',
    description:
      'Pillowy brioche spiral ribboned with dark jaggery sugar, Ceylon cinnamon, and warm vanilla bean icing.',
    servingNote: 'Pulled soft from the deck oven',
    allergens: 'Dairy · Wheat · Eggs',
    preparationOptions: ['Warm with Vanilla Glaze', 'Light Glaze Only'],
  },
  {
    id: 'danish-pastry',
    name: 'Danish Pastry',
    price: 130,
    category: 'pastries',
    description:
      'Crisp laminated pastry diamond cradling silky vanilla pastry cream and jewel-toned orchard fruit glaze.',
    servingNote: 'Crisp edges with custard center',
    allergens: 'Dairy · Wheat · Eggs',
    preparationOptions: ['Oven Warmed', 'Room Temperature'],
  },
  {
    id: 'almond-croissant',
    name: 'Almond Croissant',
    price: 145,
    category: 'pastries',
    description:
      'Twice-baked butter croissant filled with toasted almond frangipane, flaked almonds, and snow sugar.',
    servingNote: 'Nutty, crisp, and tender at the center',
    allergens: 'Dairy · Wheat · Tree Nuts · Eggs',
    preparationOptions: ['Oven Warmed', 'Room Temperature'],
  },
  {
    id: 'banana-muffin',
    name: 'Banana Muffin',
    price: 110,
    category: 'pastries',
    description:
      'Caramelized ripe banana crumb muffin baked with brown butter and a crisp cinnamon streusel cap.',
    servingNote: 'Hearty morning bakehouse staple',
    allergens: 'Dairy · Wheat · Eggs',
    preparationOptions: ['Warm with Cultured Butter', 'Classic Room Temp'],
  },
  {
    id: 'strawberry-bagel',
    name: 'Strawberry Bagel',
    price: 105,
    category: 'pastries',
    description:
      'Kettle-boiled, hearth-baked chewy bagel studded with sweet dried strawberries and brushed with berry glaze.',
    servingNote: 'Chewy crust, lightly sweet crumb',
    allergens: 'Wheat · Dairy',
    preparationOptions: ['Toasted with Cream Cheese', 'Whole Uncut Bagel'],
  },

  // CHILLED DESSERTS
  {
    id: 'chocolate-mousse',
    name: 'Chocolate Mousse',
    price: 155,
    category: 'chilled',
    description:
      'Silky, aerated 70% dark chocolate mousse finished with softly whipped sweet cream and dark cocoa curls.',
    servingNote: 'Served in a chilled stoneware ramekin',
    allergens: 'Dairy · Eggs',
    preparationOptions: ['Classic Chilled Cup', 'Extra Whipped Cream'],
  },
  {
    id: 'leche-flan-cherry',
    name: 'Leche Flan w/ Cherry',
    price: 135,
    category: 'chilled',
    description:
      'Slow-steamed golden egg-yolk custard bathed in deep amber caramel, topped with chantilly and a glazed cherry.',
    servingNote: 'Presented in a vintage footed dish',
    allergens: 'Dairy · Eggs',
    featured: true,
    preparationOptions: ['Classic with Cherry & Cream', 'Extra Amber Caramel'],
  },
  {
    id: 'fruit-salad',
    name: 'Fruit Salad',
    price: 115,
    category: 'chilled',
    description:
      'Diced orchard and tropical fruits folded gently with chilled condensed cream, tender coconut strips, and citrus zest.',
    servingNote: 'Refreshing chilled bowl',
    allergens: 'Dairy',
    preparationOptions: ['Classic Chilled Bowl', 'Light Cream Dressing'],
  },
  {
    id: 'panna-cotta',
    name: 'Panna Cotta',
    price: 160,
    category: 'chilled',
    description:
      'Gently simmered sweet cream infused with whole vanilla bean pod, set delicately beneath tart red berry coulis.',
    servingNote: 'Light, trembling custard texture',
    allergens: 'Dairy',
    preparationOptions: ['Strawberry Coulis', 'Caramel Drizzle'],
  },
  {
    id: 'banana-split',
    name: 'Banana Split',
    price: 190,
    category: 'chilled',
    description:
      'Caramelized split banana paired with vanilla bean, dark cocoa, and strawberry scoops, toasted nuts, and fudge.',
    servingNote: 'Prepared to order in a chilled boat',
    allergens: 'Dairy · Tree Nuts',
    preparationOptions: ['Classic Three-Scoop', 'No Nuts'],
  },

  // JUICES & BEVERAGES
  {
    id: 'watermelon-mint-cooler',
    name: 'Fresh Watermelon Mint Juice',
    price: 95,
    category: 'beverages',
    description:
      'Cold-pressed sweet crimson watermelon juice muddled with garden mint leaves, black salt pinch, and fresh lime.',
    servingNote: 'Pressed to order · Tall chilled glass',
    allergens: 'None (Vegan · Gluten-Free)',
    featured: true,
    preparationOptions: ['No Added Sugar', 'With Light Honey', 'Less Ice'],
  },
  {
    id: 'alphonso-mango-lassi',
    name: 'Alphonso Mango Lassi',
    price: 130,
    category: 'beverages',
    description:
      'Thick hand-churned farm curd blended smooth with ripe Alphonso mango pulp, green cardamom, and slivered pistachios.',
    servingNote: 'Rich, creamy house cooler',
    allergens: 'Dairy · Tree Nuts (Pistachios)',
    featured: true,
    preparationOptions: ['Classic Cardamom & Pistachio', 'No Nuts'],
  },
  {
    id: 'valencia-orange-juice',
    name: 'Cold-Pressed Valencia Orange',
    price: 140,
    category: 'beverages',
    description:
      'Whole sun-ripened oranges pressed gently to order with delicate pulp and zero added sugar or dilution.',
    servingNote: '100% pure citrus press',
    allergens: 'None (Vegan · Gluten-Free)',
    preparationOptions: ['Chilled Without Ice', 'Over Crystal Ice'],
  },
  {
    id: 'tender-coconut-lime',
    name: 'Tender Coconut & Lime Sparkler',
    price: 110,
    category: 'beverages',
    description:
      'Chilled green coconut water brightened with pressed lime juice, soaked sabja basil seeds, and crisp fizz.',
    servingNote: 'Light, restorative refresher',
    allergens: 'None (Vegan · Gluten-Free)',
    preparationOptions: ['Lightly Sparkling', 'Still Coconut Water'],
  },
  {
    id: 'spiced-masala-chai',
    name: 'House Spiced Masala Chai',
    price: 65,
    category: 'beverages',
    description:
      'Single-estate Assam tea leaves simmered slowly with crushed green cardamom, fresh ginger root, cloves, and full-cream milk.',
    servingNote: 'Served steaming in an earthen kulhad',
    allergens: 'Dairy',
    featured: true,
    preparationOptions: ['Regular Sugar', 'Less Sugar', 'Jaggery Sweetened'],
  },
  {
    id: 'rose-badam-milk',
    name: 'Chilled Rose Badam Milk',
    price: 120,
    category: 'beverages',
    description:
      'Slow-simmered saffron and blanched almond milk infused with organic Damask rose water and served chilled.',
    servingNote: 'Fragrant nut & saffron infusion',
    allergens: 'Dairy · Tree Nuts (Almonds)',
    preparationOptions: ['Served Chilled', 'Served Warm'],
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
