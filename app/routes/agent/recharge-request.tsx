import type { LoaderFunctionArgs, MetaArgs } from "react-router";
import { requireUser } from "@app/services/auth.server";
import RechargeRequest from "@app/pages/agent/recharge-request";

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

export default RechargeRequest;
