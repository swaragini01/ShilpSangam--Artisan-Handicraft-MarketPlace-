import Wishlist from "../models/WishlistModel.js";

export const getWishlist = async (userId) => {
  const wishlist = await Wishlist.findOne({ userId }).populate("items.productId");
  return wishlist || { userId, items: [] };
};

export const addToWishlist = async (userId, productId) => {
  return Wishlist.findOneAndUpdate(
    { userId },
    { $addToSet: { items: { productId } } },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  ).populate("items.productId");
};

export const removeFromWishlist = async (userId, productId) => {
  return Wishlist.findOneAndUpdate(
    { userId },
    { $pull: { items: { productId } } },
    { new: true }
  ).populate("items.productId");
};
