import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// ✅ GET all events
router.get("/", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ POST create new event
router.post("/", async (req, res) => {
  try {
    const { title, description, date, location, category, price, organizer } = req.body;

    // ✅ Make all optional so frontend can send only title/date/description
    const newEvent = new Event({
      title,
      description,
      date,
      location: location || "",
      category: category || "",
      price: price || 0,
      organizer: organizer || null,
    });

    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (err) {
    console.error("Error creating event:", err.message);
    res.status(400).json({ error: err.message });
  }
});

// ✅ PUT update event by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updatedEvent) return res.status(404).json({ error: "Event not found" });
    res.json(updatedEvent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ DELETE event by ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Event.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Event not found" });
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
