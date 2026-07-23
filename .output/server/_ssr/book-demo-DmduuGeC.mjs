import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { L as CircleCheck, Q as ArrowLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/book-demo-DmduuGeC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BookDemoComponent() {
	const [selectedDate, setSelectedDate] = (0, import_react.useState)("");
	const [selectedTime, setSelectedTime] = (0, import_react.useState)("");
	const [confirmed, setConfirmed] = (0, import_react.useState)(false);
	const upcomingDates = Array.from({ length: 8 }).map((_, i) => {
		const d = /* @__PURE__ */ new Date();
		d.setDate(d.getDate() + i + 1);
		return {
			value: d.toISOString().split("T")[0],
			label: d.toLocaleDateString("en-US", {
				weekday: "short",
				month: "short",
				day: "numeric"
			})
		};
	});
	const timeSlots = [
		"10:00 AM",
		"11:30 AM",
		"01:00 PM",
		"03:30 PM",
		"05:00 PM",
		"06:30 PM"
	];
	if (confirmed) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-20 h-20 bg-accent rounded-full flex items-center justify-center mb-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-10 h-10 text-primary-deep" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl font-black text-primary-deep mb-4",
				children: "Demo Confirmed!"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-muted-foreground max-w-md mb-8",
				children: [
					"We've successfully scheduled your demo class for ",
					new Date(selectedDate).toLocaleDateString(),
					" at ",
					selectedTime,
					". We'll send you an email with the joining details shortly."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => window.location.href = "/",
				className: "inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-8 text-sm font-bold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5",
				children: "Return to Home"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background pb-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "bg-white border-b border-border sticky top-0 z-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-3xl mx-auto px-4 h-16 flex items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => window.history.back(),
					className: "flex items-center gap-2 text-sm font-bold text-primary-deep hover:text-primary transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" }), " Back"]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "max-w-3xl mx-auto px-4 pt-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center mb-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl sm:text-4xl font-black text-primary-deep mb-3",
					children: "Select Date & Time"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground",
					children: "Choose a convenient slot for your 45-minute interactive demo session."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-3xl p-6 sm:p-10 shadow-soft border border-border",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-primary-deep mb-4",
							children: "1. Select a Date"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
							children: upcomingDates.map((date) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelectedDate(date.value),
								className: `py-3 px-2 rounded-xl text-sm font-bold border transition-all ${selectedDate === date.value ? "bg-primary text-white border-primary shadow-soft" : "bg-transparent text-primary-deep border-border hover:border-primary/40 hover:bg-primary-soft"}`,
								children: date.label
							}, date.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-primary-deep mb-4",
							children: "2. Select a Time"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
							children: timeSlots.map((time) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelectedTime(time),
								className: `py-3 px-2 rounded-xl text-sm font-bold border transition-all ${selectedTime === time ? "bg-primary text-white border-primary shadow-soft" : "bg-transparent text-primary-deep border-border hover:border-primary/40 hover:bg-primary-soft"}`,
								children: time
							}, time))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-6 border-t border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							disabled: !selectedDate || !selectedTime,
							onClick: () => setConfirmed(true),
							className: "w-full inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-accent px-8 text-base font-bold text-primary-deep shadow-yellow transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none",
							children: "Confirm demo class"
						})
					})
				]
			})]
		})]
	});
}
//#endregion
export { BookDemoComponent as component };
