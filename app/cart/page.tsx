"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, updateQty, removeFromCart, clearCart } = useCart();
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = items.length > 0 ? 10 : 0;
  const total = subtotal + delivery;
  const router = useRouter();
  const handleCheckout = async() => {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items, total }),
    });
    if (response.ok) {
      clearCart();
      alert("Checkout successful!");
      router.push("/orders-success");
    } else {
      alert("Checkout failed. Please try again.");
    }
  };
  if (items.length === 0) return (
    <main className="max-w-7xl mx-auto px-4 py-20 text-center">
      <ShoppingCart size={48} className="mx-auto text-gray-300" />
      <h1 className="text-2xl font-bold mt-4">Your cart is empty</h1>
      <p className="text-gray-500 mt-2">Add some delicious food first!</p>
      <Link href="/foods" className="inline-block bg-orange-600 text-white px-6 py-3 rounded-full text-sm mt-6">Browse Foods</Link>
    </main>
  );

  return (
    <main className="bg-pink-400 max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-extrabold">Your Cart</h1>
          <button onClick={clearCart} className="text-sm text-red-500">Clear all</button>
        </div>
        <div className="space-y-4 mt-6">
          {items.map((item) => (
            <div key={item.id} className="bg-white border rounded-2xl p-4 flex gap-4 items-center">
              <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold truncate">{item.name}</h3>
                <p className="font-bold mt-1">QAR {item.price * item.qty}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-8 h-8 border rounded-full flex items-center justify-center"><Minus size={14} /></button>
                <span className="font-bold w-4 text-center">{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-8 h-8 border rounded-full flex items-center justify-center"><Plus size={14} /></button>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full"><Trash2 size={18} /></button>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-pink-400 border rounded-2xl p-6 h-fit sticky top-24">
        <h2 className="font-bold text-lg">Order Summary</h2>
        <div className="space-y-2 text-sm mt-4">
          <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>QAR {subtotal}.00</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Delivery</span><span>QAR {delivery}.00</span></div>
          <div className="border-t pt-3 flex justify-between font-bold"><span>Total</span><span>QAR {total}.00</span></div>
        </div>
        <button onClick={handleCheckout} className="w-full bg-orange-600 text-white py-3 rounded-full font-medium text-sm mt-5">Checkout • QAR {total}.00</button>
        <Link href="/foods" className="block text-center text-sm text-gray-500 mt-3">Continue Shopping</Link>
      </div>
    </main>
  );
}
