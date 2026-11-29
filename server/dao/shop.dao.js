import BaseDAO from "./BaseDAO.js";
import Shop from "../models/shop.model.js";

class ShopDAO extends BaseDAO {
  constructor() {
    super(Shop);
  }

  /**
   * Shop name se search (case-insensitive)
   */
  async findByName(shopName) {
    return this.model.findOne({
      shopName: { $regex: new RegExp(`^${shopName}$`, "i") },
    });
  }

  /**
   * Active shops nikaalo
   */
  async findActiveShops(filter = {}, options = {}) {
    return this.findAll({ ...filter, isActive: true }, options);
  }

  /**
   * City ke hisaab se shops
   */
  async findByCity(city, options = {}) {
    return this.findAll(
      { city: new RegExp(city, "i"), isActive: true },
      options,
    );
  }

  /**
   * Soft delete (isActive = false)
   */
  async softDelete(shopId) {
    return this.updateById(shopId, { isActive: false });
  }

  /**
   * Shop + uske users ke saath (agar populate chahiye)
   */
  async findShopWithUsers(shopId) {
    return this.model.findById(shopId);
  }
}

export default ShopDAO;
