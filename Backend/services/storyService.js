import Artisan from "../models/ArtisanModel.js";
import Story from "../models/StoryModel.js";

export const createStory = async (userId, data) => {
  const artisan = await Artisan.findOne({ userId });

  if (!artisan) {
    throw new Error("Artisan profile not found");
  }

  return Story.create({ ...data, artisanId: artisan._id });
};

export const getStories = async (filters = {}) => {
  const query = {};
  if (filters.artisanId) query.artisanId = filters.artisanId;

  return Story.find(query).populate("artisanId", "shopName location").sort("-createdAt");
};

export const updateStory = async (user, storyId, data) => {
  const story = await Story.findById(storyId);

  if (!story) {
    throw new Error("Story not found");
  }

  if (user.role !== "admin") {
    const artisan = await Artisan.findOne({ userId: user._id });
    if (!artisan || story.artisanId.toString() !== artisan._id.toString()) {
      throw new Error("You can update only your own stories");
    }
  }

  Object.assign(story, data);
  return story.save();
};

export const deleteStory = async (user, storyId) => {
  const story = await Story.findById(storyId);

  if (!story) {
    throw new Error("Story not found");
  }

  if (user.role !== "admin") {
    const artisan = await Artisan.findOne({ userId: user._id });
    if (!artisan || story.artisanId.toString() !== artisan._id.toString()) {
      throw new Error("You can delete only your own stories");
    }
  }

  await story.deleteOne();
  return story;
};
