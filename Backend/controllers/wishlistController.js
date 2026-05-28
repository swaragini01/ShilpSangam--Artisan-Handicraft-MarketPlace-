import { addToWishlist, getWishlist, removeFromWishlist } from "../services/wishlistService.js";

export const listWishlist = async (req, res, next) => {
  try {
    const wishlist = await getWishlist(req.user._id);
    res.json({ success: true, wishlist });
  } catch (error) {
    next(error);
  }
};

export const saveWishlistItem = async (req, res, next) => {
  try {
    const wishlist = await addToWishlist(req.user._id, req.body.productId);
    res.status(201).json({ success: true, wishlist });
  } catch (error) {
    next(error);
  }
};

export const deleteWishlistItem = async (req, res, next) => {
  try {
    const wishlist = await removeFromWishlist(req.user._id, req.params.productId);
    res.json({ success: true, wishlist });
  } catch (error) {
    next(error);
  }
};
