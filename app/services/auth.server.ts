import { FormStrategy } from "remix-auth-form";
import { Authenticator } from "remix-auth";
import type { User } from "./session.server";
import service from ".";
import { UAParser } from "ua-parser-js";
import { redirect } from "react-router";
import { sessionStorage } from "./session.server"

export async function requireUser(request: Request): Promise<User> {
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    const user = session.get("user");

    if (!user) {
        throw redirect("/login");
    }

    return user;
}

const authenticator = new Authenticator<User>();

authenticator.use(
    new FormStrategy(async ({ form, request }) => {
        const agentId = form.get("agentId") as string;
        const password = form.get("password") as string;

        if (!agentId || !password) {
            throw new Error("Agent ID and password are required");
        }

        // --- Get IP Address ---
        const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";

        // --- Parse User-Agent ---
        const userAgent = request.headers.get("user-agent") || "";
        const ua = new UAParser(userAgent);

        const browser = ua.getBrowser().name || "unknown";
        const os = ua.getOS().name || "unknown";

        try {
            const response = await service.auth.login({
                agentId,
                password,
                ip,
                browser,
                os,
            });

            if (!response || !response.data || !response.data.agentId) {
                throw new Error("Invalid user response from API");
            }

            if (response.data.session) {
                service.setSessionToken(response.data.session);
            }

            return {
                id: response.data.agentId,
                name: response.data.nick,
                session: response.data.session,
                email: null,
                image: null,
            };
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(error.message);
            }
            throw new Error("Unknown error during authentication");
        }
    }),
    "user-pass"
);

export default authenticator;
