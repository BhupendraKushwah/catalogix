import { lazy } from "react";
import { Toaster } from "react-hot-toast";

const AppRouter = lazy(() => import("./routes"));
const ErrorBoundary = lazy(() => import("./ErrorBoundary"));
const AuthProvider = lazy(() => import("./context/auth/AuthProvider"));

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppRouter />
        <Toaster />
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
