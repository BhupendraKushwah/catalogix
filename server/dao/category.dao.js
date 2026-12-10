import BaseDAO from "./BaseDAO.js";
import Category from "../models/category.model.js";

class CategoryDAO extends BaseDAO {
  constructor() {
    super(Category);
  }
}

export default CategoryDAO;
