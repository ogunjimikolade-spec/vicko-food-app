// app/page.tsx
import Link from "next/link";
import Image from "next/image";
import { Search, MapPin, Clock, Star, Flame, ArrowRight, Bike } from "lucide-react";

 import CategoryList from "@/components/home/CategoryList";
 import RestaurantCard from "@/components/restaurant/RestaurantCard";
 import FoodCard from "@/components/food/FoodCard";
 import Footer from "@/components/layout/Footer";


const categories = [
  { id: "1", name: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", count: 24 },
  { id: "2", name: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400", count: 18 },
  { id: "3", name: "Sushi", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400", count: 12 },
  { id: "4", name: "Indian", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400", count: 15 },
  { id: "5", name: "Desserts", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400", count: 20 },
  { id: "6", name: "Drinks", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400", count: 10 },
];

const restaurants = [
  { id: "1", name: "Burger House Doha", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800", rating: 4.8, deliveryTime: "20-30 min", cuisine: "Burgers • American" },
  { id: "2", name: "Pizza Palace", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800", rating: 4.7, deliveryTime: "25-35 min", cuisine: "Pizza • Italian" },
  { id: "3", name: "Sushi Master", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800", rating: 4.9, deliveryTime: "30-40 min", cuisine: "Sushi • Japanese" },
];

const foods = [
  { id: "1", name: "Classic Cheeseburger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800", price: 32, rating: 4.8, restaurantName: "Burger House Doha" },
  { id: "2", name: "Margherita Pizza", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800", price: 45, rating: 4.7, restaurantName: "Pizza Palace" },
  { id: "3", name: "Salmon Sushi Set", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800", price: 65, rating: 4.9, restaurantName: "Sushi Master" },
];

export default function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative bg-pink-600 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-white">
            <span className="inline-flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full text-sm font-medium">
              <Flame size={16} /> #1 Food Delivery in Doha
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mt-5">
              Hungry? <br />worry not<br />
              <span className="text-yellow-300">food is coming.</span>
            </h1>
            <p className="text-white/80 text-lg mt-4 max-w-md">Order from your favourite restaurants, pay online or on delivery, track your rider live.</p>
            <form action="/search" className="mt-8 flex bg-white rounded-full p-1.5 shadow-xl max-w-lg">
              <div className="flex-1 flex items-center gap-2 px-4">
                <Search className="text-gray-400" size={20} />
                <input name="q" placeholder="Search pizza, jollof, sushi..." className="w-full outline-none text-gray-900" />
              </div>
              <button className="bg-gray-900 text-white px-6 py-3 rounded-full font-medium">Search</button>
            </form>
            <div className="flex flex-wrap gap-4 mt-6 text-sm text-white/90">
              <span className="flex items-center gap-1.5"><Bike size={16} /> Free delivery over QAR25</span>
              <span className="flex items-center gap-1.5"><Clock size={16} /> 30 min avg</span>
              <span className="flex items-center gap-1.5"><Star size={16} /> 4.8 rating</span>
            </div>
          </div>
          <div className="relative hidden lg:block h-130 w-full">
            <Image src="/images/hero.jpg"  alt="Delicious food"
             fill 
             className="rounded-4xl object-cover shadow-2xl py-2 px-1" />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-pink-400 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Browse by Category</h2>
            <p className="text-gray-500">what do you want to eat today?</p>
          </div>
          <Link href="/foods" className="hidden sm:flex items-center gap-1 text-orange-400 font-medium">View all <ArrowRight size={16} /></Link>
        </div>
        <CategoryList categories={categories} />
      </section>

      {/* FEATURED RESTAURANTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Featured Restaurants</h2>
            <p className="text-gray-500 flex items-center gap-1"><MapPin size={14} /> Near you in Doha</p>
          </div>
          <Link href="/restaurants" className="hidden sm:flex items-center gap-1 text-orange-600 font-medium">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((r) => <RestaurantCard key={r.id} restaurant={r} />)}
        </div>
      </section>

      {/* POPULAR FOODS */}
      <section className="bg-pink-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-2 mb-6"><Flame className="text-orange-600" /> Popular This Week</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {foods.map((f) => <FoodCard key={f.id} food={f} />)}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
