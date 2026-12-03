import dns from "node:dns";
import "dotenv/config";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import mongoose from "mongoose";
export const connectDB = async () => {
    const DB_URI  =process.env.DB_URI
    try {
        await mongoose.connect(DB_URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}



