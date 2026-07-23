import { f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/teacher-dashboard-D4WJPMIF.js
var $$splitComponentImporter = () => import("./teacher-dashboard-BT_9hNdK.mjs");
var Route = createFileRoute("/teacher-dashboard")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	validateSearch: (search) => {
		return { eagleViewName: search.eagleViewName };
	}
});
//#endregion
export { Route as t };
