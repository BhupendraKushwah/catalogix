import { RouterProvider } from "react-router-dom";
import router from "./routes";
import axios from "./services/api/axios";
function App() {
  return <RouterProvider router={router} />;
}

export default App;
