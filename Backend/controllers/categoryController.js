import { createCategory, deleteCategory, getCategories, updateCategory } from "../services/categoryService.js";

export const addCategory = async (req, res, next) => {
  try {
    const category = await createCategory(req.body);
    res.status(201).json({ success: true, category });
  } catch (error) {
    next(error);
  }
};

export const listCategories = async (req, res, next) => {
  try {
    const categories = await getCategories();
    res.json({ success: true, count: categories.length, categories });
  } catch (error) {
    next(error);
  }
};

export const editCategory = async (req, res, next) => {
  try {
    const category = await updateCategory(req.params.id, req.body);
    res.json({ success: true, category });
  } catch (error) {
    next(error);
  }
};

export const removeCategory = async (req, res, next) => {
  try {
    const category = await deleteCategory(req.params.id);
    res.json({ success: true, message: "Category deleted successfully", category });
  } catch (error) {
    next(error);
  }
};
