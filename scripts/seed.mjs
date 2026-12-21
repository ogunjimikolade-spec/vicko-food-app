import mongoose from "mongoose";
import fs from "fs";

// Load .env.local manually
const env = fs.readFileSync(".env.local", "utf-8");
for (const line of env.split("\n")) {
  const [key, ...rest] = line.split("=");
  if (key && rest.length) process.env[key.trim()] = rest.join("=").trim();
}

const MONGODB_URI = process.env.MONGODB_URI;

const Restaurant = mongoose.model(
  "Restaurant",
  new mongoose.Schema(
    {
      name: String,
      image: String,
      rating: Number,
      deliveryTime: String,
      category: String,
      location: String,
    },
    { timestamps: true },
  ),
);

const Food = mongoose.model(
  "Food",
  new mongoose.Schema(
    {
      name: String,
      image: String,
      price: Number,
      category: String,
      description: String,
      restaurantName: String,
      rating: Number,
      restaurantId: mongoose.Schema.Types.ObjectId,
    },
    { timestamps: true },
  ),
);

// 👇 REPLACE THESE WITH YOUR REAL DATA IF YOURS DIFFERENT
// Copy from your app/page.tsx or foods page — same names/images/prices
const restaurants = [
  {
    name: "Burger House Doha",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    rating: 4.8,
    deliveryTime: "20-30 min",
    category: "Burger",
    location: "Doha",
  },
  {
    name: "Pizza Palace",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    rating: 4.7,
    deliveryTime: "25-35 min",
    category: "Pizza",
    location: "Doha",
  },
];

const foods = [
  {
    name: "Classic Cheeseburger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    price: 32,
    category: "Burger",
    description: "Juicy beef patty with cheese",
    restaurantName: "Burger House Doha",
    rating: 4.8,
  },
  {
    name: "Margherita Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    price: 45,
    category: "Pizza",
    description: "Fresh tomato, mozzarella, basil",
    restaurantName: "Pizza Palace",
    rating: 4.7,
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to Atlas");

  await Restaurant.deleteMany({});
  await Food.deleteMany({});
  console.log("Cleared old data");

  const createdRestaurants = await Restaurant.insertMany(restaurants);
  console.log(`Inserted ${createdRestaurants.length} restaurants`);

  // Link foods to restaurant
  const foodsWithId = foods.map((f) => {
    const r = createdRestaurants.find((r) => r.name === f.restaurantName);
    return { ...f, restaurantId: r?._id };
  });

  const createdFoods = await Food.insertMany(foodsWithId);
  console.log(`Inserted ${createdFoods.length} foods`);

  await mongoose.disconnect();
  console.log("Done! Check Atlas now.");
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
