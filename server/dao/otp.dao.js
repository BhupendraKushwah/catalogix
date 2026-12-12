import BaseDAO from "./BaseDAO.js";
import OtpModel from "../models/otp.model.js";

class OtpDAO extends BaseDAO {
  constructor() {
    super(OtpModel);
  }
}

export default OtpDAO;
