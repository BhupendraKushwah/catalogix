// client/src/components/common/ErrorBoundary.jsx
import {
  Component,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

// VITE_APP_ENV na ho to Vite ka MODE use hoga
const isDevelopment =
  (import.meta.env.VITE_APP_ENV ?? import.meta.env.MODE) === "development";

// Naya deploy hone ke baad purani tab me lazy page / chunk load fail hota hai
const CHUNK_ERROR =
  /dynamically imported module|Loading chunk|Loading CSS chunk|Importing a module script failed|error loading dynamically/i;
// Internet band / server tak request nahi pahunchi (Chrome, Firefox, Safari ke alag messages)
const NETWORK_ERROR =
  /Failed to fetch|NetworkError|Network request failed|Load failed|ERR_INTERNET_DISCONNECTED|ERR_NETWORK/i;

const RELOAD_KEY = "catalogix:chunk-reload-at";
const RELOAD_WINDOW_MS = 10_000; // is time me dobara auto-reload nahi (infinite loop se bachne ke liye)

const makeErrorId = () => Date.now().toString(36).toUpperCase().slice(-6);

// ---------------------------------------------------------------- "update available" store
// vite:preloadError React ke bahar aata hai, isliye chhota external store (banner isse padhta hai)
let updateAvailable = false;
const updateListeners = new Set();
const setUpdateAvailable = (value) => {
  updateAvailable = value;
  updateListeners.forEach((fn) => fn());
};
const subscribeUpdate = (cb) => {
  updateListeners.add(cb);
  return () => updateListeners.delete(cb);
};
export const hasUpdateAvailable = () => updateAvailable;
const useUpdateAvailable = () =>
  useSyncExternalStore(subscribeUpdate, hasUpdateAvailable, () => false);

// ---------------------------------------------------------------- chunk reload
/**
 * Naye version ke liye page ek baar reload karta hai. Agar 10 second ke andar pehle hi reload ho chuka hai
 * (ya sessionStorage blocked hai), to false deta hai, tab user ko manual "Reload" button dikhta hai.
 */
export function reloadOnceForNewVersion() {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (Date.now() - last < RELOAD_WINDOW_MS) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    return false; // storage nahi chal raha: loop ka risk, isliye auto reload nahi
  }
  window.location.reload();
  return true;
}

/**
 * ErrorBoundary mount hote hi ye apne aap chalta hai, alag se call karne ki zarurat nahi.
 * Vite jab lazy chunk preload nahi kar pata, to "vite:preloadError" event deta hai.
 * Hum error rok ke fresh page load karte hain. Cleanup function wapas milta hai.
 */
export function setupChunkErrorReload() {
  const onPreloadError = (event) => {
    event.preventDefault();
    setUpdateAvailable(true); // banner dikhao
    if (navigator.onLine) reloadOnceForNewVersion(); // offline ho to reload bekar hai, boundary offline screen dikhayega
  };
  window.addEventListener("vite:preloadError", onPreloadError);
  return () => window.removeEventListener("vite:preloadError", onPreloadError);
}

// ---------------------------------------------------------------- online status
const subscribeOnline = (cb) => {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
};
export const useOnlineStatus = () =>
  useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true,
  );

/**
 * ErrorBoundary ke andar apne aap lagta hai. Ek baar me ek hi bar (priority: offline > update > back online):
 *  - Internet gaya:      "You are offline..."
 *  - Naya version aaya:  "A new version is available" + Reload now button (internet wapas aate hi auto reload bhi)
 *  - Internet wapas:     "Back online" (2.5 sec)
 * online / update props sirf testing ke liye.
 */

export const StatusBanner = ({ online: onlineProp, update: updateProp }) => {
  const liveOnline = useOnlineStatus();
  const liveUpdate = useUpdateAvailable();

  const online = onlineProp ?? liveOnline;
  const update = updateProp ?? liveUpdate;
  const [reloadBlocked, setReloadBlocked] = useState(false);

  useEffect(() => {
    if (!online || !update) return;

    if (!reloadOnceForNewVersion()) {
      setReloadBlocked(true);
    }
  }, [online, update]);

  if (!online) {
    return (
      <div className="grid min-h-screen place-items-center bg-background p-4">
        <div className="w-full max-w-md rounded-2xl border border-rose-border bg-surface p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-rose-light text-unavailable">
            <WifiOffIcon />
          </div>

          <h1 className="text-2xl font-bold text-text-primary">
            You are offline
          </h1>

          <p className="mt-3 text-sm text-text-muted">
            Check your internet connection. Catalogix will reconnect
            automatically when you are back online.
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-text-muted">
            <span className="size-2 animate-pulse rounded-full bg-unavailable" />
            Waiting for connection...
          </div>
        </div>
      </div>
    );
  }

  if (update) {
    return (
      <div className="grid min-h-screen place-items-center bg-background p-4">
        <div className="w-full max-w-md rounded-2xl border border-rose-border bg-surface p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-rose-light text-primary">
            <i className="ph ph-arrows-clockwise text-3xl" />
          </div>

          <h1 className="text-2xl font-bold text-text-primary">
            You're using an older version
          </h1>

          <p className="mt-3 text-sm text-text-muted">
            A new version of Catalogix is available. Reload the page to continue
            using the latest version.
          </p>

          <button
            type="button"
            onClick={() => {
              try {
                sessionStorage.removeItem(RELOAD_KEY);
              } catch {
                // Storage unavailable.
              }

              window.location.reload();
            }}
            className={`${btnPrimary} mt-6`}
          >
            {reloadBlocked ? "Reload latest version" : "Reload now"}
          </button>
        </div>
      </div>
    );
  }

  return null;
};

