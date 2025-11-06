import express from "express";
import Booking from "../models/Booking.js";

const router = express.Router();

// ✅ Create booking
router.post("/", async (req, res) => {
  try {
    const { user, event } = req.body;
    const newBooking = new Booking({ user, event });
    await newBooking.save();
    res.status(201).json(newBooking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Get bookings by user ID
router.get("/user/:id", async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.params.id }).populate("event");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Cancel booking
router.delete("/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking cancelled successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
