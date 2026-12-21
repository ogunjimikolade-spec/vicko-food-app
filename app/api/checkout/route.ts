import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "../../../lib/mongodb";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    await dbConnect();
    const db = mongoose.connection.db;
    if (!db) throw new Error("No DB connection");

    const result = await db.collection("orders").insertOne({
      ...body,
      status: "pending",
      createdAt: new Date(),
    });

    console.log("ORDER SAVED:", result.insertedId);

    return NextResponse.json(
      { success: true, orderId: result.insertedId.toString() },
      { status: 200 }
    );
  } catch (err) {
    console.error("CHECKOUT ERROR:", err);
    return NextResponse.json(
      { error: "Checkout failed" },
      { status: 500 }
    );
  }
}
