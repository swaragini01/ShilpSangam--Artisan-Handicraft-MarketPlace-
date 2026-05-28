import Artisan from "../models/ArtisanModel.js";
import User from "../models/UserModel.js";

export const applyKyc = async (userId, data) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  if (user.role !== "artisan") {
    throw new Error("Only artisan accounts can submit KYC");
  }

  const artisan = await Artisan.findOneAndUpdate(
    { userId },
    {
      userId,
      shopName: data.shopName,
      documents: data.documents,
      fullName: data.fullName,
      phone: data.phone,
      address: data.address,
      city: data.city,
      state: data.state,
      pincode: data.pincode,
      category: data.category,
      experience: data.experience,
      bankDetails: {
        accountName: data.accountName,
        bankName: data.bankName,
        accountNumber: data.accountNumber,
        ifsc: data.ifsc
      },
      bio: data.bio,
      location: data.location,
      kycStatus: "pending"
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );

  return artisan;
};

export const getProfile = async (userId) => {
  const artisan = await Artisan.findOne({ userId }).populate("userId", "name email phone address role");

  if (!artisan) {
    throw new Error("Artisan profile not found");
  }

  return artisan;
};

export const updateProfile = async (userId, data) => {
  const allowedFields = [
    "shopName",
    "bio",
    "location",
    "documents",
    "fullName",
    "phone",
    "address",
    "city",
    "state",
    "pincode",
    "category",
    "experience",
    "bankDetails"
  ];
  const update = {};

  allowedFields.forEach((field) => {
    if (data[field] !== undefined) update[field] = data[field];
  });

  const artisan = await Artisan.findOneAndUpdate({ userId }, update, {
    new: true,
    runValidators: true
  });

  if (!artisan) {
    throw new Error("Artisan profile not found");
  }

  return artisan;
};

export const getAllArtisans = async (filters = {}) => {
  const query = {};
  if (filters.kycStatus) query.kycStatus = filters.kycStatus;
  if (filters.location) query.location = { $regex: filters.location, $options: "i" };

  return Artisan.find(query).populate("userId", "name email phone address role").sort("-createdAt");
};

export const updateKycStatus = async (artisanId, kycStatus) => {
  const artisan = await Artisan.findByIdAndUpdate(
    artisanId,
    { kycStatus },
    { new: true, runValidators: true }
  );

  if (!artisan) {
    throw new Error("Artisan not found");
  }

  return artisan;
};
