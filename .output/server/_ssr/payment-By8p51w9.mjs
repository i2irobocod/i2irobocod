import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { L as CircleCheck, Q as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Route } from "./payment-BS5psC9K.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/payment-By8p51w9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PaymentPage() {
	const { course, plan, type, amount, eagleViewId } = Route.useSearch();
	const navigate = useNavigate();
	const [isProcessing, setIsProcessing] = (0, import_react.useState)(false);
	const [isSuccess, setIsSuccess] = (0, import_react.useState)(false);
	const handleEnroll = () => {
		setIsProcessing(true);
		setTimeout(() => {
			const existing = localStorage.getItem("enrolledCourses");
			const enrolled = existing ? JSON.parse(existing) : [];
			let userId;
			if (eagleViewId) userId = eagleViewId;
			else {
				const userStr = localStorage.getItem("currentUser");
				userId = (userStr ? JSON.parse(userStr) : { id: "ST000" }).id;
			}
			if (!enrolled.find((e) => e.name === course && e.studentId === userId)) {
				enrolled.push({
					studentId: userId,
					name: course,
					plan,
					type,
					enrolledAt: (/* @__PURE__ */ new Date()).toISOString(),
					assignedTeacher: null
				});
				localStorage.setItem("enrolledCourses", JSON.stringify(enrolled));
			}
			setIsSuccess(true);
			setTimeout(() => {
				navigate({
					to: "/student-dashboard",
					search: {
						tab: "ongoing",
						eagleViewId
					}
				});
			}, 2e3);
		}, 1500);
	};
	if (isSuccess) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen flex-col items-center justify-center bg-primary-soft/40 p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center rounded-3xl border border-border bg-white p-12 text-center shadow-lift",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mb-4 h-16 w-16 text-green-500" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-2 text-3xl font-black text-primary-deep",
					children: "Payment Successful!"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-muted-foreground",
					children: [
						"You are now enrolled in ",
						course,
						". Redirecting..."
					]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-primary-soft/40 p-4 sm:p-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => window.history.back(),
					className: "inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-primary/20 bg-white px-4 text-sm font-bold text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" }), " Back"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-black text-primary-deep",
					children: "Checkout"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-white p-8 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-6 text-xl font-bold text-primary-deep",
						children: "Order Summary"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between border-b border-border pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-muted-foreground",
									children: "Course"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-primary-deep",
									children: course
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between border-b border-border pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-muted-foreground",
									children: "Learning Plan"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-primary-deep",
									children: plan
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between pb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-muted-foreground",
									children: "Total (Demo)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-2xl font-black text-primary",
									children: amount
								})]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-white p-8 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-6 text-xl font-bold text-primary-deep",
							children: "Payment Details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-2 block text-sm font-medium text-muted-foreground",
								children: "Card Number"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								disabled: true,
								value: "**** **** **** 4242",
								className: "w-full rounded-xl border border-border bg-muted/50 p-3 text-primary-deep opacity-70"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-medium text-muted-foreground",
									children: "Expiry"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									disabled: true,
									value: "12/26",
									className: "w-full rounded-xl border border-border bg-muted/50 p-3 text-primary-deep opacity-70"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-medium text-muted-foreground",
									children: "CVC"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									disabled: true,
									value: "***",
									className: "w-full rounded-xl border border-border bg-muted/50 p-3 text-primary-deep opacity-70"
								})] })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleEnroll,
							disabled: isProcessing,
							className: "mt-8 inline-flex h-14 w-full items-center justify-center rounded-2xl bg-accent font-bold text-accent-foreground shadow-yellow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0",
							children: isProcessing ? "Processing..." : "Complete Enrollment"
						})
					]
				})]
			})]
		})
	});
}
//#endregion
export { PaymentPage as component };
