const mongoose = require("mongoose");
const JourneySchema = new mongoose.Schema(
  {
        company: {                     // ← غيّر هذا الحقل
              type: mongoose.Schema.Types.ObjectId,
              ref: "Company",              // ربط مع نموذج Company
              required: true,
              index: true
            },
      fromCountry:
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Country", 
        required: true 
      },
      toCountry:
       {
         type: mongoose.Schema.Types.ObjectId,
          ref: "Country",
          required: true
        },
        date: { type: Date, required: true },
        time: String,
        totalSeats: { type: Number, required: true },
        availableSeats: { type: Number, required: true },
        price: Number,
        description: String,
  },
    { timestamps: true }
);
module.exports = mongoose.model("Journey", JourneySchema);

