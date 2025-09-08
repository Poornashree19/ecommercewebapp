const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  cart: [{ productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" }, quantity: Number }]
});

module.exports = mongoose.model("User", userSchema);
