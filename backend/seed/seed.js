const mongoose = require("mongoose");
const seedCountries = require("./seedCountries");
const seedJourneys = require("./seedJourneys");

async function runSeed() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/travel_app");
    console.log("DB connected");

    await seedCountries();
    await seedJourneys();

    console.log("✅ All seeds completed successfully.");
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 DB closed");
  }
}

runSeed();
