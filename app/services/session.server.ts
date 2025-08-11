import { createCookieSessionStorage } from "react-router";

export type User = {
    id: string;
    name: string | null | undefined;
    session: string | null | undefined;
    email: string | null | undefined;
    image: string | null | undefined;
};

// Create a session storage
export const sessionStorage = createCookieSessionStorage({
    cookie: {
        name: "__backofficeSession",
        httpOnly: true,
        path: "/",
        sameSite: "lax",
        secrets: [import.meta.env.VITE_AUTH_SECRET],
        maxAge: Number(import.meta.env.VITE_MAX_AGE),
        secure: true,
    },
});
