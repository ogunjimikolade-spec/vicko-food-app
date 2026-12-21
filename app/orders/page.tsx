"use client";
import { useEffect, useState } from "react";

type Order = {
  _id: string;
  items?: { name: string; price: number; qty: number }[];
  total?: number;
  status?: string;
  createdAt?: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => setOrders(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-6 text-center">Loading orders...</p>;
  if (!orders.length) return <p className="p-6 text-center">No orders yet.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o._id} className="border rounded-2xl p-4 shadow-sm">
            <div className="flex justify-between text-sm">
              <span className="font-medium">Order #{o._id.slice(-6)}</span>
              <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs">{o.status || "pending"}</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {o.createdAt ? new Date(o.createdAt).toLocaleString() : ""}
            </p>
            <div className="mt-3 space-y-1 text-sm">
              {o.items?.map((item, i) => (
                <div key={i} className="flex justify-between">
                  <span>{item.name} x {item.qty}</span>
                  <span>QAR {(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <p className="font-bold mt-3 text-right">Total: QAR {(o.total ?? o.items?.reduce((sum, i) => sum + i.price * i.qty, 0) ?? 0).toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
