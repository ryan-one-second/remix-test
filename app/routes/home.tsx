import type { LoaderFunctionArgs, MetaArgs } from "react-router";
import { Home } from "@app/pages/home";
import { requireUser } from "@app/services/auth.server";

export function meta({ }: MetaArgs) {
  return [
    { title: "Home Page" },
    { name: "description", content: "Welcome home!" },
  ];
}

export async function loader({ request }: LoaderFunctionArgs) {
  const user = await requireUser(request);
  return user;
}

export default Home;
