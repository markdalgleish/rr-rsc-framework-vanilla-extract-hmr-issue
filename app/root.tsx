import type { Route } from "./+types/root";

import { Meta, Link, Outlet, isRouteErrorResponse } from "react-router";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
      </head>
      <body>
        <header>
          <nav>
            <ul>
              <li>
                <Link to={"/server-first"}>Server-first route ❌</Link>
              </li>
              <li>
                <Link to={"/server-first-with-client-component"}>
                  Server-first route with client component ❌
                </Link>
                <li>
                  <Link to={"/client-first"}>Client-first route ✅</Link>
                </li>
              </li>
            </ul>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}

export function ServerComponent() {
  return (
    <>
      <Outlet />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  return (
    <h1>
      {isRouteErrorResponse(error)
        ? `${error.status} ${error.statusText}`
        : error instanceof Error
        ? error.message
        : "Unknown Error"}
    </h1>
  );
}
