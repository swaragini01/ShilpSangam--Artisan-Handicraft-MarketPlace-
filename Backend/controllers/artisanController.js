import {
  applyKyc,
  getAllArtisans,
  getProfile,
  updateKycStatus,
  updateProfile
} from "../services/artisanService.js";
import { uploadFiles } from "../utils/uploadFiles.js";

export const applyKycController = async (req, res, next) => {
  try {
    const documents = { ...(req.body.documents || {}) };

    if (req.body.aadhar) documents.aadhar = req.body.aadhar;
    if (req.body.pan) documents.pan = req.body.pan;

    if (req.files?.aadharImage?.length) {
      const [aadharImage] = await uploadFiles(req.files.aadharImage, "artisan-marketplace/kyc");
      documents.aadharImage = aadharImage;
    }

    if (req.files?.panImage?.length) {
      const [panImage] = await uploadFiles(req.files.panImage, "artisan-marketplace/kyc");
      documents.panImage = panImage;
    }

    const artisan = await applyKyc(req.user._id, { ...req.body, documents });
    res.status(201).json({ success: true, artisan });
  } catch (error) {
    next(error);
  }
};

export const getProfileController = async (req, res, next) => {
  try {
    const artisan = await getProfile(req.user._id);
    res.json({ success: true, artisan });
  } catch (error) {
    next(error);
  }
};

export const updateProfileController = async (req, res, next) => {
  try {
    const artisan = await updateProfile(req.user._id, req.body);
    res.json({ success: true, artisan });
  } catch (error) {
    next(error);
  }
};

export const getAllArtisansController = async (req, res, next) => {
  try {
    const artisans = await getAllArtisans(req.query);
    res.json({ success: true, count: artisans.length, artisans });
  } catch (error) {
    next(error);
  }
};

export const updateKycStatusController = async (req, res, next) => {
  try {
    const artisan = await updateKycStatus(req.params.id, req.body.kycStatus);
    res.json({ success: true, artisan });
  } catch (error) {
    next(error);
  }
};
