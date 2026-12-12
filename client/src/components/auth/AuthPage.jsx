import { lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import Loader from "@/components/common/Loader";

const SignupForm = lazy(() => import("./SignupForm"));
const LoginForm = lazy(() => import("./LoginForm"));

const features = [
  "Update items and prices anytime without changing your QR code",
  "Customers can browse your catalog without installing an app",
  "Direct customer connections through Call and WhatsApp buttons",
];

const AuthPage = () => {
  const location = useLocation();
  const activeTab = location.pathname === "/signup" ? "signup" : "login";

  return (
    <main className="grid min-h-screen grid-cols-1 bg-background lg:h-screen lg:min-h-0 lg:grid-cols-[5fr_6fr] lg:overflow-hidden">
      {/* Branding Section */}
      <aside className="flex flex-col justify-between gap-10 rounded-b-2xl bg-(--color-primary) px-6 py-7 text-background sm:px-10 sm:py-10 lg:sticky lg:top-0 lg:h-screen lg:rounded-none lg:px-11">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-xl bg-accent text-(--color-primary)">
            <i className="ph ph-qr-code text-xl" />
          </span>

          <span className="text-xl text-white font-bold">QR Catalog</span>
        </div>

        <div className="max-w-md">
          <p className="text-xs font-bold tracking-[0.16em] text-accent">
            DIGITAL MENU & CATALOG
          </p>

          <h2 className="mt-3 text-3xl text-white font-semibold leading-tight sm:text-4xl">
            Your Entire Shop Catalog, One QR Code Away.
          </h2>

          <ul className="mt-7 hidden space-y-4 text-sm text-[#beacc4] sm:block">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <i className="ph ph-check mt-0.5 text-lg text-accent" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="hidden text-xs text-[#beacc4] opacity-85 sm:block">
          Built for restaurants, retail stores, and local businesses.
        </p>
      </aside>

      {/* Authentication Section */}
      <section className="flex min-h-screen items-start justify-center px-4 py-8 sm:px-8 lg:h-screen lg:min-h-0 lg:overflow-y-auto lg:py-10">
        <div className="my-auto w-full max-w-110">
          <div aria-live="polite">
            <h1 className="text-3xl font-bold leading-tight text-text-primary">
              {activeTab === "login"
                ? "Welcome Back"
                : "Create Your Digital Catalog"}
            </h1>

            <p className="mt-2 text-sm text-text-muted">
              {activeTab === "login"
                ? "Sign in to manage your shop catalog and keep your business up to date."
                : "Set up your shop in just a few minutes and get your unique QR code."}
            </p>
          </div>

          <div className="mt-5">
            <Suspense
              fallback={
                <div className="py-10 text-center text-sm text-text-muted">
                  <Loader />
                </div>
              }
            >
              {activeTab === "signup" ? <SignupForm /> : <LoginForm />}
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AuthPage;
