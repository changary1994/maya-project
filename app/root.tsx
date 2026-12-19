import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { TreeBackground } from "./components/TreeBackground";
import { Sidebar } from "./components/Sidebar";
import { Panel } from "./components/Panel";
import { WindGust } from "./components/WindGust";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  // Keying on the path replays the wind animation on every page change.
  const { pathname } = useLocation();
  return (
    <div className="relative min-h-screen overflow-x-hidden text-green-50">
      <TreeBackground />
      <WindGust key={`gust-${pathname}`} />
      <div className="relative z-10 flex min-h-screen flex-col md:flex-row">
        <Sidebar />
        <main className="flex-1 p-6 md:p-12">
          <div key={pathname} className="mx-auto max-w-4xl space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <Shell>
      <Panel>
        <h1 className="text-3xl font-bold text-white">{message}</h1>
        <p className="mt-2">{details}</p>
        {stack && (
          <pre className="mt-4 w-full overflow-x-auto p-4">
            <code>{stack}</code>
          </pre>
        )}
      </Panel>
    </Shell>
  );
}
