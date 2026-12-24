"use client";

import { useState, useEffect, Suspense  } from "react";
import FoodCard from "@/components/food/FoodCard";
import { useSearchParams } from "next/navigation";



const foods = [
  {
    id: "1",
    name: "Classic Cheeseburger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    price: 32,
    rating: 4.8,
    restaurantName: "Burger House Doha",
    category: "Burgers",
  },
  {
    id: "2",
    name: "Margherita Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
    price: 45,
    rating: 4.7,
    restaurantName: "Pizza Palace",
    category: "Pizza",
  },
  {
    id: "3",
    name: "Salmon Sushi Set",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
    price: 65,
    rating: 4.9,
    restaurantName: "Sushi Master",
    category: "Sushi",
  },
  {
    id: "4",
    name: "Butter Chicken",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
    price: 48,
    rating: 4.6,
    restaurantName: "Spice Garden",
    category: "Indian",
  },
  {
    id: "5",
    name: "Chocolate Cake",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800",
    price: 28,
    rating: 4.8,
    restaurantName: "Sweet Heaven",
    category: "Desserts",
  },
  {
    id: "6",
    name: "Fresh Mango Juice",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800",
    price: 18,
    rating: 4.5,
    restaurantName: "Fresh Juice Bar",
    category: "Drinks",
  },
];

function FoodsContent() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Burgers", "Pizza", "Sushi", "Indian", "Desserts", "Drinks"];
  const searchParams = useSearchParams();
  useEffect(() => {
    const category = searchParams.get("category");
    if (category) {
      const match = categories.find((cat) => cat.toLowerCase() === category.toLowerCase());
      if (match) setActiveCategory(match);
    }
  }, [searchParams]);

  // THIS NA THE MAGIC - filter foods by category
  const filteredFoods =
    activeCategory === "All"
      ? foods
      : foods.filter((f) => f.category === activeCategory);

  return (
    <main className="bg-pink-400 max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold">All Foods</h1>
      <p className="text-gray-500 mt-2">
        {filteredFoods.length} foods • From best restaurants in Doha
      </p>

      {/* Buttons*/}
      <div className="flex gap-2 mt-6 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm ${
              activeCategory === cat
                ? "bg-gray-900 text-white"
                : "bg-white border hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Foods grid*/}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {filteredFoods.map((f) => (
          <FoodCard key={f.id} food={f} />
        ))}
      </div>

      {filteredFoods.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No {activeCategory} foods yet. Try another category.
        </p>
      )}
    </main>
  );
}
export default function FoodsPage() {
  return (
    <Suspense fallback={<p className="text-center text-gray-500 mt-10">Loading foods...</p>}>
      <FoodsContent />
    </Suspense>
  );
}
