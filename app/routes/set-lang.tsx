import { redirect, type ActionFunctionArgs } from "react-router";
import { sessionStorage } from "@app/services/session.server";

export async function action({ request }: ActionFunctionArgs) {
    const formData = await request.formData();
    const lang = formData.get("lang");

    if (typeof lang !== "string") {
        return redirect("/");
    }

    const session = await sessionStorage.getSession(
        request.headers.get("cookie")
    );
    session.set("lang", lang);

    return redirect(request.headers.get("Referer") || "/", {
        headers: {
            "Set-Cookie": await sessionStorage.commitSession(session),
        },
    });
}
