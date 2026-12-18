const mongoose = require("mongoose");
const { model, Schema } = mongoose;
let categorySchema = Schema(
  {
    name: {
      type: String,
      minLength: [3, "Min 3 characters"],
      maxLenght: [20, "Max 20 characters"],
      required: [true, "Required"],
    },
  },
  {
    timestamps: true,
  },
);

module.exports = model("Category", categorySchema);
