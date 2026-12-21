import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    items: Array,
    total: Number,
    userEmail: String,
    status: { type: String, default: 'pending' },
}, { timestamps: true });