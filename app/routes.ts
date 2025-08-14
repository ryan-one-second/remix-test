// app/routes.ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { navLinks } from "./constants/nav-links";

// helper to flatten navLinks and sublinks into a list of hrefs
function extractRoutes(links: typeof navLinks) {
    const result: string[] = [];

    for (const link of links) {
        if (link.href) {
            result.push(link.href);
        }
        if (link.sublink) {
            for (const sub of link.sublink) {
                result.push(sub.href);
            }
        }
    }

    return result;
}

export default [
    index("routes/home.tsx"),
    route("login", "routes/login.tsx"),
    route("logout", "routes/logout.tsx"),
    route("set-lang", "routes/set-lang.tsx"),

    // Dynamically add all navLinks routes
    ...extractRoutes(navLinks).map((href) => {
        // Remove leading slash
        const path = href.replace(/^\//, "");

        // Build the matching file path under routes/
        // Example: "/settings/game-specific-settings" => "routes/settings/game-specific-settings.tsx"
        const filePath = `routes/${path}.tsx`;

        return route(path, filePath);
    }),
] satisfies RouteConfig;
