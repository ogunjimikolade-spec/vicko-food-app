import Link from "next/link";
import { notFound } from "next/navigation";
import FoodCard from "@/components/food/FoodCard";

const restaurants = [
  { id: "1", name: "Burger House Doha", category: "Burgers • American", rating: 4.8, time: "20-30 min", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800" },
  { id: "2", name: "Pizza Palace", category: "Pizza • Italian", rating: 4.7, time: "25-35 min", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800" },
  { id: "3", name: "Sushi Master", category: "Sushi • Japanese", rating: 4.9, time: "30-40 min", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800" },
  { id: "4", name: "Spice Garden", category: "Indian", rating: 4.6, time: "25-35 min", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800" },
  { id: "5", name: "Sweet Heaven", category: "Desserts", rating: 4.8, time: "15-25 min", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800" },
  { id: "6", name: "Fresh Juice Bar", category: "Drinks", rating: 4.5, time: "10-20 min", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800" },
];

const foods = [
  { id: "1", name: "Classic Cheeseburger", image: restaurants[0].image, price: 32, rating: 4.8, restaurantName: "Burger House Doha", category: "Burgers" },
  { id: "2", name: "Margherita Pizza", image: restaurants[1].image, price: 45, rating: 4.7, restaurantName: "Pizza Palace", category: "Pizza" },
  { id: "3", name: "Salmon Sushi Set", image: restaurants[2].image, price: 65, rating: 4.9, restaurantName: "Sushi Master", category: "Sushi" },
  { id: "4", name: "Butter Chicken", image: restaurants[3].image, price: 48, rating: 4.6, restaurantName: "Spice Garden", category: "Indian" },
  { id: "5", name: "Chocolate Cake", image: restaurants[4].image, price: 28, rating: 4.8, restaurantName: "Sweet Heaven", category: "Desserts" },
  { id: "6", name: "Fresh Mango Juice", image: restaurants[5].image, price: 18, rating: 4.5, restaurantName: "Fresh Juice Bar", category: "Drinks" },
];

export default async function RestaurantDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const restaurant = restaurants.find((r) => r.id === id);
  if (!restaurant) notFound();
  const menu = foods.filter((f) => f.restaurantName === restaurant.name);
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <Link href="/restaurants" className="text-sm text-gray-500">← Back to restaurants</Link>
      <img src={restaurant.image} alt={restaurant.name} className="w-full h-72 object-cover rounded-3xl mt-6" />
      <h1 className="text-4xl font-extrabold mt-6">{restaurant.name}</h1>
      <p className="text-gray-600 mt-2">{restaurant.category} • ⭐ {restaurant.rating} • {restaurant.time} • Doha, Qatar</p>
      <h2 className="text-2xl font-bold mt-10">Menu</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {menu.map((f) => <FoodCard key={f.id} food={f} />)}
      </div>
    </main>
  );
}

