
const mongoose = require('mongoose');
require('dotenv').config();
const MenuItem = require('./models/MenuItem');

const menuData = [
  { name: 'Broccoli Pie',       description: 'A green pie with an earthy crust',          price: 12.99, category: 'Main Course' },
  { name: 'Eggplant Smoothie',  description: 'A purple shake with an earthy quake',       price: 5.99,  category: 'Beverage'    },
  { name: 'Watermelon Sushi',   description: 'A red roll with atmospheric sweetness',      price: 8.99,  category: 'Main Course' },
  { name: 'Garden Fresh Salad', description: 'Crisp veggies tossed with lemon dressing',  price: 7.49,  category: 'Salad'       },
  { name: 'Mango Lassi',        description: 'Chilled mango yogurt drink',                price: 4.99,  category: 'Beverage'    },
  { name: 'Paneer Tikka',       description: 'Grilled cottage cheese with spiced masala', price: 9.99,  category: 'Appetizer'   },
  { name: 'Berry Parfait',      description: 'Layered yogurt with fresh berries',         price: 6.49,  category: 'Dessert'     },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await MenuItem.deleteMany();
  await MenuItem.insertMany(menuData);
  console.log('  Database seeded with', menuData.length, 'menu items');
  mongoose.disconnect();
}

seed().catch(console.error);
