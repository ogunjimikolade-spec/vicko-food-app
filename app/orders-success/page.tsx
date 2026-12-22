"use client";
import Link from "next/link";

export default function OrdersSuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-100">
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <h1 className="text-3xl font-bold mb-4">Order Successful!</h1>
        <p className="text-gray-500 mb-8">
          Thank you for your order. Your food will be delivered soon.
        </p>
        <Link
          href="/foods"
          className="inline-block bg-orange-600 text-white px-6 py-3 rounded-full text-sm"
        >
          Browse Foods
        </Link>
        <br/>
        <br />
        <Link
          href="/"
          className="bg-amber-700 text-white px-6 py-3 rounded-full text-sm"
        >
          Back to Menu
        </Link>
      </div>
    </div>
  );
}
