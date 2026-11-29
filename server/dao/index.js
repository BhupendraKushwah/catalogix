import ShopDAO from "./shop.dao.js";
import UserDAO from "./user.dao.js";

const userDAO = new UserDAO();
const shopDAO = new ShopDAO();

const daos = {
  userDAO,
  shopDAO,
};

export default daos;
