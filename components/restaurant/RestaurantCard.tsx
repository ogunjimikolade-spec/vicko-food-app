import Link from "next/link";
import Image from "next/image";
import { Star, Clock } from "lucide-react";

type Props = {
  restaurant: {
    id: string;
    name: string;
    image: string;
    rating: number;
    deliveryTime: string;
    cuisine: string;
  };
};

export default function RestaurantCard({ restaurant }: Props) {
  return (
    <Link href={`/restaurants/${restaurant.id}`} className="bg-pink-400 rounded-2xl border overflow-hidden hover:shadow-md transition block">
      <div className="relative w-full aspect-16/10">
        <Image src={restaurant.image} alt={restaurant.name} fill className="object-cover" />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="font-bold">{restaurant.name}</h3>
          <span className="flex items-center gap-1 text-sm font-bold bg-green-50 text-green-700 px-2 py-1 rounded-full">
            <Star size={14} fill="currentColor" /> {restaurant.rating}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">{restaurant.cuisine}</p>
        <p className="flex items-center gap-1 text-sm text-gray-500 mt-2">
          <Clock size={14} /> {restaurant.deliveryTime}
        </p>
      </div>
    </Link>
  );
}
