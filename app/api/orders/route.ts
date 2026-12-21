import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "../../../lib/mongodb";

export async function GET() {
    try {
        await dbConnect();
        const db = mongoose.connection.db;
        if (!db) throw new Error("No DB connection");

        const orders = await db.collection("orders").find({})
            .sort({ createdAt: -1 })
            .toArray();

            return NextResponse.json(orders, { status: 200 });
    } catch (err) {
        console.error("ORDERS ERROR:", err);
        return NextResponse.json({ error: "Failed to load orders" }, { status: 500})
    }
}