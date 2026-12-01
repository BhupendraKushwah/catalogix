import BaseDAO from "./BaseDAO.js";
import LoginToken from "../models/loginToken.model.js";

class LoginTokenDAO extends BaseDAO {
  constructor() {
    super(LoginToken);
  }
}

export default LoginTokenDAO;
