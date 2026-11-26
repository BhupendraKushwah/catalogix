import mongoose from "mongoose";
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Database connection established");
  })
  .catch((error) => {
    console.error(error, "Could not establish mongoose connection");
  });
