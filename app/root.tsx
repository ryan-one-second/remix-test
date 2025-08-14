import {
  data,
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  useRouteError,
  type LinksFunction,
  type LoaderFunctionArgs,
} from "react-router";
import type { User } from "@app/services/session.server"
import "./app.css";
import AgentInitializer from "./stores/agent-initializer";
import { lazy, Suspense, useEffect, useState } from "react";
import service from "./services";
import { useTranslation } from 'react-i18next';
import dayPickerStyles from "react-day-picker/dist/style.css?url"
import { sessionStorage } from "@app/services/session.server";
import '../i18n';

const LayoutWrapper = lazy(() => import("./layout-wrapper"));

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@200&display=swap'
  },
  {
    rel: "stylesheet",
    href: dayPickerStyles
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation()
  const isRTL = i18n.language === 'pk'

  return (
    <html lang={i18n.language} dir={isRTL ? "rtl" : "ltr"} data-theme="dark-gray" >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="flex h-screen flex-col md:flex-row md:overflow-hidden">
        <Suspense fallback={
          <div className="flex items-center justify-center w-full h-screen">
            <span className="loading loading-bars loading-xl"></span>
          </div>
        }>
          <LayoutWrapper>{children}</LayoutWrapper>
        </Suspense>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

type LoaderData = {
  isAuthenticated: boolean;
  user: User
  lang: string
};


export async function loader({ request }: LoaderFunctionArgs) {
  const session = await sessionStorage.getSession(request.headers.get("cookie"));
  const user = session.get("user");

  // Get lang from cookie/session if possible
  const lang = session.get("lang") || 'en';

  return data({
    isAuthenticated: !!user,
    user,
    lang,
  })
}

export default function App() {
  const { isAuthenticated, user, lang } = useLoaderData<LoaderData>();

  const { i18n } = useTranslation();

  const [ready, setReady] = useState<boolean>(false);

  useEffect(() => {
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang).then(() => setReady(true));
    } else {
      setReady(true);
    }
  }, [lang]);

  useEffect(() => {
    if (user && user.session) {
      service.setSessionToken(user.session);
    }
  }, [user]);

  if (!ready) {
    console.log('Nothing rendered')
    return null;
  }

  return (
    <AgentInitializer isAuthenticated={isAuthenticated}>
      <Outlet />
    </AgentInitializer>
  );
}


export function ErrorBoundary() {
  const error = useRouteError()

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
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
