import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as useNavigate, h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Q as ArrowLeft, Z as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./supabase-hpQTVRPS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DxPebiBk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PrimaryButton({ children, className = "", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: `inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-accent font-bold text-accent-foreground shadow-yellow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40 px-6 text-sm ${className}`,
		...props,
		children
	});
}
var MOCK_STUDENTS = [
	{
		id: "ST001",
		name: "Student 1",
		email: "st1@example.com",
		age: 10,
		type: "junior"
	},
	{
		id: "ST002",
		name: "Student 2",
		email: "st2@example.com",
		age: 11,
		type: "junior"
	},
	{
		id: "ST003",
		name: "Student 3",
		email: "st3@example.com",
		age: 14,
		type: "senior"
	},
	{
		id: "ST004",
		name: "Student 4",
		email: "st4@example.com",
		age: 15,
		type: "senior"
	},
	{
		id: "ST005",
		name: "Student 5",
		email: "st5@example.com",
		age: 16,
		type: "senior"
	}
];
function Login() {
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)("");
	const handleEmailLogin = async (e) => {
		e.preventDefault();
		setLoading(true);
		setErrorMsg("");
		try {
			const { data, error } = await supabase.auth.signInWithPassword({
				email,
				password
			});
			if (error) throw error;
			navigate({
				to: "/student-dashboard",
				search: {
					tab: "ongoing",
					eagleViewId: void 0
				}
			});
		} catch (error) {
			console.error("Email login failed", error);
			setErrorMsg(error.message || "Failed to sign in");
		} finally {
			setLoading(false);
		}
	};
	const handleGoogleLogin = async () => {
		try {
			const { data, error } = await supabase.auth.signInWithOAuth({
				provider: "google",
				options: { redirectTo: `${window.location.origin}/student-dashboard` }
			});
			if (error) throw error;
		} catch (error) {
			console.error("Google login failed", error);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex min-h-screen items-center justify-center bg-primary-soft/40 p-4 text-foreground sm:p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute left-4 top-4 sm:left-8 sm:top-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-primary/20 bg-white px-4 text-sm font-bold text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" }), " Back to home"]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-8 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "inline-flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-10 w-10 place-items-center rounded-xl bg-primary text-lg font-black text-primary-foreground shadow-soft",
						children: "i2i"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xl font-black tracking-tight text-primary-deep",
						children: ["i2i ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent-foreground/70",
							children: "Online"
						})]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border border-border bg-white p-8 shadow-lift sm:p-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 text-3xl font-black text-primary-deep sm:text-4xl",
							children: "Log In"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: "Enter your details to access your dashboard."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-8 space-y-5",
						onSubmit: handleEmailLogin,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1.5 block text-sm font-bold text-primary-deep",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "email",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								placeholder: "you@example.com",
								required: true,
								className: "w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-primary-deep transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-1.5 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-sm font-bold text-primary-deep",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#",
									className: "text-xs font-bold text-primary hover:underline",
									children: "Forgot password?"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "password",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								placeholder: "••••••••",
								required: true,
								className: "w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-primary-deep transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
							})] }),
							errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm text-red-500 text-center font-medium",
								children: errorMsg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PrimaryButton, {
								type: "submit",
								className: "w-full",
								disabled: loading,
								children: [
									loading ? "Signing In..." : "Sign In",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-5 w-5" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 flex items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-full border-t border-border" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative flex justify-center text-xs uppercase",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "bg-white px-2 font-bold text-muted-foreground",
										children: "or continue with email"
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleGoogleLogin,
								className: "w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-border bg-white px-6 text-base font-medium text-primary-deep shadow-sm transition-all hover:-translate-y-0.5 hover:bg-gray-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									className: "h-5 w-5",
									viewBox: "0 0 24 24",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
											fill: "#4285F4"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
											fill: "#34A853"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
											fill: "#FBBC05"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
											fill: "#EA4335"
										})
									]
								}), "Continue with Google"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative py-2 mt-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 flex items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-full border-t border-border" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative flex justify-center text-xs uppercase",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "bg-white px-2 font-bold text-muted-foreground",
										children: "Demo Fallback Login"
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
								children: [
									"Admin",
									"Writer",
									"Teacher 1",
									"Teacher 2",
									"Student 1",
									"Student 2",
									"Student 3",
									"Student 4"
								].map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										if (!localStorage.getItem("students")) localStorage.setItem("students", JSON.stringify(MOCK_STUDENTS));
										if (role === "Admin") {
											localStorage.setItem("currentUser", JSON.stringify({ role: "admin" }));
											navigate({ to: "/admin-dashboard" });
										} else if (role === "Writer") {
											localStorage.setItem("currentUser", JSON.stringify({ role: "writer" }));
											navigate({ to: "/admin-dashboard" });
										} else if (role.startsWith("Teacher")) {
											localStorage.setItem("currentUser", JSON.stringify({
												role: "teacher",
												name: role
											}));
											navigate({
												to: "/teacher-dashboard",
												search: { eagleViewName: void 0 }
											});
										} else if (role.startsWith("Student")) {
											const student = MOCK_STUDENTS.find((s) => s.name === role);
											if (student) {
												localStorage.setItem("currentUser", JSON.stringify({
													role: "student",
													id: student.id,
													name: student.name,
													type: student.type
												}));
												navigate({
													to: "/student-dashboard",
													search: {
														tab: "ongoing",
														eagleViewId: void 0
													}
												});
											}
										}
									},
									className: "inline-flex h-10 items-center justify-center rounded-xl border border-border bg-white px-2 text-xs font-bold text-primary transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft",
									children: role
								}, role))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-8 text-center text-sm text-muted-foreground",
						children: [
							"Don't have an account?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#",
								className: "font-bold text-primary hover:underline",
								children: "Sign up"
							})
						]
					})
				]
			})]
		})]
	});
}
//#endregion
export { Login as component };
