import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as useNavigate, h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { J as Bot, N as CodeXml, Q as ArrowLeft, Y as BookOpen, _ as Microscope, h as Palette, j as Earth, k as FlaskConical, l as Stethoscope, t as X } from "../_libs/lucide-react.mjs";
import { t as Route } from "./senior-courses-CncGgm3J.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/senior-courses-CJEidG9w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EnrollmentModal({ isOpen, onClose, courseName, courseType, eagleViewId, has1on1 = true, hasBatch = true, hasRecorded = true }) {
	const navigate = useNavigate();
	if (!isOpen) return null;
	const handlePlanSelect = (plan) => {
		navigate({
			to: "/payment",
			search: {
				course: courseName,
				plan,
				type: courseType,
				amount: "$0.00",
				eagleViewId
			}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md rounded-3xl border border-border bg-white p-8 shadow-lift",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-primary-deep transition-all hover:-translate-y-0.5 hover:bg-primary-soft",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "mb-2 text-2xl font-black text-primary-deep",
					children: ["Enroll in ", courseName]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-6 text-sm text-muted-foreground",
					children: "Choose how you want to learn."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						has1on1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => handlePlanSelect("1-on-1 Mentoring"),
							className: "flex w-full items-center justify-between rounded-2xl border border-border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold text-primary-deep",
								children: "1-on-1 Mentoring"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm text-muted-foreground",
								children: "Personalized attention and flexible schedule."
							})] })
						}),
						hasBatch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => handlePlanSelect("Batch Mentoring"),
							className: "flex w-full items-center justify-between rounded-2xl border border-border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold text-primary-deep",
								children: "Batch Mentoring"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm text-muted-foreground",
								children: "Learn in a small group of up to 10 students."
							})] })
						}),
						hasRecorded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => handlePlanSelect("Recorded Classes"),
							className: "flex w-full items-center justify-between rounded-2xl border border-border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold text-primary-deep",
								children: "Recorded Classes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm text-muted-foreground",
								children: "Learn at your own pace with recorded sessions."
							})] })
						}),
						!has1on1 && !hasBatch && !hasRecorded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-center text-sm text-muted-foreground p-4",
							children: "No enrollment plans available currently."
						})
					]
				})
			]
		})
	});
}
function SeniorCourses() {
	const search = Route.useSearch();
	const [selectedCourse, setSelectedCourse] = (0, import_react.useState)(null);
	const [activeTab, setActiveTab] = (0, import_react.useState)("available");
	const [enrolledCourses, setEnrolledCourses] = (0, import_react.useState)([]);
	const [courses, setCourses] = (0, import_react.useState)([
		{
			icon: BookOpen,
			label: "JEE Mains & Advanced",
			desc: "Comprehensive prep for engineering."
		},
		{
			icon: FlaskConical,
			label: "Physics & Chem",
			desc: "In-depth science for high schoolers."
		},
		{
			icon: CodeXml,
			label: "Python & Web",
			desc: "Learn to build modern software."
		},
		{
			icon: Earth,
			label: "Foreign Languages",
			desc: "Master new languages fluently."
		},
		{
			icon: Stethoscope,
			label: "NEET",
			desc: "Develop logical reasoning skills."
		},
		{
			icon: Microscope,
			label: "STEM Classes",
			desc: "Advanced science and math."
		},
		{
			icon: Palette,
			label: "Product Designing",
			desc: "Learn UI/UX and product design."
		},
		{
			icon: Bot,
			label: "AI & Robotics",
			desc: "Build intelligent robots and systems."
		}
	]);
	(0, import_react.useEffect)(() => {
		const adminCoursesStr = localStorage.getItem("adminCourses");
		if (adminCoursesStr) {
			const customSenior = JSON.parse(adminCoursesStr).filter((c) => c.type === "senior").map((c) => ({
				icon: BookOpen,
				label: c.name,
				desc: "Senior Course",
				imageUrl: c.thumbnail,
				has1on1: c.has1on1,
				hasBatch: c.hasBatch,
				hasRecorded: c.hasRecorded
			}));
			setCourses((prev) => {
				const merged = [...[
					{
						icon: BookOpen,
						label: "JEE Mains & Advanced",
						desc: "Comprehensive prep for engineering."
					},
					{
						icon: FlaskConical,
						label: "Physics & Chem",
						desc: "In-depth science for high schoolers."
					},
					{
						icon: CodeXml,
						label: "Python & Web",
						desc: "Learn to build modern software."
					},
					{
						icon: Earth,
						label: "Foreign Languages",
						desc: "Master new languages fluently."
					},
					{
						icon: Stethoscope,
						label: "NEET",
						desc: "Develop logical reasoning skills."
					},
					{
						icon: Microscope,
						label: "STEM Classes",
						desc: "Advanced science and math."
					},
					{
						icon: Palette,
						label: "Product Designing",
						desc: "Learn UI/UX and product design."
					},
					{
						icon: Bot,
						label: "AI & Robotics",
						desc: "Build intelligent robots and systems."
					}
				]];
				customSenior.forEach((custom) => {
					if (!merged.find((m) => m.label === custom.label)) merged.push(custom);
				});
				return merged;
			});
		}
	}, [activeTab, search.eagleViewId]);
	(0, import_react.useEffect)(() => {
		const existing = localStorage.getItem("enrolledCourses");
		if (existing) {
			const parsed = JSON.parse(existing);
			let userId;
			if (search.eagleViewId) userId = search.eagleViewId;
			else {
				const userStr = localStorage.getItem("currentUser");
				userId = (userStr ? JSON.parse(userStr) : null)?.id;
			}
			setEnrolledCourses(parsed.filter((c) => c.type === "senior" && c.studentId === userId));
		} else setEnrolledCourses([]);
	}, [activeTab, search.eagleViewId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-primary-soft/40 p-4 text-foreground sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/student-dashboard",
						search: {
							tab: "options",
							eagleViewId: search.eagleViewId
						},
						className: "inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-primary/20 bg-white px-4 text-sm font-bold text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" }), " Back to My Profile"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-black text-primary-deep",
						children: "Senior Courses (12–16)"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex rounded-2xl border border-border bg-white p-1 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setActiveTab("available"),
						className: `px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === "available" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:bg-primary-soft hover:text-primary-deep"}`,
						children: "Available Courses"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setActiveTab("enrolled"),
						className: `px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === "enrolled" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:bg-primary-soft hover:text-primary-deep"}`,
						children: "Enrolled Courses"
					})]
				})]
			}),
			activeTab === "available" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-7xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
					children: courses.map((c) => {
						const isEnrolled = enrolledCourses.some((enrolled) => enrolled.name === c.label);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "group flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-soft transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lift",
							children: [c.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-40 w-full overflow-hidden bg-slate-100",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: c.imageUrl,
									alt: c.label,
									className: "h-full w-full object-cover transition-transform group-hover:scale-105"
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-40 w-full items-center justify-center bg-accent-soft text-primary transition-colors group-hover:bg-accent",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(c.icon, {
									className: "h-16 w-16",
									strokeWidth: 2
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-1 flex-col items-center justify-between p-6 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xl font-bold text-primary-deep",
									children: c.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted-foreground line-clamp-2",
									children: c.desc
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => !isEnrolled && setSelectedCourse({
										name: c.label,
										has1on1: c.has1on1,
										hasBatch: c.hasBatch,
										hasRecorded: c.hasRecorded
									}),
									disabled: isEnrolled,
									className: `mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl font-bold transition-all duration-200 ${isEnrolled ? "bg-muted text-muted-foreground cursor-not-allowed hover:translate-y-0" : "bg-accent text-accent-foreground shadow-yellow hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"}`,
									children: isEnrolled ? "Already Enrolled" : "Enroll"
								})]
							})]
						}, c.label);
					})
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-7xl",
				children: enrolledCourses.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
					children: enrolledCourses.map((c, i) => {
						const courseDef = courses.find((def) => def.label === c.name);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-soft",
							children: [courseDef?.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-40 w-full overflow-hidden bg-slate-100",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: courseDef.imageUrl,
									alt: c.name,
									className: "h-full w-full object-cover"
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-40 w-full items-center justify-center bg-green-100 text-green-600",
								children: courseDef ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(courseDef.icon, {
									className: "h-16 w-16",
									strokeWidth: 2
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
									className: "h-16 w-16",
									strokeWidth: 2
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-1 flex-col items-center justify-center p-6 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xl font-bold text-primary-deep",
										children: c.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm font-medium text-primary",
										children: c.plan
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: ["Enrolled on ", new Date(c.enrolledAt).toLocaleDateString()]
									})
								]
							})]
						}, i);
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-white p-12 text-center shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-2xl font-black text-primary-deep",
							children: "No Enrolled Courses"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: "You haven't enrolled in any courses yet. Browse the available courses to get started!"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("available"),
							className: "mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-accent px-8 font-bold text-accent-foreground shadow-yellow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105",
							children: "Browse Courses"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnrollmentModal, {
				isOpen: selectedCourse !== null,
				onClose: () => setSelectedCourse(null),
				courseName: selectedCourse?.name || "",
				courseType: "senior",
				eagleViewId: search.eagleViewId,
				has1on1: selectedCourse?.has1on1,
				hasBatch: selectedCourse?.hasBatch,
				hasRecorded: selectedCourse?.hasRecorded
			})
		]
	});
}
//#endregion
export { SeniorCourses as component };
