import { RouterProvider } from "react-router-dom";
import router from "./routes";
import axios from "./services/api/axios";
import { Toaster } from "react-hot-toast";

/* 
-- add auth handler
-- use redis to fetch menu for public
 */
function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}

export default App;
