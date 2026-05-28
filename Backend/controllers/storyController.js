import { createStory, deleteStory, getStories, updateStory } from "../services/storyService.js";
import { uploadFiles } from "../utils/uploadFiles.js";

export const addStory = async (req, res, next) => {
  try {
    const images = req.files?.length
      ? await uploadFiles(req.files, "artisan-marketplace/stories")
      : req.body.images;
    const payload = { ...req.body };
    if (images !== undefined) payload.images = images;

    const story = await createStory(req.user._id, payload);
    res.status(201).json({ success: true, story });
  } catch (error) {
    next(error);
  }
};

export const listStories = async (req, res, next) => {
  try {
    const stories = await getStories(req.query);
    res.json({ success: true, count: stories.length, stories });
  } catch (error) {
    next(error);
  }
};

export const editStory = async (req, res, next) => {
  try {
    const images = req.files?.length
      ? await uploadFiles(req.files, "artisan-marketplace/stories")
      : req.body.images;
    const payload = { ...req.body };
    if (images !== undefined) payload.images = images;

    const story = await updateStory(req.user, req.params.id, payload);
    res.json({ success: true, story });
  } catch (error) {
    next(error);
  }
};

export const removeStory = async (req, res, next) => {
  try {
    const story = await deleteStory(req.user, req.params.id);
    res.json({ success: true, message: "Story deleted successfully", story });
  } catch (error) {
    next(error);
  }
};
