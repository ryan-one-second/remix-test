import type { LoaderFunctionArgs, MetaArgs } from "react-router";
import Dashboard from "@app/pages/dashboard";
import { requireUser } from "@app/services/auth.server";

export function meta({ }: MetaArgs) {
    return [
        { title: "Page" },
        { name: "description", content: "Hello" },
    ];
}

export async function loader({ request }: LoaderFunctionArgs) {
    const user = await requireUser(request);

    return user
}

export default Dashboard;
