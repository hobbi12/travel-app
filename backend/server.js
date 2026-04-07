const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}));
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect("mongodb://localhost:27017/travel_app")
.then(console.log("Conected Successfuly")).catch((error)=>console.log(error))
// app.use(cors());
app.use(express.json())
const routes=require('./routes/routes')
app.use('/',routes)
const PORT = 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
