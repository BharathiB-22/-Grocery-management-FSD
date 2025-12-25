import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend from /public
app.use(express.static(path.join(__dirname, "public")));

// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.error(err));

// Grocery schema
const GrocerySchema = new mongoose.Schema({
    name: String,
    quantity: Number,
    price: Number
});
const Grocery = mongoose.model("Grocery", GrocerySchema);

// API routes
app.get("/api/groceries", async (req, res) => {
    res.json(await Grocery.find());
});

app.post("/api/groceries", async (req, res) => {
    const grocery = new Grocery(req.body);
    await grocery.save();
    res.json(grocery);
});

app.put("/api/groceries/:id", async (req, res) => {
    const updated = await Grocery.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

app.delete("/api/groceries/:id", async (req, res) => {
    await Grocery.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

// Fallback to index.html for frontend routes
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(process.env.PORT, () => {
    console.log(`🚀 Server running at http://localhost:${process.env.PORT}`);
});
