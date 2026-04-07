const mongoose = require("mongoose");
const ReservationSchema = new mongoose.Schema(
  {
    journeyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Journey",
      required: true,        // ← يفضل يكون required
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    seatsBooked: { 
      type: Number, 
      default: 1,
      min: 1 
    },
    status: {
      type: String,
      enum: ["reserved", "cancelled"],
      default: "reserved",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Reservation", ReservationSchema);
