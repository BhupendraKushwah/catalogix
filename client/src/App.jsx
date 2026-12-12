import { Toaster } from "react-hot-toast";
import AppRouter from "./routes";
import AuthProvider from "./context/auth/AuthProvider";

/* 
-- add auth handler
-- use redis to fetch menu for public
 */
function App() {
  return (
    <>
      <AuthProvider>
        <AppRouter />
        <Toaster />
      </AuthProvider>
    </>
  );
}

export default App;
