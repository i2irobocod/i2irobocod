import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { P as Clock, Q as ArrowLeft, U as Calendar, r as Users } from "../_libs/lucide-react.mjs";
import { t as Route } from "./teacher-dashboard-D4WJPMIF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/teacher-dashboard-BT_9hNdK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TeacherDashboard() {
	const navigate = useNavigate();
	const [assignedCourses, setAssignedCourses] = (0, import_react.useState)([]);
	const [teacherName, setTeacherName] = (0, import_react.useState)("");
	const [students, setStudents] = (0, import_react.useState)([]);
	const [greeting, setGreeting] = (0, import_react.useState)("");
	const [quote, setQuote] = (0, import_react.useState)("");
	const search = Route.useSearch();
	(0, import_react.useEffect)(() => {
		if (search.eagleViewName) setTeacherName(search.eagleViewName);
		else {
			const userStr = localStorage.getItem("currentUser");
			if (userStr) {
				const user = JSON.parse(userStr);
				if (user.role !== "teacher") navigate({ to: "/login" });
				else setTeacherName(user.name);
			} else navigate({ to: "/login" });
		}
		const savedStudents = localStorage.getItem("students");
		if (savedStudents) setStudents(JSON.parse(savedStudents));
		const hour = (/* @__PURE__ */ new Date()).getHours();
		let nameToUse = search.eagleViewName || "Teacher";
		if (!nameToUse) {
			const userStr = localStorage.getItem("currentUser");
			if (userStr) try {
				nameToUse = JSON.parse(userStr).name;
			} catch (e) {}
		}
		if (hour >= 5 && hour < 12) setGreeting(`Good morning, ${nameToUse}!`);
		else if (hour >= 12 && hour < 17) setGreeting(`Good afternoon, ${nameToUse}!`);
		else if (hour >= 17 && hour < 21) setGreeting(`Good evening, ${nameToUse}!`);
		else setGreeting(`Hello ${nameToUse}, burning the midnight oil!`);
		const teacherQuotes = [
			"The art of teaching is the art of assisting discovery.",
			"Education is not the filling of a pail, but the lighting of a fire.",
			"Teaching is the greatest act of optimism.",
			"A good teacher can inspire hope, ignite the imagination, and instill a love of learning.",
			"To teach is to touch a life forever."
		];
		setQuote(teacherQuotes[Math.floor(Math.random() * teacherQuotes.length)]);
	}, [navigate, search.eagleViewName]);
	(0, import_react.useEffect)(() => {
		if (teacherName) {
			const savedCourses = localStorage.getItem("enrolledCourses");
			if (savedCourses) {
				const parsed = JSON.parse(savedCourses);
				setAssignedCourses(parsed.filter((c) => c.assignedTeacher === teacherName));
			}
		}
	}, [teacherName]);
	const meetings = [
		{
			time: "10:00 AM",
			course: "Fun Math",
			student: "ST001"
		},
		{
			time: "01:30 PM",
			course: "Physics & Chem",
			student: "ST003"
		},
		{
			time: "04:00 PM",
			course: "Python & Web",
			student: "ST004"
		}
	];
	const getStudentName = (id) => {
		const student = students.find((s) => s.id === id);
		return student ? student.name : "Unknown Student";
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-primary-soft/40 p-4 text-foreground sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							localStorage.removeItem("currentUser");
							navigate({ to: "/login" });
						},
						className: "inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-primary/20 bg-white px-4 text-sm font-bold text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" }), " Logout"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-black text-primary-deep",
						children: "Teacher Dashboard"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl bg-white px-4 py-2 font-bold text-primary-deep shadow-sm border border-border",
					children: teacherName
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl mb-8 rounded-3xl bg-[#DBF1FF] border-2 border-[#122A5E] p-8 shadow-soft",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-2 text-3xl font-black text-[#122A5E] md:text-4xl",
					children: greeting
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-lg text-[#122A5E]/80 italic md:text-xl",
					children: [
						"\"",
						quote,
						"\""
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl grid gap-8 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-2 space-y-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mb-6 text-2xl font-black text-primary-deep flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-6 w-6 text-primary" }), " My Students"]
						}), assignedCourses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border-2 border-dashed border-border p-12 text-center text-muted-foreground",
							children: "You have no students assigned to you yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-4",
							children: assignedCourses.map((course, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-between rounded-2xl border border-border bg-muted/30 p-5 transition-all hover:bg-primary-soft/50 hover:border-primary/30",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground font-black shadow-sm",
										children: course.studentId
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-lg font-bold text-primary-deep",
										children: getStudentName(course.studentId)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-sm font-medium text-muted-foreground",
										children: [
											course.name,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "opacity-60",
												children: [
													"(",
													course.plan,
													")"
												]
											})
										]
									})] })]
								})
							}, idx))
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "mb-6 text-xl font-black text-primary-deep flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-5 w-5 text-primary" }), " Schedule"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-6 rounded-2xl bg-primary-soft p-4 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-sm font-bold text-primary uppercase tracking-wider",
									children: "Today"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-3xl font-black text-primary-deep",
									children: (/* @__PURE__ */ new Date()).getDate()
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: meetings.map((meeting, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-4 relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-1.5 top-2 bottom-0 w-0.5 bg-border -z-10" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-primary shadow-sm" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 rounded-2xl border border-border bg-white p-4 shadow-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 text-xs font-bold text-primary mb-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }),
														" ",
														meeting.time
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-bold text-primary-deep",
													children: meeting.course
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-sm text-muted-foreground",
													children: ["with ", meeting.student]
												})
											]
										})
									]
								}, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "mt-6 w-full rounded-xl border border-dashed border-primary/50 bg-primary-soft/30 py-3 text-sm font-bold text-primary transition-all hover:bg-primary-soft",
								children: "+ Schedule Meeting"
							})
						]
					})
				})]
			})
		]
	});
}
//#endregion
export { TeacherDashboard as component };
