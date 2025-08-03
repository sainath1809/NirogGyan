import express from "express";
import cors from "cors";
import { MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "";

app.use(cors());
app.use(express.json());

let db: any;

// Connect to MongoDB
MongoClient.connect(MONGODB_URI)
  .then((client) => {
    console.log("✅ Connected to MongoDB");
    db = client.db(); // Use default DB from URI
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to MongoDB:", err);
  });

// POST new appointment
app.post("/appointments", async (req, res) => {
  try {
    const appointment = req.body;
    const result = await db.collection("appointments").insertOne(appointment);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    console.error("❌ Error inserting appointment:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// GET all appointments
app.get("/appointments", async (req, res) => {
  try {
    const appointments = await db.collection("appointments").find().toArray();
    res.status(200).json({ success: true, data: appointments });
  } catch (error) {
    console.error("❌ Error fetching appointments:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// DELETE appointment by ID
app.delete("/appointments/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db
      .collection("appointments")
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: "Not found" });
    }

    res.json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting appointment:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// ✅ Root route - prevents "Cannot GET /"
app.get("/", (req, res) => {
  res.send("✅ Healthcare Appointment Backend is running.");
});
