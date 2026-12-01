import LoginTokenDAO from "./loginToken.dao.js";
import ShopDAO from "./shop.dao.js";
import UserDAO from "./user.dao.js";

const userDAO = new UserDAO();
const shopDAO = new ShopDAO();
const loginTokenDAO = new LoginTokenDAO();

export { userDAO, shopDAO, loginTokenDAO };
