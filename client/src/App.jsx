import { lazy } from "react";
import { Toaster } from "react-hot-toast";

const AppRouter = lazy(() => import("./routes"));
const ErrorBoundary = lazy(() => import("./ErrorBoundary"));
const AuthProvider = lazy(() => import("./context/auth/AuthProvider"));
const ThemeProvider = lazy(() => import("./context/theme/ThemeProvider"));

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <ThemeProvider>
          <AppRouter />
          <Toaster />
        </ThemeProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
