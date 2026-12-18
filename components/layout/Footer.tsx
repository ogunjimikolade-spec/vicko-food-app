import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <p className="font-bold text-xl">Food<span className="text-orange-500">Hub</span></p>
          <p className="text-sm text-gray-400 mt-3 leading-relaxed">Order your favourite food from the best restaurants in Doha. Fast delivery, fresh food.</p>
        </div>
        <div>
          <p className="font-bold mb-3">Explore</p>
          <div className="space-y-2 text-sm text-gray-400">
            <Link href="/restaurants" className="block hover:text-white">Restaurants</Link>
            <Link href="/foods" className="block hover:text-white">Foods</Link>
            <Link href="/cart" className="block hover:text-white">Cart</Link>
          </div>
        </div>
        <div>
          <p className="font-bold mb-3">Help</p>
          <div className="space-y-2 text-sm text-gray-400">
            <p>Contact Us</p>
            <p>FAQs</p>
            <p>Track Order</p>
          </div>
        </div>
        <div>
          <p className="font-bold mb-3">Doha, Qatar</p>
          <p className="text-sm text-gray-400">Open daily<br />10:00 AM — 11:00 PM</p>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        &copy; 2026 FoodHub. All rights reserved.
      </div>
    </footer>
  );
}
