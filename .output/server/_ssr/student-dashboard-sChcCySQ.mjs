import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as useNavigate, h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as Mail, D as Headset, F as CirclePlus, H as Camera, I as CirclePlay, M as CreditCard, P as Clock, Q as ArrowLeft, T as Lock, U as Calendar, W as CalendarCheck, X as Award, Y as BookOpen, i as User, n as Video, q as Bug, r as Users, s as TrendingUp, w as LogOut, y as MessageSquare } from "../_libs/lucide-react.mjs";
import { a as CartesianGrid, i as Line, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as LineChart } from "../_libs/recharts+[...].mjs";
import { t as supabase } from "./supabase-hpQTVRPS.mjs";
import { t as Route } from "./student-dashboard-CPoi7IrY.mjs";
import { n as state_default, r as country_default, t as city_default } from "../_libs/country-state-city.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/student-dashboard-sChcCySQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StudentDashboard() {
	const search = Route.useSearch();
	const navigate = useNavigate();
	const [studentName, setStudentName] = (0, import_react.useState)("Aarav");
	const [userType, setUserType] = (0, import_react.useState)("junior");
	const [activeTab, setActiveTab] = (0, import_react.useState)(search.tab || "ongoing");
	const [ongoingTab, setOngoingTab] = (0, import_react.useState)("courses");
	const [isProfileOpen, setIsProfileOpen] = (0, import_react.useState)(false);
	const [enrolledCourses, setEnrolledCourses] = (0, import_react.useState)([]);
	const MOCK_MEETINGS = [
		{
			id: 1,
			title: "Algebra 101 - Weekly Review",
			date: "Today, 4:00 PM",
			status: "upcoming",
			link: "https://meet.google.com/placeholder"
		},
		{
			id: 2,
			title: "Physics Basics - Q&A",
			date: "Tomorrow, 5:30 PM",
			status: "upcoming",
			link: "https://meet.google.com/placeholder"
		},
		{
			id: 3,
			title: "Chemistry Demo",
			date: "Oct 25, 3:00 PM",
			status: "upcoming",
			link: "https://meet.google.com/placeholder"
		}
	];
	const [greeting, setGreeting] = (0, import_react.useState)("");
	const [quote, setQuote] = (0, import_react.useState)("");
	const [schoolsList, setSchoolsList] = (0, import_react.useState)([]);
	const [motherWhatsappOption, setMotherWhatsappOption] = (0, import_react.useState)("other");
	const [fatherWhatsappOption, setFatherWhatsappOption] = (0, import_react.useState)("other");
	const [isDetailsLocked, setIsDetailsLocked] = (0, import_react.useState)(false);
	const [detailsForm, setDetailsForm] = (0, import_react.useState)({
		name: "",
		className: "",
		country: "",
		state: "",
		city: "",
		school: "",
		customSchool: "",
		motherPhone: "",
		motherWhatsapp: "",
		fatherPhone: "",
		fatherWhatsapp: "",
		email: "",
		profilePic: "",
		gender: ""
	});
	(0, import_react.useEffect)(() => {
		let nameToUse = "Aarav";
		if (search.eagleViewId) {
			const studentsStr = localStorage.getItem("students");
			if (studentsStr) {
				const student = JSON.parse(studentsStr).find((s) => s.id === search.eagleViewId);
				if (student) {
					nameToUse = student.name;
					setStudentName(student.name);
					setUserType(student.type);
					const enrolledStr = localStorage.getItem("enrolledCourses");
					if (enrolledStr) {
						const parsed = JSON.parse(enrolledStr);
						setEnrolledCourses(parsed.filter((c) => c.studentId === student.id));
					}
					const detailsStr = localStorage.getItem(`studentDetails_${student.id}`);
					if (detailsStr) {
						const parsedDetails = JSON.parse(detailsStr);
						setDetailsForm(parsedDetails);
						setIsDetailsLocked(true);
						if (parsedDetails.name) {
							nameToUse = parsedDetails.name;
							setStudentName(parsedDetails.name);
						}
					} else setDetailsForm((prev) => ({
						...prev,
						name: student.name || "",
						email: student.email || ""
					}));
				}
			}
		} else {
			const checkUser = async () => {
				const { data: { session } } = await supabase.auth.getSession();
				if (session) {
					const user = session.user;
					const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
					if (!profile) {
						await supabase.from("profiles").insert({
							id: user.id,
							parent_contact: user.email,
							student_name: "",
							role: "student"
						});
						setActiveTab("details");
						setDetailsForm((prev) => ({
							...prev,
							email: user.email || ""
						}));
					} else {
						if (profile.student_name) {
							nameToUse = profile.student_name;
							setStudentName(nameToUse);
						}
						setDetailsForm({
							name: profile.student_name || "",
							className: profile.class || "",
							country: profile.country || "",
							state: profile.state || "",
							city: profile.city || "",
							school: profile.school || "",
							customSchool: profile.school || "",
							motherPhone: profile.mother_phone || "",
							motherWhatsapp: profile.mother_whatsapp || "",
							fatherPhone: profile.father_phone || "",
							fatherWhatsapp: profile.father_whatsapp || "",
							email: profile.parent_contact || user.email || "",
							profilePic: profile.avatar_url || "",
							gender: profile.gender || ""
						});
						if (profile.mother_phone && profile.mother_phone === profile.mother_whatsapp) setMotherWhatsappOption("same");
						if (profile.father_phone && profile.father_phone === profile.father_whatsapp) setFatherWhatsappOption("same");
						if (profile.student_name) setIsDetailsLocked(true);
					}
				} else {
					const userStr = localStorage.getItem("currentUser");
					if (userStr) try {
						const user = JSON.parse(userStr);
						if (user.name) {
							nameToUse = user.name;
							setStudentName(user.name);
						}
						if (user.type) setUserType(user.type);
						const enrolledStr = localStorage.getItem("enrolledCourses");
						if (enrolledStr) {
							const parsed = JSON.parse(enrolledStr);
							setEnrolledCourses(parsed.filter((c) => c.studentId === user.id));
						}
						const detailsStr = localStorage.getItem(`studentDetails_${user.id}`);
						if (detailsStr) {
							const parsedDetails = JSON.parse(detailsStr);
							setDetailsForm(parsedDetails);
							if (parsedDetails.unlockedByAdmin) setIsDetailsLocked(false);
							else setIsDetailsLocked(true);
							if (parsedDetails.name) {
								nameToUse = parsedDetails.name;
								setStudentName(parsedDetails.name);
							}
						} else setDetailsForm((prev) => ({
							...prev,
							name: user.name || "",
							email: user.email || ""
						}));
					} catch (e) {}
				}
			};
			checkUser();
		}
		const quotes = [
			"Every expert was once a beginner.",
			"Small steps every day lead to big results.",
			"Learning something new is always worth it."
		];
		setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
	}, []);
	(0, import_react.useEffect)(() => {
		const hour = (/* @__PURE__ */ new Date()).getHours();
		if (hour >= 5 && hour < 12) setGreeting(`Hi ${studentName}, have a great morning learning!`);
		else if (hour >= 12 && hour < 17) setGreeting(`Hi ${studentName}, hope you're having a good afternoon!`);
		else if (hour >= 17 && hour < 21) setGreeting(`Hi ${studentName}, let's finish the day strong!`);
		else setGreeting(`Hi ${studentName}, don't forget to rest well too!`);
	}, [studentName]);
	(0, import_react.useEffect)(() => {
		async function fetchSchools() {
			if (!detailsForm.city) {
				setSchoolsList([]);
				return;
			}
			let names = [];
			try {
				const { data, error } = await supabase.from("schools").select("name").eq("city", detailsForm.city).order("name");
				if (data && !error) names = data.map((s) => s.name);
			} catch (err) {
				console.error("Error fetching schools:", err);
			}
			setSchoolsList(names);
			setDetailsForm((prev) => {
				if (prev.school && prev.school !== "Other" && !names.includes(prev.school)) return {
					...prev,
					customSchool: prev.school,
					school: "Other"
				};
				return prev;
			});
		}
		fetchSchools();
	}, [detailsForm.city]);
	const options = [
		{
			id: "enroll",
			title: "Enroll in a New Course",
			subtext: "Find something new to learn",
			icon: CirclePlus
		},
		{
			id: "current",
			title: "My Current Courses",
			subtext: "Continue where you left off",
			icon: BookOpen
		},
		{
			id: "completed",
			title: "Completed Courses & Certificates",
			subtext: "See what you've finished",
			icon: Award
		},
		{
			id: "performance",
			title: "My Performance",
			subtext: "See how you're doing",
			icon: TrendingUp
		},
		{
			id: "attendance",
			title: "My Attendance",
			subtext: "Check your class attendance",
			icon: CalendarCheck
		},
		{
			id: "calendar",
			title: "My Calendar",
			subtext: "See your upcoming classes",
			icon: Calendar
		},
		{
			id: "payments",
			title: "Payments",
			subtext: "Manage fees and payments",
			icon: CreditCard
		},
		{
			id: "refer",
			title: "Refer a Friend",
			subtext: "Invite a friend to learn with you",
			icon: Users
		},
		{
			id: "support",
			title: "Contact Support",
			subtext: "Need help? We're here",
			icon: Headset
		},
		{
			id: "details",
			title: "My Details",
			subtext: "See your profile information",
			icon: User
		},
		{
			id: "bug",
			title: "Report a Bug",
			subtext: "Let us know if something's broken",
			icon: Bug
		},
		{
			id: "suggestion",
			title: "Give Suggestions",
			subtext: "Help us improve the platform",
			icon: MessageSquare
		}
	];
	const handleCardClick = (id) => {
		console.log(`Navigating to: ${id}`);
		if (id === "enroll") navigate({
			to: userType === "senior" ? "/senior-courses" : "/junior-courses",
			search: { eagleViewId: search.eagleViewId }
		});
		if (id === "current") setActiveTab("ongoing");
		if (id === "completed") setActiveTab("completed");
		if (id === "performance") setActiveTab("performance");
		if (id === "payments") setActiveTab("payments");
		if (id === "refer") {
			const shareData = {
				title: "i2i Online",
				text: "Come let's learn together at i2i online",
				url: window.location.origin
			};
			if (navigator.share) navigator.share(shareData).catch(console.error);
			else {
				navigator.clipboard.writeText(`${shareData.text} - ${shareData.url}`);
				alert("Referral link copied to clipboard!");
			}
			return;
		}
		if (id === "details") setActiveTab("details");
	};
	const handlePhotoUpload = (e) => {
		const file = e.target.files?.[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setDetailsForm((prev) => ({
					...prev,
					profilePic: reader.result
				}));
			};
			reader.readAsDataURL(file);
		}
	};
	const handleSaveDetails = async (e) => {
		e.preventDefault();
		if (detailsForm.motherPhone && detailsForm.fatherPhone && detailsForm.motherPhone === detailsForm.fatherPhone) {
			alert("Mother's and Father's phone numbers cannot be the same. Please provide different numbers.");
			return;
		}
		setStudentName(detailsForm.name || "Student");
		const { data: { session } } = await supabase.auth.getSession();
		if (session) await supabase.from("profiles").update({
			student_name: detailsForm.name,
			class: detailsForm.className,
			country: detailsForm.country,
			state: detailsForm.state,
			city: detailsForm.city,
			school: detailsForm.school === "Other" ? detailsForm.customSchool : detailsForm.school,
			gender: detailsForm.gender,
			mother_phone: detailsForm.motherPhone,
			mother_whatsapp: motherWhatsappOption === "same" ? detailsForm.motherPhone : detailsForm.motherWhatsapp,
			father_phone: detailsForm.fatherPhone,
			father_whatsapp: fatherWhatsappOption === "same" ? detailsForm.fatherPhone : detailsForm.fatherWhatsapp
		}).eq("id", session.user.id);
		else {
			const userStr = localStorage.getItem("currentUser");
			if (userStr) {
				const user = JSON.parse(userStr);
				const detailsToSave = { ...detailsForm };
				if ("unlockedByAdmin" in detailsToSave) delete detailsToSave.unlockedByAdmin;
				localStorage.setItem(`studentDetails_${user.id}`, JSON.stringify(detailsToSave));
			}
		}
		setIsDetailsLocked(true);
		alert("Details saved successfully! They are now locked.");
	};
	const handleLogout = async () => {
		await supabase.auth.signOut();
		localStorage.removeItem("currentUser");
		navigate({ to: "/login" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-slate-50 font-sans",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-40 bg-white shadow-sm border-b border-slate-100",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 md:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-12 w-12 place-items-center rounded-2xl bg-[#1E40AF] text-xl font-black text-white shadow-sm",
							children: "i2i"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "hidden text-2xl font-black tracking-tight text-[#1E40AF] lg:block",
							children: ["i2i ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-400",
								children: "Online"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("ongoing"),
							className: `rounded-xl px-4 py-2 text-sm font-bold transition-colors ${activeTab === "ongoing" ? "bg-[#1E40AF] text-white shadow-sm" : "text-slate-500 hover:bg-slate-200 hover:text-[#122A5E]"}`,
							children: "Ongoing Courses"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveTab("options"),
							className: `rounded-xl px-4 py-2 text-sm font-bold transition-colors ${activeTab === "options" ? "bg-[#1E40AF] text-white shadow-sm" : "text-slate-500 hover:bg-slate-200 hover:text-[#122A5E]"}`,
							children: "My Profile"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setIsProfileOpen(!isProfileOpen),
							className: "flex h-14 w-14 items-center justify-center rounded-full bg-[#FFC93C] text-[#122A5E] shadow-sm transition-transform hover:scale-105 active:scale-95",
							"aria-label": "My Profile",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
								className: "h-7 w-7",
								strokeWidth: 2.5
							})
						}), isProfileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute right-0 mt-3 w-48 rounded-2xl border border-slate-100 bg-white p-2 shadow-lg ring-1 ring-black/5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleLogout,
								className: "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-bold text-red-600 transition-colors hover:bg-red-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-5 w-5" }), "Log Out"]
							})
						})]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-7xl px-4 py-8 sm:px-6 md:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mb-10 rounded-3xl bg-white p-6 shadow-sm sm:p-8 md:p-10 border border-slate-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-black text-[#122A5E] sm:text-4xl",
						children: greeting
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-lg font-medium text-slate-600 sm:text-xl",
						children: [
							"\"",
							quote,
							"\""
						]
					})]
				}),
				activeTab === "ongoing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mb-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-black text-[#122A5E]",
							children: ongoingTab === "courses" ? "Your Ongoing Courses" : "Upcoming Meetings"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex bg-slate-100 p-1 rounded-xl w-fit",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setOngoingTab("courses"),
								className: `px-4 py-2 text-sm font-bold rounded-lg transition-all ${ongoingTab === "courses" ? "bg-white text-[#1E40AF] shadow-sm" : "text-slate-500 hover:text-slate-700"}`,
								children: "Courses"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setOngoingTab("meetings"),
								className: `px-4 py-2 text-sm font-bold rounded-lg transition-all ${ongoingTab === "meetings" ? "bg-white text-[#1E40AF] shadow-sm" : "text-slate-500 hover:text-slate-700"}`,
								children: "Meetings"
							})]
						})]
					}), ongoingTab === "courses" ? enrolledCourses.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
						children: enrolledCourses.map((course, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => handleCardClick(`resume_course_${course.name}`),
							className: "group flex min-h-[100px] w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#1E40AF] hover:shadow-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `mb-2 inline-block rounded-xl px-3 py-1 text-sm font-bold ${course.type === "junior" ? "bg-blue-100 text-[#1E40AF]" : "bg-indigo-100 text-indigo-700"}`,
										children: course.type === "junior" ? "Junior Course" : "Senior Course"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xl font-bold text-[#122A5E]",
										children: course.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-base text-slate-500",
										children: course.plan
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#FFC93C] text-[#122A5E] transition-transform group-hover:scale-110",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "h-7 w-7" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 w-full rounded-full bg-slate-100 h-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 rounded-full bg-[#1E40AF] w-1/4" })
							})]
						}, idx))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-dashed border-slate-300 bg-white/50 p-12 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-slate-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-8 w-8" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-bold text-[#122A5E]",
								children: "No ongoing courses yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-slate-500",
								children: "You haven't enrolled in any courses. Explore our catalog to get started!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => handleCardClick("enroll"),
								className: "mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-[#1E40AF] px-6 text-sm font-bold text-white transition-all hover:-translate-y-0.5 shadow-sm",
								children: "Explore Courses"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4",
						children: MOCK_MEETINGS.map((meeting) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-[#1E40AF]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-4 items-center mb-4 sm:mb-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-12 w-12 shrink-0 place-items-center rounded-full bg-indigo-100 text-indigo-600",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "h-6 w-6" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-lg font-bold text-[#122A5E]",
									children: meeting.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-sm font-medium text-slate-500 mt-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4" }),
										" ",
										meeting.date
									]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: meeting.link,
								target: "_blank",
								rel: "noreferrer",
								className: "w-full sm:w-auto inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 shadow-sm",
								children: "Join Meeting"
							})]
						}, meeting.id))
					})]
				}),
				activeTab === "options" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-6 text-2xl font-black text-[#122A5E]",
					children: "What would you like to do?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
					children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => handleCardClick(option.id),
						className: "group flex min-h-[120px] w-full items-center gap-5 rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#1E40AF] hover:shadow-md active:translate-y-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#E0E7FF] text-[#1E40AF] transition-colors group-hover:bg-[#1E40AF] group-hover:text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(option.icon, {
								className: "h-8 w-8",
								strokeWidth: 2.5
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-bold text-[#122A5E] leading-tight",
							children: option.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-base text-slate-500 leading-snug",
							children: option.subtext
						})] })]
					}, option.id))
				})] }),
				activeTab === "completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("options"),
						className: "mb-4 inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-500 transition-all hover:border-[#1E40AF] hover:text-[#1E40AF]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back to My Profile"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-black text-[#122A5E]",
						children: "Completed Courses & Certificates"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-dashed border-slate-300 bg-white/50 p-12 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-slate-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-8 w-8" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xl font-bold text-[#122A5E]",
							children: "No completed courses yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-slate-500",
							children: "Finish your ongoing courses to earn certificates and track your achievements here!"
						})
					]
				})] }),
				activeTab === "performance" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("options"),
						className: "mb-4 inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-500 transition-all hover:border-[#1E40AF] hover:text-[#1E40AF]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back to My Profile"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-black text-[#122A5E]",
						children: "My Performance"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
									"You scored ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-white",
										children: "94"
									}),
									" this week, up from ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-white",
										children: "82"
									}),
									" last week! Keep up the excellent work."
								]
							})
						]
					})]
				})] }),
				activeTab === "payments" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("options"),
						className: "mb-4 inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-500 transition-all hover:border-[#1E40AF] hover:text-[#1E40AF]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back to My Profile"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-black text-[#122A5E]",
						children: "Payments"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-8 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-4 text-xl font-bold text-[#122A5E]",
						children: "Fees to be cleared"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between rounded-3xl border border-red-200 bg-red-50 p-6 shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-lg font-bold text-red-900",
								children: "Semester 2 Tuition"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-red-700/80",
								children: "Due: Aug 15, 2026"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-12 w-12 place-items-center rounded-full bg-red-100 text-red-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-6 w-6" })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex items-end justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-red-700/80 uppercase tracking-wider",
								children: "Amount Due"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-3xl font-black text-red-700",
								children: "$450.00"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/payment",
								search: {
									course: "Semester 2 Tuition",
									plan: "Fee Payment",
									type: "fee",
									amount: "$450.00",
									eagleViewId: search.eagleViewId
								},
								className: "inline-flex h-12 items-center justify-center rounded-xl bg-red-600 px-6 text-sm font-bold text-white transition-all hover:bg-red-700 hover:-translate-y-0.5 shadow-sm",
								children: "Pay Now"
							})]
						})]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-4 text-xl font-bold text-[#122A5E]",
						children: "Paid fees history"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-slate-100 pb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-bold text-[#122A5E]",
										children: "Semester 1 Tuition"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-slate-500",
										children: "Paid on: Jan 10, 2026"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-black text-green-600",
											children: "$450.00"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-slate-400",
											children: "Receipt #INV-2901"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-slate-100 pb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-bold text-[#122A5E]",
										children: "Registration Fee"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-slate-500",
										children: "Paid on: Dec 05, 2025"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-black text-green-600",
											children: "$50.00"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-slate-400",
											children: "Receipt #INV-2844"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-bold text-[#122A5E]",
										children: "Course Material Kit"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-slate-500",
										children: "Paid on: Nov 20, 2025"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-black text-green-600",
											children: "$120.00"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-slate-400",
											children: "Receipt #INV-2712"
										})]
									})]
								})
							]
						})
					})] })]
				})] }),
				activeTab === "details" && (() => {
					const selectedCountryIso = country_default.getAllCountries().find((c) => c.name === detailsForm.country)?.isoCode;
					const selectedStateIso = selectedCountryIso ? state_default.getStatesOfCountry(selectedCountryIso).find((s) => s.name === detailsForm.state)?.isoCode : void 0;
					const dialCode = selectedCountryIso ? "+" + (country_default.getCountryByCode(selectedCountryIso)?.phonecode || "") : "";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setActiveTab("options"),
							className: "mb-4 inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-500 transition-all hover:border-[#1E40AF] hover:text-[#1E40AF]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back to My Profile"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-black text-[#122A5E]",
							children: "My Details"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm",
						children: [isDetailsLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-8 flex items-start gap-4 rounded-2xl bg-blue-50 p-4 border border-blue-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-100 text-blue-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-bold text-blue-900",
									children: "Your details are securely locked"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-blue-800",
									children: "You have already submitted your profile information. To make any changes, please contact the administrator."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "mailto:admin@i2ionline.com",
									className: "mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#1E40AF] hover:underline",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4" }), " Contact Admin"]
								})
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSaveDetails,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-10 flex flex-col items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative h-32 w-32 overflow-hidden rounded-full border-4 border-white shadow-lg bg-slate-100",
										children: [detailsForm.profilePic ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: detailsForm.profilePic,
											alt: "Profile",
											className: "h-full w-full object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-full w-full flex-col items-center justify-center text-slate-400",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-12 w-12 mb-1" })
										}), !isDetailsLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "absolute bottom-0 left-0 right-0 flex cursor-pointer items-center justify-center bg-black/50 py-1 text-white transition-colors hover:bg-black/70",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												accept: "image/*",
												className: "hidden",
												onChange: handlePhotoUpload
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-6 md:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1 block text-sm font-bold text-slate-700",
											children: "Student Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											disabled: isDetailsLocked,
											value: detailsForm.name,
											onChange: (e) => {
												const val = e.target.value;
												if (/^[A-Za-z\s]*$/.test(val)) setDetailsForm({
													...detailsForm,
													name: val
												});
											},
											className: "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1 block text-sm font-bold text-slate-700",
											children: "Class/Grade"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											required: true,
											disabled: isDetailsLocked,
											value: detailsForm.className,
											onChange: (e) => setDetailsForm({
												...detailsForm,
												className: e.target.value
											}),
											className: "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												disabled: true,
												children: "Select Grade"
											}), [
												3,
												4,
												5,
												6,
												7,
												8,
												9,
												10,
												11,
												12
											].map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: g,
												children: g
											}, g))]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1 block text-sm font-bold text-slate-700",
											children: "Gender"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											required: true,
											disabled: isDetailsLocked,
											value: detailsForm.gender,
											onChange: (e) => setDetailsForm({
												...detailsForm,
												gender: e.target.value
											}),
											className: "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													disabled: true,
													children: "Select Gender"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "Male",
													children: "Male"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "Female",
													children: "Female"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "Prefer Not To Say",
													children: "Prefer Not To Say"
												})
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-sm font-bold text-slate-700",
												children: "Country"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												list: "country-list",
												required: true,
												placeholder: "Type or select a country",
												disabled: isDetailsLocked,
												value: detailsForm.country,
												onChange: (e) => setDetailsForm({
													...detailsForm,
													country: e.target.value,
													state: "",
													city: ""
												}),
												className: "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
												id: "country-list",
												children: country_default.getAllCountries().map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: c.name }, c.isoCode))
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-sm font-bold text-slate-700",
												children: "State/Province"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												list: "state-list",
												required: true,
												placeholder: "Type or select a state",
												disabled: isDetailsLocked || !selectedCountryIso,
												value: detailsForm.state,
												onChange: (e) => setDetailsForm({
													...detailsForm,
													state: e.target.value,
													city: ""
												}),
												className: "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
												id: "state-list",
												children: selectedCountryIso && state_default.getStatesOfCountry(selectedCountryIso).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: s.name }, s.isoCode))
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-sm font-bold text-slate-700",
												children: "City"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												list: "city-list",
												required: true,
												placeholder: "Type or select a city",
												disabled: isDetailsLocked || !selectedStateIso,
												value: detailsForm.city,
												onChange: (e) => setDetailsForm({
													...detailsForm,
													city: e.target.value
												}),
												className: "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
												id: "city-list",
												children: selectedCountryIso && selectedStateIso && city_default.getCitiesOfState(selectedCountryIso, selectedStateIso).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: c.name }, c.name))
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-sm font-bold text-slate-700",
												children: "School Name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												required: true,
												disabled: isDetailsLocked || !detailsForm.city,
												value: detailsForm.school,
												onChange: (e) => setDetailsForm({
													...detailsForm,
													school: e.target.value
												}),
												className: "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "",
														disabled: true,
														children: "Select School"
													}),
													schoolsList.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: s,
														children: s
													}, s)),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Other",
														children: "Other"
													})
												]
											}),
											(detailsForm.school === "Other" || detailsForm.school && !schoolsList.includes(detailsForm.school)) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												required: true,
												placeholder: "Type your school name...",
												disabled: isDetailsLocked,
												value: detailsForm.customSchool || (detailsForm.school !== "Other" ? detailsForm.school : ""),
												onChange: (e) => setDetailsForm({
													...detailsForm,
													customSchool: e.target.value,
													school: "Other"
												}),
												className: "mt-3 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1 block text-sm font-bold text-slate-700",
											children: "Mother's Phone Number"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex items-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute left-4 font-bold text-slate-500",
												children: dialCode
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "tel",
												required: true,
												disabled: isDetailsLocked || !selectedCountryIso,
												pattern: "[0-9]{10}",
												maxLength: 10,
												placeholder: "10 digit number",
												title: "Please enter exactly 10 digits",
												value: detailsForm.motherPhone,
												onChange: (e) => setDetailsForm({
													...detailsForm,
													motherPhone: e.target.value.replace(/\D/g, "")
												}),
												className: `w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pr-4 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100 ${dialCode ? "pl-[4.5rem]" : "pl-4"}`
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center justify-between mb-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-sm font-bold text-slate-700",
													children: "Mother's WhatsApp Number"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mb-2 flex items-center gap-4 text-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex items-center gap-1 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "radio",
														name: "motherWa",
														value: "same",
														checked: motherWhatsappOption === "same",
														onChange: () => setMotherWhatsappOption("same"),
														disabled: isDetailsLocked,
														className: "text-[#1E40AF]"
													}), "Same as Phone"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex items-center gap-1 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "radio",
														name: "motherWa",
														value: "other",
														checked: motherWhatsappOption === "other",
														onChange: () => setMotherWhatsappOption("other"),
														disabled: isDetailsLocked,
														className: "text-[#1E40AF]"
													}), "Other"]
												})]
											}),
											motherWhatsappOption === "other" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative flex items-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute left-4 font-bold text-slate-500",
													children: dialCode
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "tel",
													required: true,
													disabled: isDetailsLocked || !selectedCountryIso,
													pattern: "[0-9]{10}",
													maxLength: 10,
													placeholder: "10 digit number",
													title: "Please enter exactly 10 digits",
													value: detailsForm.motherWhatsapp,
													onChange: (e) => setDetailsForm({
														...detailsForm,
														motherWhatsapp: e.target.value.replace(/\D/g, "")
													}),
													className: `w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pr-4 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100 ${dialCode ? "pl-[4.5rem]" : "pl-4"}`
												})]
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1 block text-sm font-bold text-slate-700",
											children: "Father's Phone Number"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex items-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute left-4 font-bold text-slate-500",
												children: dialCode
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "tel",
												required: true,
												disabled: isDetailsLocked || !selectedCountryIso,
												pattern: "[0-9]{10}",
												maxLength: 10,
												placeholder: "10 digit number",
												title: "Please enter exactly 10 digits",
												value: detailsForm.fatherPhone,
												onChange: (e) => setDetailsForm({
													...detailsForm,
													fatherPhone: e.target.value.replace(/\D/g, "")
												}),
												className: `w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pr-4 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100 ${dialCode ? "pl-[4.5rem]" : "pl-4"}`
											})]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center justify-between mb-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-sm font-bold text-slate-700",
													children: "Father's WhatsApp Number"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mb-2 flex items-center gap-4 text-sm",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex items-center gap-1 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "radio",
														name: "fatherWa",
														value: "same",
														checked: fatherWhatsappOption === "same",
														onChange: () => setFatherWhatsappOption("same"),
														disabled: isDetailsLocked,
														className: "text-[#1E40AF]"
													}), "Same as Phone"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex items-center gap-1 cursor-pointer",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "radio",
														name: "fatherWa",
														value: "other",
														checked: fatherWhatsappOption === "other",
														onChange: () => setFatherWhatsappOption("other"),
														disabled: isDetailsLocked,
														className: "text-[#1E40AF]"
													}), "Other"]
												})]
											}),
											fatherWhatsappOption === "other" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative flex items-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute left-4 font-bold text-slate-500",
													children: dialCode
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "tel",
													required: true,
													disabled: isDetailsLocked || !selectedCountryIso,
													pattern: "[0-9]{10}",
													maxLength: 10,
													placeholder: "10 digit number",
													title: "Please enter exactly 10 digits",
													value: detailsForm.fatherWhatsapp,
													onChange: (e) => setDetailsForm({
														...detailsForm,
														fatherWhatsapp: e.target.value.replace(/\D/g, "")
													}),
													className: `w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pr-4 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100 ${dialCode ? "pl-[4.5rem]" : "pl-4"}`
												})]
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "md:col-span-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-sm font-bold text-slate-700",
												children: "Email Address"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "email",
												required: true,
												disabled: isDetailsLocked,
												value: detailsForm.email,
												onChange: (e) => setDetailsForm({
													...detailsForm,
													email: e.target.value
												}),
												className: "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
											})]
										})
									]
								}),
								!isDetailsLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-8 flex justify-end border-t border-slate-100 pt-6",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "inline-flex h-12 items-center justify-center rounded-xl bg-[#1E40AF] px-8 text-sm font-bold text-white transition-all hover:bg-blue-800 hover:-translate-y-0.5 shadow-sm",
										children: "Save Details & Lock Profile"
									})
								})
							]
						})]
					})] });
				})()
			]
		})]
	});
}
//#endregion
export { StudentDashboard as component };
