globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/.DS_Store": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"1804-/G5kliiphpp721rkMdUVvzWL518\"",
		"mtime": "2026-07-23T02:36:02.700Z",
		"size": 6148,
		"path": "../public/.DS_Store"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"4f95-3RXc3p2mhEAs1WBwaIvE0Y0uu0Y\"",
		"mtime": "2026-07-23T02:36:02.700Z",
		"size": 20373,
		"path": "../public/favicon.ico"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"1be-AiCfGrhVHK69y/GN/3tZ3Js587Y\"",
		"mtime": "2026-07-23T02:36:02.700Z",
		"size": 446,
		"path": "../public/favicon.svg"
	},
	"/assets/arrow-left-CIHsSa3h.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-QdefQs6Yoa7DuG/Pk8HEM2Ezi/g\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 165,
		"path": "../public/assets/arrow-left-CIHsSa3h.js"
	},
	"/assets/arrow-right-BHtQ8bCw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-lUQkGGXujToj3zhHKfXUZDagucA\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 165,
		"path": "../public/assets/arrow-right-BHtQ8bCw.js"
	},
	"/assets/admin-dashboard-CIKC8-1d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7507-lvDoOgl5jR3Eftd56gnX/iuNblk\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 29959,
		"path": "../public/assets/admin-dashboard-CIKC8-1d.js"
	},
	"/assets/chevron-down-CiKTZw_4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80-gzM1eaNtiCqr1WyU7N74TAu8fCc\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 128,
		"path": "../public/assets/chevron-down-CiKTZw_4.js"
	},
	"/assets/book-demo-C-TEvYz0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f53-XRaYvBMjKA332on/jbCZXSRwOKQ\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 3923,
		"path": "../public/assets/book-demo-C-TEvYz0.js"
	},
	"/assets/circle-play-CmNZtcbd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100-sbQlYkenziQqd5H+gqc0CEI3kWU\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 256,
		"path": "../public/assets/circle-play-CmNZtcbd.js"
	},
	"/assets/book-open-B2NTByrX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"117-aiGZJS6NbWpBNPjOgmQwGrS/3UE\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 279,
		"path": "../public/assets/book-open-B2NTByrX.js"
	},
	"/skillful-minds.png": {
		"type": "image/png",
		"etag": "\"44e03-/tp8WR1GPGv+m40sHJfKVj+idq0\"",
		"mtime": "2026-07-23T02:36:02.700Z",
		"size": 282115,
		"path": "../public/skillful-minds.png"
	},
	"/assets/createLucideIcon-D1l_1SOF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ab-F3EQxRYJYuc1MrD8S4TW53NhOFY\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 1195,
		"path": "../public/assets/createLucideIcon-D1l_1SOF.js"
	},
	"/assets/clock-BQ4xIXhd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a9-aTbEkRRhJXWNX9cyjSFL4fx4pIM\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 169,
		"path": "../public/assets/clock-BQ4xIXhd.js"
	},
	"/assets/code-xml-Br7BFZFT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d0-8WD025dxBD6TeHavYA1LzQ9Q5G4\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 208,
		"path": "../public/assets/code-xml-Br7BFZFT.js"
	},
	"/assets/circle-check-Dct4aH6y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-k30rbUgZjflJanDgWRLnJomT2FY\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 178,
		"path": "../public/assets/circle-check-Dct4aH6y.js"
	},
	"/assets/jsx-runtime-n5LQ9ujS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2157-x+FjD3p74bnIvIhkIVLOQLFM4M0\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 8535,
		"path": "../public/assets/jsx-runtime-n5LQ9ujS.js"
	},
	"/assets/junior-courses-43UX49cQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29d-u0LN46vG2tyD3rsup3BYS3r+Jcc\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 669,
		"path": "../public/assets/junior-courses-43UX49cQ.js"
	},
	"/assets/lazyRouteComponent-D7xza_S1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"137f-8y5+++pQsbROoJWvzjK7D4aWSHk\"",
		"mtime": "2026-07-23T02:36:02.200Z",
		"size": 4991,
		"path": "../public/assets/lazyRouteComponent-D7xza_S1.js"
	},
	"/assets/junior-courses-Bw5XDwOk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2366-lf9PifM3GoF0CIOXiVcb2+vyGnM\"",
		"mtime": "2026-07-23T02:36:02.199Z",
		"size": 9062,
		"path": "../public/assets/junior-courses-Bw5XDwOk.js"
	},
	"/assets/link-sqDcgx44.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6899-ZwgJ5DEo4o2Kj1jIQOK37R2HNDE\"",
		"mtime": "2026-07-23T02:36:02.200Z",
		"size": 26777,
		"path": "../public/assets/link-sqDcgx44.js"
	},
	"/assets/login-tvN70dAp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ed1-26rXbAEMzm6Gew4gVoXr42+u5c0\"",
		"mtime": "2026-07-23T02:36:02.200Z",
		"size": 7889,
		"path": "../public/assets/login-tvN70dAp.js"
	},
	"/assets/logo-cVEE8cF5.jpeg": {
		"type": "image/jpeg",
		"etag": "\"e515-5ZXbmPTzV8YO3enr3lIMipndBmM\"",
		"mtime": "2026-07-23T02:36:02.202Z",
		"size": 58645,
		"path": "../public/assets/logo-cVEE8cF5.jpeg"
	},
	"/assets/index-DSmYHcRm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ab2d-XIAOl8LMHqnwMzn+pt5rVQuZ+t8\"",
		"mtime": "2026-07-23T02:36:02.198Z",
		"size": 305965,
		"path": "../public/assets/index-DSmYHcRm.js"
	},
	"/assets/LineChart-J5Wez4bS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5c831-pW3K0mkm244cTGczsLVYUFdYLhM\"",
		"mtime": "2026-07-23T02:36:02.198Z",
		"size": 378929,
		"path": "../public/assets/LineChart-J5Wez4bS.js"
	},
	"/assets/mentor-avatar-C_5KaUH0.jpg": {
		"type": "image/jpeg",
		"etag": "\"409f6-qSuebQSCpkRPOnSZ6bPj61uiEQM\"",
		"mtime": "2026-07-23T02:36:02.202Z",
		"size": 264694,
		"path": "../public/assets/mentor-avatar-C_5KaUH0.jpg"
	},
	"/assets/payment-CNVu_Xdz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a7-vRkMlcOmEuRnxTi+J1SorTYajBo\"",
		"mtime": "2026-07-23T02:36:02.200Z",
		"size": 679,
		"path": "../public/assets/payment-CNVu_Xdz.js"
	},
	"/assets/payment-CANhWViP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"128c-oCTnvLr2+0Lrjx9EJMkP/BqrZNU\"",
		"mtime": "2026-07-23T02:36:02.200Z",
		"size": 4748,
		"path": "../public/assets/payment-CANhWViP.js"
	},
	"/assets/result-1-KKE8ic-8.jpg": {
		"type": "image/jpeg",
		"etag": "\"10a35-KVVLflduObCONDLq1SvZ/JI9na8\"",
		"mtime": "2026-07-23T02:36:02.204Z",
		"size": 68149,
		"path": "../public/assets/result-1-KKE8ic-8.jpg"
	},
	"/assets/result-2-FD4a-T6S.jpg": {
		"type": "image/jpeg",
		"etag": "\"fe84-bTSW1yBfoJ0lmcdb8i2zppafnro\"",
		"mtime": "2026-07-23T02:36:02.204Z",
		"size": 65156,
		"path": "../public/assets/result-2-FD4a-T6S.jpg"
	},
	"/assets/result-3-DNt9MC0S.jpg": {
		"type": "image/jpeg",
		"etag": "\"11db9-gUuscOuBoIGN1h4hN/3eYOgowGM\"",
		"mtime": "2026-07-23T02:36:02.205Z",
		"size": 73145,
		"path": "../public/assets/result-3-DNt9MC0S.jpg"
	},
	"/assets/result-4-OM_2eSpi.jpg": {
		"type": "image/jpeg",
		"etag": "\"127da-QFf5YQ+b4PS4ppNzm52LVbcZhtI\"",
		"mtime": "2026-07-23T02:36:02.206Z",
		"size": 75738,
		"path": "../public/assets/result-4-OM_2eSpi.jpg"
	},
	"/assets/routes-Cyvna_GX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e55a-65bd1IZ9B5/g1a6usonOogzkGhc\"",
		"mtime": "2026-07-23T02:36:02.200Z",
		"size": 58714,
		"path": "../public/assets/routes-Cyvna_GX.js"
	},
	"/assets/senior-courses-5_alTa25.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c0-ePZOhvo+CpRru0ZOsN5xhFSf5nE\"",
		"mtime": "2026-07-23T02:36:02.200Z",
		"size": 704,
		"path": "../public/assets/senior-courses-5_alTa25.js"
	},
	"/assets/stethoscope-D9g3VOBB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7b6-sOmGyRJZWyxJqmyFDvuMXAQyPe0\"",
		"mtime": "2026-07-23T02:36:02.200Z",
		"size": 1974,
		"path": "../public/assets/stethoscope-D9g3VOBB.js"
	},
	"/assets/senior-courses-CYE29ko-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2772-wFpPblb64+QSdvXcGCTBxpFglbY\"",
		"mtime": "2026-07-23T02:36:02.200Z",
		"size": 10098,
		"path": "../public/assets/senior-courses-CYE29ko-.js"
	},
	"/assets/supabase-DmL8yOWd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31e9b-ZAK1by10Im1Bkrv+Ory+BPpq+WU\"",
		"mtime": "2026-07-23T02:36:02.201Z",
		"size": 204443,
		"path": "../public/assets/supabase-DmL8yOWd.js"
	},
	"/assets/student-dashboard-C1TQJJR8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33e-fZUyME6/TArE4Bq/YpLuG9eAW7E\"",
		"mtime": "2026-07-23T02:36:02.201Z",
		"size": 830,
		"path": "../public/assets/student-dashboard-C1TQJJR8.js"
	},
	"/assets/teacher-dashboard-BkvLezim.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1752-rTXpXHpVjKCwmN2YLK/dL0itSs8\"",
		"mtime": "2026-07-23T02:36:02.202Z",
		"size": 5970,
		"path": "../public/assets/teacher-dashboard-BkvLezim.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-07-23T02:36:02.200Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/styles-D7yrrFhr.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1ae17-Q0LYju9+oH3OxqP79z5zy19cuj0\"",
		"mtime": "2026-07-23T02:36:02.206Z",
		"size": 110103,
		"path": "../public/assets/styles-D7yrrFhr.css"
	},
	"/assets/testimonial-2-DV8YlCpN.jpg": {
		"type": "image/jpeg",
		"etag": "\"5add-8TtfdrhGnpqfktRz10GPi9Z7qkk\"",
		"mtime": "2026-07-23T02:36:02.206Z",
		"size": 23261,
		"path": "../public/assets/testimonial-2-DV8YlCpN.jpg"
	},
	"/assets/testimonial-1-ChfebQ7V.jpg": {
		"type": "image/jpeg",
		"etag": "\"805a-Z82n+TXGNDK58ltJFZV5T8+a+8M\"",
		"mtime": "2026-07-23T02:36:02.206Z",
		"size": 32858,
		"path": "../public/assets/testimonial-1-ChfebQ7V.jpg"
	},
	"/assets/testimonial-3-CBYTTY4X.jpg": {
		"type": "image/jpeg",
		"etag": "\"779d-VC9r40IrKdYTf9RGf62lK8s2CSw\"",
		"mtime": "2026-07-23T02:36:02.206Z",
		"size": 30621,
		"path": "../public/assets/testimonial-3-CBYTTY4X.jpg"
	},
	"/assets/users-CNRiQ2RA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fe-zaNnZeNFxqalKTvhiwRRKpfabPg\"",
		"mtime": "2026-07-23T02:36:02.202Z",
		"size": 510,
		"path": "../public/assets/users-CNRiQ2RA.js"
	},
	"/assets/useNavigate-SIVatQXw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fe-+4jEEynNp2O1WD5n5lHX6m578fE\"",
		"mtime": "2026-07-23T02:36:02.202Z",
		"size": 254,
		"path": "../public/assets/useNavigate-SIVatQXw.js"
	},
	"/assets/teacher-dashboard-D42NZlB6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26e-25xDUQB8xDNxQRwsBWhB3o7UYCs\"",
		"mtime": "2026-07-23T02:36:02.202Z",
		"size": 622,
		"path": "../public/assets/teacher-dashboard-D42NZlB6.js"
	},
	"/assets/x-BtLDotfK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-gI6fcieiNWtKGZ1Cjgdw4Y1hjSY\"",
		"mtime": "2026-07-23T02:36:02.202Z",
		"size": 154,
		"path": "../public/assets/x-BtLDotfK.js"
	},
	"/assets/pop-up-clean-DiKk-iBe.png": {
		"type": "image/png",
		"etag": "\"1efbfa-7dDg6gPor0adxNEc7zPjPh/70MA\"",
		"mtime": "2026-07-23T02:36:02.203Z",
		"size": 2030586,
		"path": "../public/assets/pop-up-clean-DiKk-iBe.png"
	},
	"/assets/student-dashboard-BcOl0AvW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"85900b-bTjXPtBZ6jG1Pk2OF+UcY+qsW2E\"",
		"mtime": "2026-07-23T02:36:02.201Z",
		"size": 8753163,
		"path": "../public/assets/student-dashboard-BcOl0AvW.js"
	},
	"/assets/video_gwr_video_mvp-CtVioLuR.mp4": {
		"type": "video/mp4",
		"etag": "\"c58da1-DkoWv95HjCD26F2H2Uz7y5LSES0\"",
		"mtime": "2026-07-23T02:36:02.208Z",
		"size": 12946849,
		"path": "../public/assets/video_gwr_video_mvp-CtVioLuR.mp4"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_rsNDue = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_rsNDue
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
