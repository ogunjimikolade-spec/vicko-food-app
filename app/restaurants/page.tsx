// app/restaurants/page.tsx
import RestaurantCard from "@/components/restaurant/RestaurantCard";

const restaurants = [
  { id: "1", name: "Burger House Doha", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800", rating: 4.8, deliveryTime: "20-30 min", cuisine: "Burgers • American" },
  { id: "2", name: "Pizza Palace", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800", rating: 4.7, deliveryTime: "25-35 min", cuisine: "Pizza • Italian" },
  { id: "3", name: "Sushi Master", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800", rating: 4.9, deliveryTime: "30-40 min", cuisine: "Sushi • Japanese" },
  { id: "4", name: "Spice Garden", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800", rating: 4.6, deliveryTime: "25-35 min", cuisine: "Indian • Spicy" },
  { id: "5", name: "Sweet Heaven", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800", rating: 4.8, deliveryTime: "15-25 min", cuisine: "Desserts • Cakes" },
  { id: "6", name: "Fresh Juice Bar", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800", rating: 4.5, deliveryTime: "10-20 min", cuisine: "Drinks • Healthy" },
];

export default function RestaurantsPage() {
  return (
    <main className="bg-pink-400 max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold">Restaurants in Doha</h1>
      <p className="text-gray-500 mt-2">6 restaurants • Delivery in 30 mins</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {restaurants.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
      </div>
    </main>
  );
}
