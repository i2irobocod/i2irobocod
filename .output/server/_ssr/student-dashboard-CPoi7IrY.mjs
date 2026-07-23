import { f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/student-dashboard-CPoi7IrY.js
var $$splitComponentImporter = () => import("./student-dashboard-sChcCySQ.mjs");
var Route = createFileRoute("/student-dashboard")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	validateSearch: (search) => {
		return {
			tab: search.tab,
			eagleViewId: search.eagleViewId
		};
	}
});
//#endregion
export { Route as t };
