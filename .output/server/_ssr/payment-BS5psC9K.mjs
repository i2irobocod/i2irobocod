import { f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/payment-BS5psC9K.js
var $$splitComponentImporter = () => import("./payment-By8p51w9.mjs");
var Route = createFileRoute("/payment")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	validateSearch: (search) => {
		return {
			course: search.course || "Unknown Course",
			plan: search.plan || "1-on-1 Mentoring",
			type: search.type || "junior",
			amount: search.amount || "$0.00",
			eagleViewId: search.eagleViewId
		};
	}
});
//#endregion
export { Route as t };
