import type { LoaderFunctionArgs, MetaArgs } from "react-router";
import { requireUser } from "@app/services/auth.server";
import RevenueStatus from "@app/pages/statistics/revenue-status";

export function meta({ }: MetaArgs) {
    return [
        { title: "Page" },
        { name: "description", content: "Hello" },
    ];
}

export async function loader({ request }: LoaderFunctionArgs) {
    const user = await requireUser(request);
    return user;
}

export default RevenueStatus;
