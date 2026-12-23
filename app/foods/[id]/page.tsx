import Link from "next/link";
import { notFound } from "next/navigation";
import FoodCard from "@/components/food/FoodCard";

const foods = [
  { id: "1", name: "Classic Cheeseburger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800", price: 32, rating: 4.8, restaurantName: "Burger House Doha", category: "Burgers", description: "Juicy beef burger with cheese, fresh lettuce and house sauce." },
  { id: "2", name: "Margherita Pizza", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800", price: 45, rating: 4.7, restaurantName: "Pizza Palace", category: "Pizza", description: "Wood-fired pizza with tomato, mozzarella and basil." },
  { id: "3", name: "Salmon Sushi Set", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800", price: 65, rating: 4.9, restaurantName: "Sushi Master", category: "Sushi", description: "Fresh salmon sushi set, made to order." },
  { id: "4", name: "Butter Chicken", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800", price: 48, rating: 4.6, restaurantName: "Spice Garden", category: "Indian", description: "Creamy butter chicken with warm spices." },
  { id: "5", name: "Chocolate Cake", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800", price: 28, rating: 4.8, restaurantName: "Sweet Heaven", category: "Desserts", description: "Rich chocolate cake slice." },
  { id: "6", name: "Fresh Mango Juice", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800", price: 18, rating: 4.5, restaurantName: "Fresh Juice Bar", category: "Drinks", description: "Freshly blended mango juice." },
];

export default async function FoodDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const food = foods.find((f) => f.id === id);
  if (!food) notFound();
  const related = foods.filter((f) => f.id !== food.id).slice(0, 3);
  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <Link href="/foods" className="text-sm text-gray-500">← Back to foods</Link>
      <div className="grid md:grid-cols-2 gap-8 mt-6">
        <img src={food.image} alt={food.name} className="w-full h-80 object-cover rounded-3xl" />
        <div>
          <p className="text-sm text-gray-500">{food.category} • {food.restaurantName}</p>
          <h1 className="text-4xl font-extrabold mt-2">{food.name}</h1>
          <p className="mt-3">⭐ {food.rating}</p>
          <p className="text-gray-600 mt-4">{food.description}</p>
          <p className="text-3xl font-bold mt-6">QAR {food.price}</p>
          <div className="mt-6 max-w-sm"><FoodCard food={food} /></div>
        </div>
      </div>
      <h2 className="text-2xl font-bold mt-12">You may also like</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {related.map((f) => <FoodCard key={f.id} food={f} />)}
      </div>
    </main>
  );
}

