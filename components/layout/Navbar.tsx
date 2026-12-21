"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";
import { ShoppingCart, Menu, MapPin, User, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 bg-pink-400 shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 -ml-2">{open ? <X size={24} /> : <Menu size={24} />}</button>
          <Link href="/" className="flex items-center gap-2">
            <span className="w-9 h-9 bg-orange-600 rounded-xl flex items-center justify-center text-xl">🍔</span>
            <span className="font-bold text-xl">Food<span className="text-orange-600">Hub</span></span>
          </Link>
        </div>
        <button className="hidden md:flex items-center gap-1.5 text-sm text-gray-600"><MapPin size={16} className="text-orange-600" /><span className="font-medium">Doha, Qatar</span></button>
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <Link href="/restaurants" className="hover:text-orange-600">Restaurants</Link>
          <Link href="/orders" className="hover:text-orange-600">Orders</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/cart" className="p-2 hover:bg-gray-100 rounded-full"><ShoppingCart size={22} /></Link>
           {session?.user ? (
            <div className="flex items-center gap-3">
              <img src={session.user.image || ""} className="w-8 h-8 rounded-full" />
              <span className="font-medium">{session.user.name || "User"}</span>
              <button onClick={() => signOut()} className="ml-auto bg-gray-900 text-white px-4 py-2.5 rounded-full text-sm font-medium">Logout</button>
            </div>
          ) : (
          
            <Link href="/login" className="block py-2.5 px-3 rounded-lg hover:bg-gray-50 font-medium">Login</Link>
          )}
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t bg-white px-4 py-4 space-y-1">
          <Link href="/restaurants" onClick={() => setOpen(false)} className="block py-2.5 px-3 rounded-lg hover:bg-gray-50 font-medium">Restaurants</Link>
          <Link href="/orders" onClick={() => setOpen(false)} className="block py-2.5 px-3 rounded-lg hover:bg-gray-50 font-medium">Orders</Link>
            
          {session?.user ? (
            <div className="flex items-center gap-3">
              <img src={session.user.image || ""} className="w-8 h-8 rounded-full" />
              <span className="font-medium">{session.user.name || "User"}</span>
              <button onClick={() => signOut()} className="ml-auto bg-gray-900 text-white px-4 py-2.5 rounded-full text-sm font-medium">Logout</button>
            </div>
          ) : (
          
            <Link href="/login" className="block py-2.5 px-3 rounded-lg hover:bg-gray-50 font-medium">Login</Link>
          )}
        </div>
      )}
    </header>
  );
}
