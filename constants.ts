import { Category, MenuItem } from './types';

const COMMON_SIZES = [
  { name: 'Regular', price: 0 },
  { name: 'Large', price: 4.00 }
];

const CURRY_ADDONS = [
  { name: 'Extra Naan', price: 2.50 },
  { name: 'Jeera Rice Side', price: 3.00 },
  { name: 'Raita', price: 1.50 },
  { name: 'Papadum', price: 1.00 }
];

const DRINK_SIZES = [
  { name: 'Regular (300ml)', price: 0 },
  { name: 'Large (500ml)', price: 2.00 }
];

export const BLOG_POSTS = [
    {
        id: 1,
        title: "The Secret Behind Our Signature Butter Chicken",
        excerpt: "Discover the history and the special blend of spices that makes our Butter Chicken a favorite among thousands.",
        date: "Oct 12, 2023",
        author: "Chef Arjun",
        category: "Recipes",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "5 Spices You Need in Your Indian Pantry",
        excerpt: "Want to cook authentic Indian food at home? Here are the essential spices you absolutely cannot do without.",
        date: "Sep 28, 2023",
        author: "Priya Sharma",
        category: "Tips & Tricks",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "The Art of Pairing Wine with Spicy Curries",
        excerpt: "Spicy food is notoriously hard to pair with wine. Here is our guide to finding the perfect balance.",
        date: "Sep 15, 2023",
        author: "Sommelier Mark",
        category: "Guides",
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Diwali Special: Sweet Treats Explained",
        excerpt: "Explore the variety of traditional sweets prepared during the festival of lights and their significance.",
        date: "Nov 01, 2023",
        author: "Chef Arjun",
        category: "Culture",
        image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcf8?q=80&w=2080&auto=format&fit=crop"
    },
    {
        id: 5,
        title: "Why We Use Clay Ovens (Tandoor)",
        excerpt: "The science and tradition behind the smoky flavor of our naans and kebabs.",
        date: "Aug 20, 2023",
        author: "Team Swaad",
        category: "Behind the Scenes",
        image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=2069&auto=format&fit=crop"
    }
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 's1',
    name: 'Pani Puri Explosions',
    description: 'Crispy hollow dough balls filled with spicy mint water and tamarind chutney.',
    price: 8.99,
    category: Category.STARTER,
    image: 'https://picsum.photos/id/1080/400/300',
    rating: 4.8,
    spicyLevel: 2,
    sizes: [
      { name: '6 Pieces', price: 0 },
      { name: '10 Pieces', price: 3.50 }
    ],
    addons: [
      { name: 'Extra Pani (Spicy Water)', price: 1.00 },
      { name: 'Sweet Chutney Side', price: 0.50 },
      { name: 'Sev Topping', price: 0.50 }
    ]
  },
  {
    id: 's2',
    name: 'Tandoori Paneer Tikka',
    description: 'Cottage cheese marinated in yogurt and spices, grilled in a clay oven.',
    price: 12.50,
    category: Category.STARTER,
    image: 'https://picsum.photos/id/1060/400/300',
    rating: 4.6,
    spicyLevel: 1,
    customizableSpiceLevel: true,
    sizes: [
        { name: 'Regular Plate', price: 0 },
        { name: 'Jumbo Sharing Platter', price: 8.00 }
    ],
    addons: [
        { name: 'Mint Chutney', price: 0.50 },
        { name: 'Grilled Onions', price: 1.00 }
    ]
  },
  {
    id: 's3',
    name: 'Chicken 65',
    description: 'Spicy, deep-fried chicken dish originating from Chennai.',
    price: 14.00,
    category: Category.STARTER,
    image: 'https://picsum.photos/id/102/400/300',
    rating: 4.7,
    spicyLevel: 3,
    customizableSpiceLevel: true,
    sizes: COMMON_SIZES,
    addons: [
        { name: 'Extra Lemon Wedges', price: 0 },
        { name: 'Fried Chilies', price: 0.50 }
    ]
  },

  // Mains
  {
    id: 'm1',
    name: 'Butter Chicken Bliss',
    description: 'Tender chicken cooked in a rich, creamy tomato gravy.',
    price: 18.99,
    category: Category.MAIN,
    image: 'https://picsum.photos/id/493/400/300',
    rating: 4.9,
    spicyLevel: 1,
    sizes: COMMON_SIZES,
    addons: CURRY_ADDONS,
    customizableSpiceLevel: true
  },
  {
    id: 'm2',
    name: 'Lamb Rogan Josh',
    description: 'Aromatic lamb curry with intense spices.',
    price: 22.00,
    category: Category.MAIN,
    image: 'https://picsum.photos/id/431/400/300',
    rating: 4.7,
    spicyLevel: 2,
    sizes: COMMON_SIZES,
    addons: CURRY_ADDONS,
    customizableSpiceLevel: true
  },
  {
    id: 'm3',
    name: 'Dal Makhani',
    description: 'Black lentils cooked overnight with butter and cream.',
    price: 15.50,
    category: Category.MAIN,
    image: 'https://picsum.photos/id/292/400/300',
    rating: 4.8,
    spicyLevel: 0,
    sizes: COMMON_SIZES,
    addons: CURRY_ADDONS,
    customizableSpiceLevel: false
  },
  {
    id: 'm4',
    name: 'Hyderabadi Biryani',
    description: 'Basmati rice cooked with marinated chicken and saffron.',
    price: 20.00,
    category: Category.MAIN,
    image: 'https://picsum.photos/id/488/400/300',
    rating: 4.9,
    spicyLevel: 2,
    sizes: [
      { name: 'Regular (Serves 1-2)', price: 0 },
      { name: 'Family Pack (Serves 3-4)', price: 12.00 }
    ],
    addons: [
      { name: 'Extra Salan', price: 1.50 },
      { name: 'Double Masala', price: 2.00 },
      { name: 'Boiled Egg', price: 1.00 },
      { name: 'Fried Onions', price: 1.00 }
    ],
    customizableSpiceLevel: true
  },

  // Desserts
  {
    id: 'd1',
    name: 'Gulab Jamun',
    description: 'Deep-fried milk solids soaked in rose-flavored sugar syrup.',
    price: 7.00,
    category: Category.DESSERT,
    image: 'https://picsum.photos/id/425/400/300',
    rating: 4.9,
    spicyLevel: 0,
    sizes: [
      { name: '2 Pieces', price: 0 },
      { name: '4 Pieces', price: 5.00 }
    ],
    addons: [
      { name: 'Vanilla Ice Cream Scoop', price: 2.50 },
      { name: 'Pistachio Garnish', price: 0.50 }
    ]
  },
  {
    id: 'd2',
    name: 'Rasmalai',
    description: 'Soft paneer balls immersed in chilled, thickened milk.',
    price: 8.50,
    category: Category.DESSERT,
    image: 'https://picsum.photos/id/429/400/300',
    rating: 4.7,
    spicyLevel: 0,
    sizes: [
      { name: '2 Pieces', price: 0 },
      { name: '4 Pieces', price: 6.00 }
    ],
    addons: [
        { name: 'Saffron Milk Shot', price: 1.50 }
    ]
  },

  // Drinks
  {
    id: 'b1',
    name: 'Mango Lassi',
    description: 'Creamy yogurt drink blended with sweet ripe mangoes.',
    price: 5.50,
    category: Category.DRINKS,
    image: 'https://picsum.photos/id/430/400/300',
    rating: 4.9,
    spicyLevel: 0,
    sizes: DRINK_SIZES,
    addons: [
        { name: 'Extra Mango Chunks', price: 1.00 },
        { name: 'Dry Fruit Topping', price: 1.50 }
    ]
  },
  {
    id: 'b2',
    name: 'Masala Chai',
    description: 'Traditional Indian spiced tea.',
    price: 4.00,
    category: Category.DRINKS,
    image: 'https://picsum.photos/id/365/400/300',
    rating: 4.8,
    spicyLevel: 1,
    sizes: [
        { name: 'Regular Cup', price: 0 },
        { name: 'Large Mug', price: 1.50 }
    ],
    addons: [
        { name: 'Extra Ginger', price: 0.50 },
        { name: 'Bun Maska Side', price: 2.50 }
    ]
  }
];