// ---------------------------------------------------------------- error helpers
/** Error, Response (react-router 404/403) ya kuch bhi => ek jaisa object */
export function normalizeError(error) {
  if (isRouteErrorResponse(error)) {
    return {
      name: `${error.status} ${error.statusText}`.trim(),
      message: typeof error.data === "string" ? error.data : error.statusText,
      status: error.status,
      stack: null,
    };
  }
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
      status: null,
    };
  }
  return {
    name: "Unknown error",
    message: String(error ?? "Unknown error"),
    status: null,
    stack: null,
  };
}

/** notfound | denied | offline | chunk | network | generic */
export function getErrorKind({ status, message }, online = true) {
  if (status === 404) return "notfound";
  if (status === 401 || status === 403) return "denied";
  const chunk = CHUNK_ERROR.test(message); // pehle chunk check: "Failed to fetch dynamically imported module" me "Failed to fetch" bhi hai
  const network = !chunk && NETWORK_ERROR.test(message);
  if ((chunk || network) && !online) return "offline";
  if (chunk) return "chunk";
  if (network) return "network";
  return "generic";
}

const COPY = {
  notfound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has been moved.",
  },
  denied: {
    title: "Access denied",
    text: "You do not have permission to view this page.",
  },
  offline: {
    title: "You are offline",
    text: "Check your internet connection. We will reconnect automatically when you are back online.",
  },
  chunk: {
    title: "New version available",
    text: "Catalogix was updated. Loading the latest version...",
  },
  network: {
    title: "Connection problem",
    text: "We could not reach the server. Check your connection and try again.",
  },
  generic: {
    title: "Something went wrong",
    text: "An unexpected error occurred. You can try again or go back to the home page.",
  },
};

// ---------------------------------------------------------------- UI
const btn =
  "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const btnPrimary = `${btn} bg-primary text-text-white hover:opacity-90`;
const btnGhost = `${btn} border border-rose-border bg-surface text-text-primary hover:bg-rose-light`;

const Icon = ({ children }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);
const AlertIcon = () => (
  <Icon>
    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
    <path d="M12 9v4M12 17h.01" />
  </Icon>
);
const WifiOffIcon = () => (
  <Icon>
    <path d="M1 1l22 22" />
    <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
    <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
    <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
    <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <path d="M12 20h.01" />
  </Icon>
);

