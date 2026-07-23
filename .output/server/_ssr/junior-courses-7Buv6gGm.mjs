import { f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/junior-courses-7Buv6gGm.js
var $$splitComponentImporter = () => import("./junior-courses-rpTYdKKd.mjs");
var Route = createFileRoute("/junior-courses")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	validateSearch: (search) => {
		return { eagleViewId: search.eagleViewId };
	}
});
//#endregion
export { Route as t };
