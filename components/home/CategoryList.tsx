// components/home/CategoryList.tsx
import Link from "next/link";
import Image from "next/image";

type Category = { id: string; name: string; image: string; count: number };

export default function CategoryList({ categories }: { categories: Category[] }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
      {categories.map((cat) => (
        <Link key={cat.id} href={`/foods?category=${cat.name.toLowerCase()}`} className="bg-pink-400 rounded-2xl border p-3 sm:p-4 text-center hover:shadow-md transition">
          <div className="relative w-full aspect-square overflow-hidden rounded-xl">
            <Image src={cat.image} alt={cat.name} fill className="object-cover" />
          </div>
          <p className="font-bold text-sm mt-2.5">{cat.name}</p>
          <p className="text-xs text-gray-500">{cat.count} places</p>
        </Link>
      ))}
    </div>
  );
}