export const ErrorFallback = ({
  error,
  componentStack,
  isDevelopment: dev = isDevelopment,
  onRetry,
  online: onlineProp,
}) => {
  const liveOnline = useOnlineStatus();
  const online = onlineProp ?? liveOnline; // onlineProp sirf testing / storybook ke liye
  const [errorId] = useState(makeErrorId);
  const [copied, setCopied] = useState(false);
  const [reloadBlocked, setReloadBlocked] = useState(false);

  const info = normalizeError(error);
  const kind = getErrorKind(info, online);
  const copy = COPY[kind];
  const retry = onRetry ?? (() => window.location.reload());

  // Chunk error + internet hai => ek baar apne aap reload. Offline tha to online aate hi (kind badalte hi) reload.
  useEffect(() => {
    if (kind === "chunk" && !reloadOnceForNewVersion()) setReloadBlocked(true);
  }, [kind]);

  // Internet gaya tha aur wapas aa gaya => apne aap dobara try
  const wasOffline = useRef(!online);
  useEffect(() => {
    if (!online) {
      wasOffline.current = true;
      return;
    }
    if (wasOffline.current && kind === "network") {
      wasOffline.current = false;
      retry();
    }
  }, [online, kind]); // eslint-disable-line react-hooks/exhaustive-deps

  const details = [
    `Error ID: ${errorId}`,
    `${info.name}: ${info.message}`,
    info.stack,
    componentStack,
  ]
    .filter(Boolean)
    .join("\n\n");
  const copyDetails = async () => {
    try {
      await navigator.clipboard.writeText(details);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard allowed nahi */
    }
  };

  const homeFirst = kind === "notfound" || kind === "denied";
  const home = (cls) => (
    <a href="/" className={cls}>
      Go to home
    </a>
  );
  const primary = homeFirst ? (
    home(btnPrimary)
  ) : kind === "chunk" ? (
    <button
      type="button"
      className={btnPrimary}
      onClick={() => window.location.reload()}
    >
      Reload now
    </button>
  ) : (
    <button type="button" className={btnPrimary} onClick={retry}>
      Try again
    </button>
  );
  const secondary = homeFirst ? (
    <button
      type="button"
      className={btnGhost}
      onClick={() => window.history.back()}
    >
      Go back
    </button>
  ) : kind === "offline" ? null : (
    home(btnGhost)
  );

  const text =
    kind === "chunk" && reloadBlocked
      ? "Catalogix was updated. Please reload the page to continue."
      : copy.text;

  return (
    <div
      role="alert"
      className="grid min-h-screen place-items-center overflow-auto bg-background p-4 sm:p-6"
    >
      <div
        className={`w-full rounded-2xl border border-rose-border bg-surface p-6 shadow-sm sm:p-8 ${dev ? "max-w-3xl" : "max-w-md"}`}
      >
        <div className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-rose-light text-unavailable">
          {kind === "offline" ? <WifiOffIcon /> : <AlertIcon />}
        </div>

        <h1 className="text-center text-xl font-bold text-text-primary sm:text-2xl">
          {copy.title}
        </h1>
        <p className="mt-2 text-center text-sm text-text-muted">{text}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {primary}
          {secondary}
        </div>

        {kind === "offline" && (
          <p className="mt-5 flex items-center justify-center gap-2 text-xs text-text-muted">
            <span
              className="size-2 animate-pulse rounded-full bg-unavailable"
              aria-hidden="true"
            />
            Waiting for connection...
          </p>
        )}

        {dev && (
          <div className="mt-8 border-t border-rose-border pt-6">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-md bg-rose-light px-2 py-1 text-xs font-bold text-unavailable">
                {info.name}
              </span>
              <button
                type="button"
                onClick={copyDetails}
                className="text-xs font-semibold text-primary hover:underline"
              >
                {copied ? "Copied!" : "Copy details"}
              </button>
            </div>
            <pre className="mt-3 whitespace-pre-wrap wrap-break-word rounded-lg bg-rose-light p-4 font-mono text-sm text-text-primary">
              {info.message}
            </pre>
            {info.stack && (
              <details className="mt-3 rounded-lg border border-rose-border p-3">
                <summary className="cursor-pointer text-sm font-semibold text-text-primary">
                  Stack trace
                </summary>
                <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap wrap-break-word font-mono text-xs text-text-muted">
                  {info.stack}
                </pre>
              </details>
            )}
            {componentStack && (
              <details className="mt-3 rounded-lg border border-rose-border p-3">
                <summary className="cursor-pointer text-sm font-semibold text-text-primary">
                  Component stack
                </summary>
                <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap wrap-break-word font-mono text-xs text-text-muted">
                  {componentStack}
                </pre>
              </details>
            )}
          </div>
        )}

        {!dev && (
          <p className="mt-6 text-center text-xs text-text-muted">
            If this keeps happening, contact support and share this Error ID:{" "}
            <span className="font-semibold text-text-primary">{errorId}</span>
          </p>
        )}
      </div>
    </div>
  );
};

class ErrorBoundary extends Component {
  state = { error: null, componentStack: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    this.setState({ componentStack: info.componentStack });
    console.error("Application Error:", error, info);
    this.props.onError?.(error, info); // Sentry / logging service yahan jod sakte ho
  }

  componentDidMount() {
    this.stopChunkReload = setupChunkErrorReload(); // vite:preloadError par auto reload
  }

  componentWillUnmount() {
    this.stopChunkReload?.();
  }

  reset = () => this.setState({ error: null, componentStack: null });

  render() {
    if (this.state.error) {
      return (
        <ErrorFallback
          error={this.state.error}
          componentStack={this.state.componentStack}
          onRetry={this.reset}
        />
      );
    }
    const { children, showStatusBanner = true } = this.props; // showStatusBanner={false} se bar band
    return (
      <>
        {showStatusBanner && <StatusBanner />}
        {children}
      </>
    );
  }
}

export const RouterErrorBoundary = () => {
  const error = useRouteError();
  useEffect(() => {
    console.error("Route Error:", error);
  }, [error]);
  return <ErrorFallback error={error} />;
};

export default ErrorBoundary;
