import mongoose from "mongoose";

const FoodSchema = new mongoose.Schema({
  name: { type: String, required: true },

  price: { type: Number, required: true },

  restaurantName: { type: String, required: true },

  photo: {
    type: String,
    required: true,
  },

  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },

  favorite: {
    type: Boolean,
    default: false,
  },
});

export default mongoose.model("Food", FoodSchema);
