const mongoose = require("mongoose");
const companySchema = new mongoose.Schema({
    name: { type: String, required: true },
    logo: String,
    description: String,
    website: String,
    contactEmail: String,
});

module.exports = mongoose.model("Company", companySchema);
