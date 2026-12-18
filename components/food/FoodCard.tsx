"use client";
import Image from "next/image";
import Link from "next/link";
import { Star, Plus } from "lucide-react";
import { useCart } from "@/app/context/CartContext";

export default function FoodCard({ food }: { food: any }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-pink-400 rounded-2xl overflow-hidden border hover:shadow-lg transition">
      <Link href={`/foods/${food.id}`}>
        <div className="relative h-48 w-full">
          <Image src={food.image} alt={food.name} fill className="object-cover" />
        </div>
      </Link>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold">{food.name}</h3>
            <p className="text-sm text-gray-500">{food.restaurantName}</p>
          </div>
          <span className="flex items-center gap-1 text-sm font-medium bg-yellow-50 px-2 py-1 rounded-full">
            <Star size={14} className="fill-yellow-400 text-yellow-400" /> {food.rating}
          </span>
        </div>
        <div className="flex justify-between items-center mt-4">
          <span className="font-bold text-lg">QAR {food.price}</span>
          <button
            onClick={() => addToCart({ id: food.id, name: food.name, image: food.image, price: food.price, restaurantName: food.restaurantName })}
            className="flex items-center gap-1 bg-orange-600 text-white px-4 py-2 rounded-full text-sm hover:bg-orange-700"
          >
            Add <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
