import { redirect, type LoaderFunctionArgs, type MetaArgs } from "react-router";
import { Home } from "@app/pages/home";

export function meta({ }: MetaArgs) {
  return [
    { title: "Home Page" },
    { name: "description", content: "Welcome home!" },
  ];
}

export async function loader({ request }: LoaderFunctionArgs) {
  return redirect("/dashboard")
}

export default Home;
