const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    username: String,
    email: String,
    password: String,
    role: {
      type: String,
      enum: ["user", "admin", "superAdmin"],
      default: "user",
    },
    company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: function() { 
      return this.role === 'admin'; 
    },  
    index: true
  },

  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
