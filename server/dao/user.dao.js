import mongoose from "mongoose";
import BaseDAO from "./BaseDAO.js";
import User from "../models/user.model.js";

class UserDAO extends BaseDAO {
  constructor() {
    super(User);
  }

  async findByEmail(email, options = {}) {
    return this.findOne({ email}, options);
  }

  async getActiveUsers(options = {}) {
    return this.findAll({ isActive: true }, options);
  }

  async emailExists(email, excludeId = null) {
    const filter = { email };

    if (excludeId && mongoose.isValidObjectId(excludeId)) {
      filter._id = { $ne: excludeId };
    }

    return this.exists(filter);
  }
}

export default UserDAO;
