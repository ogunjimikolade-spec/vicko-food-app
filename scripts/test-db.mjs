import mongoose from "mongoose";
import fs from "fs";
const env = fs.readFileSync(".env.local", "utf-8");
const uri = env.split("\n").find(l  => l.startsWith("MONGODB_URI="))?.split("=").slice(1).join("=").trim();

console.log("test....")
try {
    await mongoose.connect(uri);
    console.log("DB CONNECTED - TERMINAL PROOF")
    await mongoose.disconnect();
} catch (error) {
    console.error("DB CONNECTION ERROR:", error);
}