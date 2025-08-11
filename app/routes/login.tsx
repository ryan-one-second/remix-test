import LoginPage from "@app/pages/login";
import type { MetaArgs } from "react-router";
import authenticator from "@app/services/auth.server";
import { sessionStorage } from "@app/services/session.server"
import { redirect, type ActionFunctionArgs, type LoaderFunctionArgs } from "react-router";

export function meta({ }: MetaArgs) {
    return [
        { title: "Login" },
        { name: "description", content: "Login your credentials" },
    ];
}

export async function loader({ request }: LoaderFunctionArgs) {
    const session = await sessionStorage.getSession(request.headers.get("cookie"));
    const user = session.get("user");

    // If the user is already authenticated redirect to the dashboard
    if (user && user.session) {
        return redirect("/")
    }

    // Otherwise return null to render the login page
    return Response.json(null);

}

export async function action({ request }: ActionFunctionArgs): Promise<Response> {
    try {
        // we call the method with the name of the strategy we want to use and the
        // request object
        const user = await authenticator.authenticate("user-pass", request);
        console.log("AUTHENTICATED USER", user);

        const session = await sessionStorage.getSession(
            request.headers.get("cookie")
        );

        session.set("user", user);

        // Redirect to the home page after successful login
        return redirect("/", {
            headers: {
                "Set-Cookie": await sessionStorage.commitSession(session),
            },
        });
    } catch (error) {
        // Return validation errors or authentication errors
        if (error instanceof Error) {
            return new Response(JSON.stringify({ error: error.message }), {
                status: 401,
                headers: {
                    "Content-Type": "application/json",
                },
            });
        }
        // Re-throw any other errors (including redirects)
        throw error;
    }
}

export default LoginPage;