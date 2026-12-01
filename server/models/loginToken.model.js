import mongoose from "mongoose";

const loginTokenSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    accessToken: {
      type: String,
      required: true,
    },
    refreshToken: {
      type: String,
    },
    browser: {
      type: String,
    },
    version: {
      type: String,
    },
    os: {
      type: String,
    },
    platform: {
      type: String,
    },
    ipAddress: {
      type: String,
    },
    source: {
      type: String,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const loginToken = mongoose.model("LoginToken", loginTokenSchema);
export default loginToken;
