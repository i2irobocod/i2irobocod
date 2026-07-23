import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Eye, B as ChevronDown, O as GraduationCap, Q as ArrowLeft, Y as BookOpen, c as Trash2, f as Settings, i as User, m as Presentation, o as UserCheck, p as Search, s as TrendingUp, t as X } from "../_libs/lucide-react.mjs";
import { a as CartesianGrid, i as Line, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as LineChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-dashboard-UKh5lXMH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminDashboard() {
	const navigate = useNavigate();
	const [students, setStudents] = (0, import_react.useState)([]);
	const [enrolledCourses, setEnrolledCourses] = (0, import_react.useState)([]);
	const [isEagleViewOpen, setIsEagleViewOpen] = (0, import_react.useState)(false);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [managingStudentId, setManagingStudentId] = (0, import_react.useState)(null);
	const [viewingStudentId, setViewingStudentId] = (0, import_react.useState)(null);
	const [performanceStudentId, setPerformanceStudentId] = (0, import_react.useState)(null);
	const [activeTab, setActiveTab] = (0, import_react.useState)("students");
	const [courses, setCourses] = (0, import_react.useState)([]);
	const [currentUserRole, setCurrentUserRole] = (0, import_react.useState)(null);
	const [isEditingCourse, setIsEditingCourse] = (0, import_react.useState)(false);
	const [editingCourseData, setEditingCourseData] = (0, import_react.useState)(null);
	const [courseToDelete, setCourseToDelete] = (0, import_react.useState)(null);
	const [deleteConfirmationText, setDeleteConfirmationText] = (0, import_react.useState)("");
	const eagleViewRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		function handleClickOutside(event) {
			if (eagleViewRef.current && !eagleViewRef.current.contains(event.target)) setIsEagleViewOpen(false);
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);
	(0, import_react.useEffect)(() => {
		const userStr = localStorage.getItem("currentUser");
		if (userStr) {
			const user = JSON.parse(userStr);
			if (user.role !== "admin" && user.role !== "writer") navigate({ to: "/login" });
			else {
				setCurrentUserRole(user.role);
				if (user.role === "writer") setActiveTab("courses");
			}
		} else navigate({ to: "/login" });
		const savedStudents = localStorage.getItem("students");
		if (savedStudents) setStudents(JSON.parse(savedStudents));
		const savedCourses = localStorage.getItem("enrolledCourses");
		if (savedCourses) setEnrolledCourses(JSON.parse(savedCourses));
		const adminCourses = localStorage.getItem("adminCourses");
		if (adminCourses) setCourses(JSON.parse(adminCourses));
	}, [navigate]);
	const handleAssignTeacher = (studentId, courseName, teacher) => {
		const updated = enrolledCourses.map((c) => {
			if (c.studentId === studentId && c.name === courseName) return {
				...c,
				assignedTeacher: teacher
			};
			return c;
		});
		setEnrolledCourses(updated);
		localStorage.setItem("enrolledCourses", JSON.stringify(updated));
	};
	const handleUnenroll = (studentId, courseName) => {
		const updated = enrolledCourses.filter((c) => !(c.studentId === studentId && c.name === courseName));
		setEnrolledCourses(updated);
		localStorage.setItem("enrolledCourses", JSON.stringify(updated));
	};
	const handleImpersonateTeacher = (name) => {
		window.open(`/teacher-dashboard?eagleViewName=${encodeURIComponent(name)}`, "_blank");
	};
	const handleImpersonateStudent = (student) => {
		window.open(`/student-dashboard?tab=ongoing&eagleViewId=${student.id}`, "_blank");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-primary-soft/40 p-4 text-foreground sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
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
						children: "Admin Dashboard"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					ref: eagleViewRef,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setIsEagleViewOpen(!isEagleViewOpen),
						className: "inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-5 w-5" }),
							" Eagle View ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `h-4 w-4 transition-transform ${isEagleViewOpen ? "rotate-180" : ""}` })
						]
					}), isEagleViewOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute right-0 top-full mt-2 w-72 origin-top-right rounded-3xl border border-border bg-white p-2 shadow-2xl z-50",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mb-2 text-xs font-black uppercase tracking-widest text-muted-foreground",
									children: "Impersonate User"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-2 flex items-center gap-2 text-sm font-bold text-primary-deep",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presentation, { className: "h-4 w-4 text-accent" }), " Teachers"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1",
										children: ["Teacher 1", "Teacher 2"].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleImpersonateTeacher(t),
											className: "w-full rounded-xl px-4 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-primary-soft hover:text-primary-deep",
											children: t
										}, t))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 flex items-center gap-2 text-sm font-bold text-primary-deep",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4 text-accent" }), " Students"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1 max-h-48 overflow-y-auto pr-1",
									children: students.length > 0 ? students.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleImpersonateStudent(s),
										className: "flex w-full items-center justify-between rounded-xl px-4 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-primary-soft hover:text-primary-deep",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: s.type
										})]
									}, s.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "px-4 py-2 text-xs text-muted-foreground italic",
										children: "No students found"
									})
								})] })
							]
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl space-y-6",
				children: [
					currentUserRole === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex rounded-2xl border border-border bg-white p-1 shadow-soft w-fit mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("students"),
							className: `px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === "students" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:bg-primary-soft hover:text-primary-deep"}`,
							children: "Students"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("courses"),
							className: `px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === "courses" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:bg-primary-soft hover:text-primary-deep"}`,
							children: "Courses"
						})]
					}),
					activeTab === "students" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative max-w-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-5 w-5 text-slate-400" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: "Search students by name...",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								className: "w-full rounded-2xl border border-border bg-white py-3 pl-12 pr-4 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-hidden rounded-3xl border border-border bg-white shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left text-sm text-slate-600",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-slate-50 text-xs uppercase text-slate-400 border-b border-border",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-6 py-4 font-bold",
												children: "Student"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-6 py-4 font-bold",
												children: "Age & Level"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-6 py-4 font-bold",
												children: "Courses"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "px-6 py-4 font-bold text-right",
												children: "Actions"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
										className: "divide-y divide-border",
										children: [students.filter((s) => {
											const detailsStr = localStorage.getItem(`studentDetails_${s.id}`);
											return ((detailsStr ? JSON.parse(detailsStr) : null)?.name || s.name).toLowerCase().includes(searchQuery.toLowerCase()) || s.id.toLowerCase().includes(searchQuery.toLowerCase());
										}).map((student) => {
											const studentCourses = enrolledCourses.filter((c) => c.studentId === student.id);
											const detailsStr = localStorage.getItem(`studentDetails_${student.id}`);
											const displayName = (detailsStr ? JSON.parse(detailsStr) : null)?.name || student.name;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "hover:bg-slate-50 transition-colors",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-6 py-4",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-3",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary-deep flex-shrink-0",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-5 w-5" })
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "font-bold text-primary-deep",
																children: displayName
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "text-xs text-muted-foreground",
																children: ["Roll No: ", student.id]
															})] })]
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "px-6 py-4 whitespace-nowrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "font-medium",
															children: [student.age, " yrs"]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-xs text-muted-foreground capitalize",
															children: student.type
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "px-6 py-4",
														children: studentCourses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs italic text-slate-400",
															children: "No courses"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "flex flex-wrap gap-1",
															children: studentCourses.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700 border border-blue-100",
																children: c.name
															}, i))
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "px-6 py-4 text-right whitespace-nowrap space-x-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																onClick: () => setViewingStudentId(student.id),
																className: "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition-colors hover:border-primary/30 hover:bg-primary-soft hover:text-primary-deep",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-3.5 w-3.5" }), " View Profile"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																onClick: () => setPerformanceStudentId(student.id),
																className: "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-3.5 w-3.5" }), " Performance"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																onClick: () => setManagingStudentId(student.id),
																className: "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition-colors hover:border-primary/30 hover:bg-primary-soft hover:text-primary-deep",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "h-3.5 w-3.5" }), " Manage Courses"]
															})
														]
													})
												]
											}, student.id);
										}), students.filter((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											colSpan: 4,
											className: "px-6 py-12 text-center text-slate-500 italic",
											children: "No students found matching your search."
										}) })]
									})]
								})
							})
						})]
					}),
					activeTab === "courses" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-black text-primary-deep",
								children: "Course Management"
							}), currentUserRole === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setEditingCourseData({
										id: Date.now().toString(),
										name: "",
										thumbnail: "",
										type: "junior",
										has1on1: false,
										hasBatch: false,
										hasRecorded: false
									});
									setIsEditingCourse(true);
								},
								className: "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-accent px-4 font-bold text-accent-foreground shadow-yellow transition-all hover:-translate-y-0.5",
								children: "Create New Course"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
							children: [courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col rounded-3xl border border-border bg-white shadow-soft overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "h-40 w-full bg-slate-100 relative",
									children: [course.thumbnail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: course.thumbnail,
										alt: course.name,
										className: "h-full w-full object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-full w-full items-center justify-center bg-accent-soft text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-10 w-10" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold shadow-sm backdrop-blur-sm",
										children: course.type === "junior" ? "Junior" : "Senior"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xl font-bold text-primary-deep",
											children: course.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 flex flex-wrap gap-2",
											children: [
												course.has1on1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-md bg-blue-100 px-2 py-1 text-xs font-bold text-blue-700",
													children: "1-on-1"
												}),
												course.hasBatch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-md bg-green-100 px-2 py-1 text-xs font-bold text-green-700",
													children: "Batch"
												}),
												course.hasRecorded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-md bg-purple-100 px-2 py-1 text-xs font-bold text-purple-700",
													children: "Recorded"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-6 flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => {
													setEditingCourseData(course);
													setIsEditingCourse(true);
												},
												className: "flex-1 rounded-xl bg-primary-soft py-2 text-sm font-bold text-primary-deep transition-colors hover:bg-primary hover:text-white",
												children: "Edit"
											}), currentUserRole === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setCourseToDelete(course),
												className: "rounded-xl border-2 border-red-100 p-2 text-red-500 transition-colors hover:bg-red-50",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-5 w-5" })
											})]
										})
									]
								})]
							}, course.id)), courses.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-full rounded-3xl border border-dashed border-border p-12 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "mx-auto h-12 w-12 text-slate-300" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-4 text-lg font-bold text-slate-600",
										children: "No courses created yet"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-slate-500",
										children: "Admins can create courses here."
									})
								]
							})]
						})]
					})
				]
			}),
			isEditingCourse && editingCourseData && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-lg rounded-3xl border border-border bg-white p-8 shadow-lift",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-6 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-black text-primary-deep",
								children: editingCourseData.id === Date.now().toString() ? "Create Course" : "Edit Course"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setIsEditingCourse(false),
								className: "grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-primary-deep transition-all hover:bg-primary-soft",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-bold text-primary-deep",
									children: "Course Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editingCourseData.name,
									onChange: (e) => setEditingCourseData({
										...editingCourseData,
										name: e.target.value
									}),
									className: "w-full rounded-xl border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
									placeholder: "e.g. Skillful Minds"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-bold text-primary-deep",
									children: "Thumbnail Image URL"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editingCourseData.thumbnail,
									onChange: (e) => setEditingCourseData({
										...editingCourseData,
										thumbnail: e.target.value
									}),
									className: "w-full rounded-xl border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
									placeholder: "e.g. /skillful-minds.png or https://..."
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-2 block text-sm font-bold text-primary-deep",
									children: "Target Group"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: editingCourseData.type,
									onChange: (e) => setEditingCourseData({
										...editingCourseData,
										type: e.target.value
									}),
									className: "w-full rounded-xl border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "junior",
										children: "Junior Courses (6-11)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "senior",
										children: "Senior Courses (12-16)"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-sm font-bold text-primary-deep",
											children: "Enabled Formats"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: editingCourseData.has1on1,
												onChange: (e) => setEditingCourseData({
													...editingCourseData,
													has1on1: e.target.checked
												}),
												className: "h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium text-slate-700",
												children: "1-on-1 Mentoring"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: editingCourseData.hasBatch,
												onChange: (e) => setEditingCourseData({
													...editingCourseData,
													hasBatch: e.target.checked
												}),
												className: "h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium text-slate-700",
												children: "Batch Classes"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: editingCourseData.hasRecorded,
												onChange: (e) => setEditingCourseData({
													...editingCourseData,
													hasRecorded: e.target.checked
												}),
												className: "h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium text-slate-700",
												children: "Recorded Classes"
											})]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								const newCourses = [...courses];
								const existingIndex = newCourses.findIndex((c) => c.id === editingCourseData.id);
								if (existingIndex >= 0) newCourses[existingIndex] = editingCourseData;
								else newCourses.push(editingCourseData);
								setCourses(newCourses);
								localStorage.setItem("adminCourses", JSON.stringify(newCourses));
								setIsEditingCourse(false);
							},
							className: "mt-8 w-full rounded-xl bg-primary py-3 font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md",
							children: "Save Course"
						})
					]
				})
			}),
			courseToDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-3xl border border-border bg-white p-8 shadow-lift text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-red-100 text-red-500",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-8 w-8" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-black text-slate-800",
							children: "Delete Course"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-slate-500",
							children: [
								"This will permanently delete ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: courseToDelete.name }),
								". Type \"DELETE\" below to confirm."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: deleteConfirmationText,
							onChange: (e) => setDeleteConfirmationText(e.target.value),
							placeholder: "DELETE",
							className: "mt-6 w-full rounded-xl border border-border px-4 py-3 text-center text-sm font-bold tracking-widest focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setCourseToDelete(null);
									setDeleteConfirmationText("");
								},
								className: "flex-1 rounded-xl border border-slate-200 py-3 font-bold text-slate-600 hover:bg-slate-50",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									const newCourses = courses.filter((c) => c.id !== courseToDelete.id);
									setCourses(newCourses);
									localStorage.setItem("adminCourses", JSON.stringify(newCourses));
									setCourseToDelete(null);
									setDeleteConfirmationText("");
								},
								disabled: deleteConfirmationText !== "DELETE",
								className: "flex-1 rounded-xl bg-red-600 py-3 font-bold text-white transition-all hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed",
								children: "Delete"
							})]
						})
					]
				})
			}),
			managingStudentId && (() => {
				const student = students.find((s) => s.id === managingStudentId);
				if (!student) return null;
				const studentCourses = enrolledCourses.filter((c) => c.studentId === student.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-3xl rounded-3xl bg-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-slate-100 p-6 bg-slate-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-black text-primary-deep",
								children: "Manage Courses"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-slate-500",
								children: ["For ", student.name]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setManagingStudentId(null),
								className: "grid h-10 w-10 place-items-center rounded-full bg-white text-slate-400 shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-700",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-6 overflow-y-auto",
							children: studentCourses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center py-8 text-slate-500 italic",
								children: "No courses enrolled yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: studentCourses.map((course, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-4 rounded-2xl border border-border bg-slate-50 p-5 transition-colors hover:border-primary/30",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-bold text-primary-deep",
											children: course.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs text-muted-foreground mt-1",
											children: course.plan
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-2 mt-auto",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "text-xs font-bold text-primary-deep flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-3 w-3" }), " Assign Teacher"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												className: "w-full rounded-xl border border-border bg-white p-2.5 text-sm font-medium text-primary-deep shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
												value: course.assignedTeacher || "",
												onChange: (e) => handleAssignTeacher(student.id, course.name, e.target.value),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														children: "Unassigned"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Teacher 1",
														children: "Teacher 1"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Teacher 2",
														children: "Teacher 2"
													})
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => handleUnenroll(student.id, course.name),
											className: "mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-red-50 text-xs font-bold text-red-600 transition-colors hover:bg-red-100 w-full",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), " Unenroll"]
										})
									]
								}, i))
							})
						})]
					})
				});
			})(),
			viewingStudentId && (() => {
				const student = students.find((s) => s.id === viewingStudentId);
				if (!student) return null;
				const detailsStr = localStorage.getItem(`studentDetails_${student.id}`);
				const details = detailsStr ? JSON.parse(detailsStr) : null;
				const isLocked = details && !details.unlockedByAdmin && details.name;
				const handleUnlock = () => {
					if (details) {
						const updated = {
							...details,
							unlockedByAdmin: true
						};
						localStorage.setItem(`studentDetails_${student.id}`, JSON.stringify(updated));
						alert("Student details unlocked for editing!");
						setViewingStudentId(null);
					}
				};
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-slate-100 p-6 bg-slate-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-black text-primary-deep",
								children: "Student Profile"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-slate-500",
								children: [
									student.name,
									" (",
									student.id,
									")"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setViewingStudentId(null),
								className: "grid h-10 w-10 place-items-center rounded-full bg-white text-slate-400 shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-700",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-6 overflow-y-auto space-y-6",
							children: !details ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-center py-8 text-slate-500 italic",
								children: "Student has not filled their details yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid sm:grid-cols-2 gap-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold text-slate-400 uppercase tracking-wider mb-3",
										children: "Basic Info"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "Name"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-slate-800",
												children: details.name || "N/A"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "Class / Grade"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-slate-800",
												children: details.className || "N/A"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "Gender"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-slate-800",
												children: details.gender || "N/A"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "School"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-slate-800",
												children: details.school === "Other" ? details.customSchool : details.school || "N/A"
											})] })
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold text-slate-400 uppercase tracking-wider mb-3",
										children: "Location"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "Country"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-slate-800",
												children: details.country || "N/A"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "State"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-slate-800",
												children: details.state || "N/A"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "City"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-slate-800",
												children: details.city || "N/A"
											})] })
										]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 mt-4",
									children: "Parent Contact"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid sm:grid-cols-2 gap-6 p-4 bg-slate-50 rounded-2xl border border-slate-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-slate-800",
												children: "Mother"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "Phone"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-medium text-slate-700",
												children: details.motherPhone || "N/A"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "WhatsApp"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-medium text-slate-700",
												children: details.motherWhatsapp || "N/A"
											})] })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-bold text-slate-800",
												children: "Father"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "Phone"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-medium text-slate-700",
												children: details.fatherPhone || "N/A"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-slate-500 font-medium",
												children: "WhatsApp"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-medium text-slate-700",
												children: details.fatherWhatsapp || "N/A"
											})] })
										]
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-6 border-t border-slate-100 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-sm font-bold text-slate-600",
										children: ["Status:", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `px-2 py-1 rounded-md text-xs ${isLocked ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}`,
											children: isLocked ? "Locked" : "Editable"
										})]
									}), isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: handleUnlock,
										className: "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-primary/30",
										children: "Unlock for Editing"
									})]
								})
							] })
						})]
					})
				});
			})(),
			performanceStudentId && (() => {
				const student = students.find((s) => s.id === performanceStudentId);
				if (!student) return null;
				const detailsStr = localStorage.getItem(`studentDetails_${student.id}`);
				const displayName = (detailsStr ? JSON.parse(detailsStr) : null)?.name || student.name;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-4xl rounded-3xl bg-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-slate-100 p-6 bg-slate-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-black text-primary-deep",
								children: "Student Performance"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-slate-500",
								children: [
									displayName,
									" (",
									student.id,
									")"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setPerformanceStudentId(null),
								className: "grid h-10 w-10 place-items-center rounded-full bg-white text-slate-400 shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-700",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-6 overflow-y-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-6 lg:grid-cols-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mb-6 text-xl font-bold text-[#122A5E]",
										children: "Course Progress (Last 5 Weeks)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-[300px] w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
											width: "100%",
											height: "100%",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
												data: [
													{
														name: "Week 1",
														score: 65
													},
													{
														name: "Week 2",
														score: 72
													},
													{
														name: "Week 3",
														score: 85
													},
													{
														name: "Week 4",
														score: 82
													},
													{
														name: "Week 5",
														score: 94
													}
												],
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
														strokeDasharray: "3 3",
														vertical: false,
														stroke: "#e2e8f0"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
														dataKey: "name",
														axisLine: false,
														tickLine: false,
														tick: {
															fill: "#64748b",
															fontSize: 12
														},
														dy: 10
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
														axisLine: false,
														tickLine: false,
														tick: {
															fill: "#64748b",
															fontSize: 12
														},
														dx: -10,
														domain: [0, 100]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
														contentStyle: {
															borderRadius: "12px",
															border: "none",
															boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
														},
														itemStyle: {
															color: "#1E40AF",
															fontWeight: "bold"
														}
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
														type: "monotone",
														dataKey: "score",
														stroke: "#1E40AF",
														strokeWidth: 4,
														dot: {
															r: 6,
															fill: "#1E40AF",
															strokeWidth: 2,
															stroke: "#fff"
														},
														activeDot: { r: 8 }
													})
												]
											})
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col justify-center rounded-3xl border border-slate-200 bg-gradient-to-br from-[#1E40AF] to-[#122A5E] p-8 text-center shadow-lg text-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-white/20",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-10 w-10 text-[#FFC93C]" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xl font-bold text-blue-100",
											children: "Weekly Growth"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 text-6xl font-black text-[#FFC93C]",
											children: "+12"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-4 text-base text-blue-100",
											children: [
												"Scored ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-white",
													children: "94"
												}),
												" this week, up from ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-white",
													children: "82"
												}),
												" last week!"
											]
										})
									]
								})]
							})
						})]
					})
				});
			})()
		]
	});
}
//#endregion
export { AdminDashboard as component };
