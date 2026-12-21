import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: String,
  image: String,
  price: Number,
  category: String,
  description: String,
  rating: Number,
  restaurantName: {type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant'},    
}, { timestamps: true });