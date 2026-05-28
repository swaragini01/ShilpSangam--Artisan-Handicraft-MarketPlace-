import mongoose from "mongoose";

const storySchema = new mongoose.Schema(
  {
    artisanId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Artisan",
      required: true
    },
    title: {
      type: String,
      required: [true, "Story title is required"],
      trim: true
    },
    content: {
      type: String,
      required: [true, "Story content is required"],
      trim: true
    },
    images: [String]
  },
  { timestamps: true }
);

export default mongoose.model("Story", storySchema);
