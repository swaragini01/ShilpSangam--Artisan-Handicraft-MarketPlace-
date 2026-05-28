import Category from "../models/CategoryModel.js";

export const createCategory = async (data) => Category.create(data);

export const getCategories = async () => Category.find().sort("name");

export const updateCategory = async (id, data) => {
  const category = await Category.findByIdAndUpdate(id, data, { new: true, runValidators: true });

  if (!category) {
    throw new Error("Category not found");
  }

  return category;
};

export const deleteCategory = async (id) => {
  const category = await Category.findById(id);

  if (!category) {
    throw new Error("Category not found");
  }

  await category.deleteOne();
  return category;
};
