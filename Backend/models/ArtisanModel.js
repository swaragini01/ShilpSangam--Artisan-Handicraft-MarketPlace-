import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
  {
    aadhar: {
      type: String,
      trim: true
    },
    pan: {
      type: String,
      trim: true,
      uppercase: true
    },
    aadharImage: String,
    panImage: String
  },
  { _id: false }
);

const artisanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    shopName: {
      type: String,
      required: [true, "Shop name is required"],
      trim: true
    },
    kycStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    },
    documents: documentSchema,
    fullName: {
      type: String,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    },
    address: {
      type: String,
      trim: true
    },
    city: {
      type: String,
      trim: true
    },
    state: {
      type: String,
      trim: true
    },
    pincode: {
      type: String,
      trim: true
    },
    category: {
      type: String,
      trim: true
    },
    experience: {
      type: String,
      trim: true
    },
    bankDetails: {
      accountName: { type: String, trim: true },
      bankName: { type: String, trim: true },
      accountNumber: { type: String, trim: true },
      ifsc: { type: String, trim: true, uppercase: true }
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 1000
    },
    location: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Artisan", artisanSchema);
