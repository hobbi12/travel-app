const mongoose = require("mongoose");

const FamousRegionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    photo: String,
  },
  { _id: false }
);

const CountrySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    code: String,
    photo: String, // صورة رئيسية للبلد
    description: String,

    famousRegions: [FamousRegionSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Country", CountrySchema);
