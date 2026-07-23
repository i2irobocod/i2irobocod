import { f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/senior-courses-CncGgm3J.js
var $$splitComponentImporter = () => import("./senior-courses-CJEidG9w.mjs");
var Route = createFileRoute("/senior-courses")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	validateSearch: (search) => {
		return { eagleViewId: search.eagleViewId };
	}
});
//#endregion
export { Route as t };
