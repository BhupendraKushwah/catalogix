import mongoose from "mongoose";

const { Schema } = mongoose;

const categorySchema = new Schema(
  {
    shopId: { type: Schema.Types.ObjectId, ref: "Shop", required: true },
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      minlength: 2,
      maxlength: 60,
    },
    description: { type: String, trim: true, maxlength: 200 },
    image: { url: String, publicId: String }, // optional: category ka icon ya photo
    order: { type: Number, default: 0 }, // tabs ka sequence (chhota number pehle)
    isActive: { type: Boolean, default: true }, // false = customer se chhupa do, delete kiye bina
  },
  { timestamps: true, versionKey: false },
);

categorySchema.index({ shopId: 1, order: 1 });

export default mongoose.model("category", categorySchema);
