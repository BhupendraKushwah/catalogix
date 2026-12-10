import BaseDAO from "./BaseDAO.js";
import Item from "../models/item.model.js";

class ItemDAO extends BaseDAO {
  constructor() {
    super(Item);
  }
}

export default ItemDAO;
