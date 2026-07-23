import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Country, State, City } from "country-state-city";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
  BookOpen,
  Award,
  TrendingUp,
  CalendarCheck,
  Calendar,
  CreditCard,
  Users,
  Headset,
  User,
  PlusCircle,
  PlayCircle,
  LogOut,
  Bug,
  MessageSquare,
  ArrowLeft,
  Camera,
  Lock,
  Mail,
  Video,
  Clock
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/student-dashboard")({
  component: StudentDashboard,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      tab: search.tab as 'ongoing' | 'options' | 'completed' | 'performance' | 'payments' | 'details' | undefined,
      eagleViewId: search.eagleViewId as string | undefined,
    };
  },
});

function StudentDashboard() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const [studentName, setStudentName] = useState("Aarav");
  const [userType, setUserType] = useState<'junior' | 'senior'>('junior');
  const [activeTab, setActiveTab] = useState<'ongoing' | 'options' | 'completed' | 'performance' | 'payments' | 'details'>(search.tab as any || 'ongoing');
  const [ongoingTab, setOngoingTab] = useState<'courses' | 'meetings'>('courses');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  
  const MOCK_MEETINGS = [
    { id: 1, title: "Algebra 101 - Weekly Review", date: "Today, 4:00 PM", status: "upcoming", link: "https://meet.google.com/placeholder" },
    { id: 2, title: "Physics Basics - Q&A", date: "Tomorrow, 5:30 PM", status: "upcoming", link: "https://meet.google.com/placeholder" },
    { id: 3, title: "Chemistry Demo", date: "Oct 25, 3:00 PM", status: "upcoming", link: "https://meet.google.com/placeholder" }
  ];
  
  // Dynamic Greeting Logic
  const [greeting, setGreeting] = useState("");
  const [quote, setQuote] = useState("");
  
  const [schoolsList, setSchoolsList] = useState<string[]>([]);
  const [motherWhatsappOption, setMotherWhatsappOption] = useState<"same" | "other">("other");
  const [fatherWhatsappOption, setFatherWhatsappOption] = useState<"same" | "other">("other");

  // Details State
  const [isDetailsLocked, setIsDetailsLocked] = useState(false);
  const [detailsForm, setDetailsForm] = useState({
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

  useEffect(() => {
    let nameToUse = "Aarav";
    
    // EAGLE VIEW BYPASS
    if (search.eagleViewId) {
       const studentsStr = localStorage.getItem('students');
       if (studentsStr) {
          const students = JSON.parse(studentsStr);
          const student = students.find((s: any) => s.id === search.eagleViewId);
          if (student) {
             nameToUse = student.name;
             setStudentName(student.name);
             setUserType(student.type);
             
             const enrolledStr = localStorage.getItem('enrolledCourses');
             if (enrolledStr) {
               const parsed = JSON.parse(enrolledStr);
               setEnrolledCourses(parsed.filter((c: any) => c.studentId === student.id));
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
             } else {
               // pre-fill name and email if available
               setDetailsForm(prev => ({ ...prev, name: student.name || "", email: student.email || "" }));
             }
          }
       }
    } else {
      // Supabase Authentication Check
      const checkUser = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session) {
          const user = session.user;
          // Check if profile exists
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

          if (!profile) {
            // First time Google sign-in (or first time email/password)
            // Create a new row in profiles table, populating parent_contact
            await supabase.from('profiles').insert({
              id: user.id,
              parent_contact: user.email,
              student_name: '', // Leave empty for onboarding
              role: 'student'
            });
            
            // Force user to fill out details tab
            setActiveTab('details');
            setDetailsForm(prev => ({ ...prev, email: user.email || "" }));
          } else {
            // Profile already exists (either previously created via email/password or already linked)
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
            
            if (profile.mother_phone && profile.mother_phone === profile.mother_whatsapp) {
              setMotherWhatsappOption("same");
            }
            if (profile.father_phone && profile.father_phone === profile.father_whatsapp) {
              setFatherWhatsappOption("same");
            }
            
            if (profile.student_name) {
              setIsDetailsLocked(true);
            }
          }
        } else {
          // Fallback to localStorage mock logic for offline/demo purposes
          const userStr = localStorage.getItem('currentUser');
          if (userStr) {
            try {
              const user = JSON.parse(userStr);
              if (user.name) {
                nameToUse = user.name;
                setStudentName(user.name);
              }
              if (user.type) {
                setUserType(user.type);
              }

              const enrolledStr = localStorage.getItem('enrolledCourses');
              if (enrolledStr) {
                const parsed = JSON.parse(enrolledStr);
                setEnrolledCourses(parsed.filter((c: any) => c.studentId === user.id));
              }

              const detailsStr = localStorage.getItem(`studentDetails_${user.id}`);
              if (detailsStr) {
                const parsedDetails = JSON.parse(detailsStr);
                setDetailsForm(parsedDetails);
                if (parsedDetails.unlockedByAdmin) {
                  setIsDetailsLocked(false);
                } else {
                  setIsDetailsLocked(true);
                }
                
                if (parsedDetails.name) {
                  nameToUse = parsedDetails.name;
                  setStudentName(parsedDetails.name);
                }
              } else {
                setDetailsForm(prev => ({ ...prev, name: user.name || "", email: user.email || "" }));
              }
            } catch (e) {}
          }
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

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      setGreeting(`Hi ${studentName}, have a great morning learning!`);
    } else if (hour >= 12 && hour < 17) {
      setGreeting(`Hi ${studentName}, hope you're having a good afternoon!`);
    } else if (hour >= 17 && hour < 21) {
      setGreeting(`Hi ${studentName}, let's finish the day strong!`);
    } else {
      setGreeting(`Hi ${studentName}, don't forget to rest well too!`);
    }
  }, [studentName]);

  useEffect(() => {
    async function fetchSchools() {
      if (!detailsForm.city) {
        setSchoolsList([]);
        return;
      }
      
      let names: string[] = [];
      try {
        const { data, error } = await supabase
          .from('schools')
          .select('name')
          .eq('city', detailsForm.city)
          .order('name');
          
        if (data && !error) {
          names = data.map(s => s.name);
        }
      } catch (err) {
        console.error("Error fetching schools:", err);
      }
      
      setSchoolsList(names);
      
      setDetailsForm(prev => {
        if (prev.school && prev.school !== "Other" && !names.includes(prev.school)) {
          return { ...prev, customSchool: prev.school, school: "Other" };
        }
        return prev;
      });
    }
    
    fetchSchools();
  }, [detailsForm.city]);

  // 10-Card Options Grid Data
  const options = [
    { id: "enroll", title: "Enroll in a New Course", subtext: "Find something new to learn", icon: PlusCircle },
    { id: "current", title: "My Current Courses", subtext: "Continue where you left off", icon: BookOpen },
    { id: "completed", title: "Completed Courses & Certificates", subtext: "See what you've finished", icon: Award },
    { id: "performance", title: "My Performance", subtext: "See how you're doing", icon: TrendingUp },
    { id: "attendance", title: "My Attendance", subtext: "Check your class attendance", icon: CalendarCheck },
    { id: "calendar", title: "My Calendar", subtext: "See your upcoming classes", icon: Calendar },
    { id: "payments", title: "Payments", subtext: "Manage fees and payments", icon: CreditCard },
    { id: "refer", title: "Refer a Friend", subtext: "Invite a friend to learn with you", icon: Users },
    { id: "support", title: "Contact Support", subtext: "Need help? We're here", icon: Headset },
    { id: "details", title: "My Details", subtext: "See your profile information", icon: User },
    { id: "bug", title: "Report a Bug", subtext: "Let us know if something's broken", icon: Bug },
    { id: "suggestion", title: "Give Suggestions", subtext: "Help us improve the platform", icon: MessageSquare },
  ];

  const handleCardClick = (id: string) => {
    console.log(`Navigating to: ${id}`);
    
    if (id === "resume_course_Intro to Scratch") {
      navigate({ to: '/scratch-course' });
      return;
    }
    
    if (id === "enroll") {
      navigate({ 
        to: userType === 'senior' ? '/senior-courses' : '/junior-courses',
        search: { eagleViewId: search.eagleViewId }
      });
    }
    if (id === "current") {
      setActiveTab('ongoing');
    }
    if (id === "completed") {
      setActiveTab('completed');
    }
    if (id === "performance") {
      setActiveTab('performance');
    }
    if (id === "payments") {
      setActiveTab('payments');
    }
    if (id === "refer") {
      const shareData = {
        title: 'i2i Online',
        text: "Come let's learn together at i2i online",
        url: window.location.origin
      };
      if (navigator.share) {
        navigator.share(shareData).catch(console.error);
      } else {
        navigator.clipboard.writeText(`${shareData.text} - ${shareData.url}`);
        alert("Referral link copied to clipboard!");
      }
      return;
    }
    if (id === "details") {
      setActiveTab('details');
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDetailsForm(prev => ({ ...prev, profilePic: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (detailsForm.motherPhone && detailsForm.fatherPhone && detailsForm.motherPhone === detailsForm.fatherPhone) {
      alert("Mother's and Father's phone numbers cannot be the same. Please provide different numbers.");
      return;
    }
    
    setStudentName(detailsForm.name || "Student");

    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      await supabase.from('profiles').update({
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
      }).eq('id', session.user.id);
    } else {
      const userStr = localStorage.getItem('currentUser');
      if (userStr) {
        const user = JSON.parse(userStr);
        const detailsToSave = { ...detailsForm };
        if ('unlockedByAdmin' in detailsToSave) {
          delete detailsToSave.unlockedByAdmin;
        }
        localStorage.setItem(`studentDetails_${user.id}`, JSON.stringify(detailsToSave));
      }
    }

    setIsDetailsLocked(true);
    alert("Details saved successfully! They are now locked.");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('currentUser');
    navigate({ to: '/login' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-slate-100">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 md:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#1E40AF] text-xl font-black text-white shadow-sm">
              i2i
            </div>
            <span className="hidden text-2xl font-black tracking-tight text-[#1E40AF] lg:block">
              i2i <span className="text-slate-400">Online</span>
            </span>
          </Link>
          
          <div className="flex gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1">
            <button
              onClick={() => setActiveTab('ongoing')}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition-colors ${activeTab === 'ongoing' ? 'bg-[#1E40AF] text-white shadow-sm' : 'text-slate-500 hover:bg-slate-200 hover:text-[#122A5E]'}`}
            >
              Ongoing Courses
            </button>
            <button
              onClick={() => setActiveTab('options')}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition-colors ${activeTab === 'options' ? 'bg-[#1E40AF] text-white shadow-sm' : 'text-slate-500 hover:bg-slate-200 hover:text-[#122A5E]'}`}
            >
              My Profile
            </button>
          </div>

          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFC93C] text-[#122A5E] shadow-sm transition-transform hover:scale-105 active:scale-95"
              aria-label="My Profile"
            >
              <User className="h-7 w-7" strokeWidth={2.5} />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-48 rounded-2xl border border-slate-100 bg-white p-2 shadow-lg ring-1 ring-black/5">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-bold text-red-600 transition-colors hover:bg-red-50"
                >
                  <LogOut className="h-5 w-5" />
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:px-8">
        {/* Greeting Section */}
        <section className="mb-10 rounded-3xl bg-white p-6 shadow-sm sm:p-8 md:p-10 border border-slate-100">
          <h1 className="text-3xl font-black text-[#122A5E] sm:text-4xl">
            {greeting}
          </h1>
          <p className="mt-4 text-lg font-medium text-slate-600 sm:text-xl">
            "{quote}"
          </p>
        </section>

        {/* Ongoing Courses Section */}
        {activeTab === 'ongoing' && (
        <section className="mb-12">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-2xl font-black text-[#122A5E]">
              {ongoingTab === 'courses' ? 'Your Ongoing Courses' : 'Upcoming Meetings'}
            </h2>
            <div className="flex bg-slate-100 p-1 rounded-xl w-fit">
              <button
                onClick={() => setOngoingTab('courses')}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${ongoingTab === 'courses' ? 'bg-white text-[#1E40AF] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Courses
              </button>
              <button
                onClick={() => setOngoingTab('meetings')}
                className={`px-4 py-2 text-sm font-bold rounded-lg transition-all ${ongoingTab === 'meetings' ? 'bg-white text-[#1E40AF] shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Meetings
              </button>
            </div>
          </div>
          
          {ongoingTab === 'courses' ? (
            enrolledCourses.length > 0 ? (
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {enrolledCourses.map((course: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => handleCardClick(`resume_course_${course.name}`)}
                    className="group flex min-h-[100px] w-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#1E40AF] hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className={`mb-2 inline-block rounded-xl px-3 py-1 text-sm font-bold ${course.type === 'junior' ? 'bg-blue-100 text-[#1E40AF]' : 'bg-indigo-100 text-indigo-700'}`}>
                          {course.type === 'junior' ? 'Junior Course' : 'Senior Course'}
                        </div>
                        <h3 className="text-xl font-bold text-[#122A5E]">{course.name}</h3>
                        <p className="mt-1 text-base text-slate-500">{course.plan}</p>
                      </div>
                      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#FFC93C] text-[#122A5E] transition-transform group-hover:scale-110">
                        <PlayCircle className="h-7 w-7" />
                      </div>
                    </div>
                    
                    {(() => {
                      let progress = 25; // default fallback
                      if (course.name === 'Intro to Scratch') {
                        const completed = JSON.parse(localStorage.getItem('completedLessons_Intro to Scratch') || '[]');
                        progress = Math.min(100, Math.round((completed.length / 10) * 100));
                      }
                      return (
                        <div className="mt-6 w-full">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Progress</span>
                            <span className="text-sm font-black text-[#1E40AF]">{progress}%</span>
                          </div>
                          <div className="w-full rounded-full bg-slate-100 h-3 overflow-hidden">
                            <div 
                              className="h-3 rounded-full bg-[#1E40AF] transition-all duration-1000 ease-out" 
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })()}
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white/50 p-12 text-center">
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-slate-400">
                  <BookOpen className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-[#122A5E]">No ongoing courses yet</h3>
                <p className="mt-2 text-slate-500">You haven't enrolled in any courses. Explore our catalog to get started!</p>
                <button 
                  onClick={() => handleCardClick("enroll")}
                  className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-[#1E40AF] px-6 text-sm font-bold text-white transition-all hover:-translate-y-0.5 shadow-sm"
                >
                  Explore Courses
                </button>
              </div>
            )
          ) : (
            <div className="grid gap-4">
              {MOCK_MEETINGS.map((meeting) => (
                <div key={meeting.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-[#1E40AF]">
                  <div className="flex gap-4 items-center mb-4 sm:mb-0">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-indigo-100 text-indigo-600">
                      <Video className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#122A5E]">{meeting.title}</h3>
                      <div className="flex items-center gap-1.5 text-sm font-medium text-slate-500 mt-1">
                        <Clock className="h-4 w-4" /> {meeting.date}
                      </div>
                    </div>
                  </div>
                  <a href={meeting.link} target="_blank" rel="noreferrer" className="w-full sm:w-auto inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#1E40AF] px-5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 shadow-sm">
                    Join Meeting
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>
        )}

        {/* Options Grid */}
        {activeTab === 'options' && (
        <section>
          <h2 className="mb-6 text-2xl font-black text-[#122A5E]">
            What would you like to do?
          </h2>
          <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleCardClick(option.id)}
                className="group flex min-h-[120px] w-full items-center gap-5 rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#1E40AF] hover:shadow-md active:translate-y-0"
              >
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#E0E7FF] text-[#1E40AF] transition-colors group-hover:bg-[#1E40AF] group-hover:text-white">
                  <option.icon className="h-8 w-8" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#122A5E] leading-tight">
                    {option.title}
                  </h3>
                  <p className="mt-1 text-base text-slate-500 leading-snug">
                    {option.subtext}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
        )}

        {/* Completed Courses Section */}
        {activeTab === 'completed' && (
        <section>
          <div className="mb-6">
            <button 
              onClick={() => setActiveTab('options')}
              className="mb-4 inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-500 transition-all hover:border-[#1E40AF] hover:text-[#1E40AF]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to My Profile
            </button>
            <h2 className="text-2xl font-black text-[#122A5E]">
              Completed Courses & Certificates
            </h2>
          </div>
          
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white/50 p-12 text-center">
            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-slate-400">
              <Award className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-[#122A5E]">No completed courses yet</h3>
            <p className="mt-2 text-slate-500">Finish your ongoing courses to earn certificates and track your achievements here!</p>
          </div>
        </section>
        )}

        {/* Performance Section */}
        {activeTab === 'performance' && (
        <section>
          <div className="mb-6">
            <button 
              onClick={() => setActiveTab('options')}
              className="mb-4 inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-500 transition-all hover:border-[#1E40AF] hover:text-[#1E40AF]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to My Profile
            </button>
            <h2 className="text-2xl font-black text-[#122A5E]">
              My Performance
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Chart Area */}
            <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-6 text-xl font-bold text-[#122A5E]">Course Progress (Last 5 Weeks)</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[
                    { name: 'Week 1', score: 65 },
                    { name: 'Week 2', score: 72 },
                    { name: 'Week 3', score: 85 },
                    { name: 'Week 4', score: 82 },
                    { name: 'Week 5', score: 94 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ color: '#1E40AF', fontWeight: 'bold' }}
                    />
                    <Line type="monotone" dataKey="score" stroke="#1E40AF" strokeWidth={4} dot={{ r: 6, fill: '#1E40AF', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Weekly Comparison */}
            <div className="flex flex-col justify-center rounded-3xl border border-slate-200 bg-gradient-to-br from-[#1E40AF] to-[#122A5E] p-8 text-center shadow-lg text-white">
              <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-white/20">
                <TrendingUp className="h-10 w-10 text-[#FFC93C]" />
              </div>
              <h3 className="text-xl font-bold text-blue-100">Weekly Growth</h3>
              <div className="mt-2 text-6xl font-black text-[#FFC93C]">+12</div>
              <p className="mt-4 text-base text-blue-100">
                You scored <span className="font-bold text-white">94</span> this week, up from <span className="font-bold text-white">82</span> last week! Keep up the excellent work.
              </p>
            </div>
          </div>
        </section>
        )}

        {/* Payments Section */}
        {activeTab === 'payments' && (
        <section>
          <div className="mb-6">
            <button 
              onClick={() => setActiveTab('options')}
              className="mb-4 inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-500 transition-all hover:border-[#1E40AF] hover:text-[#1E40AF]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to My Profile
            </button>
            <h2 className="text-2xl font-black text-[#122A5E]">
              Payments
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Fees to be cleared */}
            <div>
              <h3 className="mb-4 text-xl font-bold text-[#122A5E]">Fees to be cleared</h3>
              <div className="flex flex-col justify-between rounded-3xl border border-red-200 bg-red-50 p-6 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-red-900">Semester 2 Tuition</h4>
                    <p className="mt-1 text-sm text-red-700/80">Due: Aug 15, 2026</p>
                  </div>
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-red-100 text-red-600">
                    <CreditCard className="h-6 w-6" />
                  </div>
                </div>
                <div className="mt-6 flex items-end justify-between">
                  <div>
                    <p className="text-sm font-bold text-red-700/80 uppercase tracking-wider">Amount Due</p>
                    <p className="text-3xl font-black text-red-700">$450.00</p>
                  </div>
                  <Link 
                    to="/payment"
                    search={{ course: 'Semester 2 Tuition', plan: 'Fee Payment', type: 'fee', amount: '$450.00', eagleViewId: search.eagleViewId }}
                    className="inline-flex h-12 items-center justify-center rounded-xl bg-red-600 px-6 text-sm font-bold text-white transition-all hover:bg-red-700 hover:-translate-y-0.5 shadow-sm"
                  >
                    Pay Now
                  </Link>
                </div>
              </div>
            </div>

            {/* Paid Fees History */}
            <div>
              <h3 className="mb-4 text-xl font-bold text-[#122A5E]">Paid fees history</h3>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4">
                  {/* History Item 1 */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <h4 className="font-bold text-[#122A5E]">Semester 1 Tuition</h4>
                      <p className="text-sm text-slate-500">Paid on: Jan 10, 2026</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-green-600">$450.00</p>
                      <p className="text-xs font-bold text-slate-400">Receipt #INV-2901</p>
                    </div>
                  </div>
                  {/* History Item 2 */}
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <h4 className="font-bold text-[#122A5E]">Registration Fee</h4>
                      <p className="text-sm text-slate-500">Paid on: Dec 05, 2025</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-green-600">$50.00</p>
                      <p className="text-xs font-bold text-slate-400">Receipt #INV-2844</p>
                    </div>
                  </div>
                  {/* History Item 3 */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-[#122A5E]">Course Material Kit</h4>
                      <p className="text-sm text-slate-500">Paid on: Nov 20, 2025</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-green-600">$120.00</p>
                      <p className="text-xs font-bold text-slate-400">Receipt #INV-2712</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        )}

        {/* Details Section */}
        {activeTab === 'details' && (() => {
          const selectedCountryIso = Country.getAllCountries().find(c => c.name === detailsForm.country)?.isoCode;
          const selectedStateIso = selectedCountryIso ? State.getStatesOfCountry(selectedCountryIso).find(s => s.name === detailsForm.state)?.isoCode : undefined;
          const dialCode = selectedCountryIso ? '+' + (Country.getCountryByCode(selectedCountryIso)?.phonecode || '') : '';
          return (
        <section>
          <div className="mb-6">
            <button 
              onClick={() => setActiveTab('options')}
              className="mb-4 inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-500 transition-all hover:border-[#1E40AF] hover:text-[#1E40AF]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to My Profile
            </button>
            <h2 className="text-2xl font-black text-[#122A5E]">
              My Details
            </h2>
          </div>

          <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            {isDetailsLocked && (
              <div className="mb-8 flex items-start gap-4 rounded-2xl bg-blue-50 p-4 border border-blue-100">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-100 text-blue-600">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">Your details are securely locked</h4>
                  <p className="text-sm text-blue-800">You have already submitted your profile information. To make any changes, please contact the administrator.</p>
                  <a href="mailto:admin@i2ionline.com" className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#1E40AF] hover:underline">
                    <Mail className="h-4 w-4" /> Contact Admin
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={handleSaveDetails}>
              {/* Profile Picture */}
              <div className="mb-10 flex flex-col items-center">
                <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-white shadow-lg bg-slate-100">
                  {detailsForm.profilePic ? (
                    <img src={detailsForm.profilePic} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-slate-400">
                      <User className="h-12 w-12 mb-1" />
                    </div>
                  )}
                  {!isDetailsLocked && (
                    <label className="absolute bottom-0 left-0 right-0 flex cursor-pointer items-center justify-center bg-black/50 py-1 text-white transition-colors hover:bg-black/70">
                      <Camera className="h-5 w-5" />
                      <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                    </label>
                  )}
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700">Student Name</label>
                  <input 
                    type="text" 
                    required
                    disabled={isDetailsLocked}
                    value={detailsForm.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^[A-Za-z\s]*$/.test(val)) {
                        setDetailsForm({...detailsForm, name: val});
                      }
                    }}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100" 
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700">Class/Grade</label>
                  <select
                    required
                    disabled={isDetailsLocked}
                    value={detailsForm.className}
                    onChange={(e) => setDetailsForm({...detailsForm, className: e.target.value})}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
                  >
                    <option value="" disabled>Select Grade</option>
                    {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700">Gender</label>
                  <select
                    required
                    disabled={isDetailsLocked}
                    value={detailsForm.gender}
                    onChange={(e) => setDetailsForm({...detailsForm, gender: e.target.value})}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
                  >
                    <option value="" disabled>Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Prefer Not To Say">Prefer Not To Say</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700">Country</label>
                  <input
                    type="text"
                    list="country-list"
                    required
                    placeholder="Type or select a country"
                    disabled={isDetailsLocked}
                    value={detailsForm.country}
                    onChange={(e) => setDetailsForm({...detailsForm, country: e.target.value, state: "", city: ""})}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
                  />
                  <datalist id="country-list">
                    {Country.getAllCountries().map((c) => (
                      <option key={c.isoCode} value={c.name} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700">State/Province</label>
                  <input
                    type="text"
                    list="state-list"
                    required
                    placeholder="Type or select a state"
                    disabled={isDetailsLocked || !selectedCountryIso}
                    value={detailsForm.state}
                    onChange={(e) => setDetailsForm({...detailsForm, state: e.target.value, city: ""})}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
                  />
                  <datalist id="state-list">
                    {selectedCountryIso && State.getStatesOfCountry(selectedCountryIso).map((s) => (
                      <option key={s.isoCode} value={s.name} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700">City</label>
                  <input
                    type="text"
                    list="city-list"
                    required
                    placeholder="Type or select a city"
                    disabled={isDetailsLocked || !selectedStateIso}
                    value={detailsForm.city}
                    onChange={(e) => setDetailsForm({...detailsForm, city: e.target.value})}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
                  />
                  <datalist id="city-list">
                    {selectedCountryIso && selectedStateIso && City.getCitiesOfState(selectedCountryIso, selectedStateIso).map((c) => (
                      <option key={c.name} value={c.name} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700">School Name</label>
                  <select
                    required
                    disabled={isDetailsLocked || !detailsForm.city}
                    value={detailsForm.school}
                    onChange={(e) => setDetailsForm({...detailsForm, school: e.target.value})}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100"
                  >
                    <option value="" disabled>Select School</option>
                    {schoolsList.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                  {(detailsForm.school === "Other" || (detailsForm.school && !schoolsList.includes(detailsForm.school))) && (
                    <input 
                      type="text" 
                      required
                      placeholder="Type your school name..."
                      disabled={isDetailsLocked}
                      value={detailsForm.customSchool || (detailsForm.school !== "Other" ? detailsForm.school : "")}
                      onChange={(e) => setDetailsForm({...detailsForm, customSchool: e.target.value, school: "Other"})}
                      className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100" 
                    />
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700">Mother's Phone Number</label>
                  <div className="relative flex items-center">
                    <span className="absolute left-4 font-bold text-slate-500">{dialCode}</span>
                    <input 
                      type="tel" 
                      required
                      disabled={isDetailsLocked || !selectedCountryIso}
                      pattern="[0-9]{10}"
                      maxLength={10}
                      placeholder="10 digit number"
                      title="Please enter exactly 10 digits"
                      value={detailsForm.motherPhone}
                      onChange={(e) => setDetailsForm({...detailsForm, motherPhone: e.target.value.replace(/\D/g, '')})}
                      className={`w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pr-4 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100 ${dialCode ? 'pl-[4.5rem]' : 'pl-4'}`} 
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-sm font-bold text-slate-700">Mother's WhatsApp Number</label>
                  </div>
                  <div className="mb-2 flex items-center gap-4 text-sm">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input type="radio" name="motherWa" value="same" checked={motherWhatsappOption === "same"} onChange={() => setMotherWhatsappOption("same")} disabled={isDetailsLocked} className="text-[#1E40AF]" />
                      Same as Phone
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input type="radio" name="motherWa" value="other" checked={motherWhatsappOption === "other"} onChange={() => setMotherWhatsappOption("other")} disabled={isDetailsLocked} className="text-[#1E40AF]" />
                      Other
                    </label>
                  </div>
                  {motherWhatsappOption === "other" && (
                    <div className="relative flex items-center">
                      <span className="absolute left-4 font-bold text-slate-500">{dialCode}</span>
                      <input 
                        type="tel" 
                        required
                        disabled={isDetailsLocked || !selectedCountryIso}
                        pattern="[0-9]{10}"
                        maxLength={10}
                        placeholder="10 digit number"
                        title="Please enter exactly 10 digits"
                        value={detailsForm.motherWhatsapp}
                        onChange={(e) => setDetailsForm({...detailsForm, motherWhatsapp: e.target.value.replace(/\D/g, '')})}
                        className={`w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pr-4 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100 ${dialCode ? 'pl-[4.5rem]' : 'pl-4'}`} 
                      />
                    </div>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold text-slate-700">Father's Phone Number</label>
                  <div className="relative flex items-center">
                    <span className="absolute left-4 font-bold text-slate-500">{dialCode}</span>
                    <input 
                      type="tel" 
                      required
                      disabled={isDetailsLocked || !selectedCountryIso}
                      pattern="[0-9]{10}"
                      maxLength={10}
                      placeholder="10 digit number"
                      title="Please enter exactly 10 digits"
                      value={detailsForm.fatherPhone}
                      onChange={(e) => setDetailsForm({...detailsForm, fatherPhone: e.target.value.replace(/\D/g, '')})}
                      className={`w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pr-4 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100 ${dialCode ? 'pl-[4.5rem]' : 'pl-4'}`} 
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-sm font-bold text-slate-700">Father's WhatsApp Number</label>
                  </div>
                  <div className="mb-2 flex items-center gap-4 text-sm">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input type="radio" name="fatherWa" value="same" checked={fatherWhatsappOption === "same"} onChange={() => setFatherWhatsappOption("same")} disabled={isDetailsLocked} className="text-[#1E40AF]" />
                      Same as Phone
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input type="radio" name="fatherWa" value="other" checked={fatherWhatsappOption === "other"} onChange={() => setFatherWhatsappOption("other")} disabled={isDetailsLocked} className="text-[#1E40AF]" />
                      Other
                    </label>
                  </div>
                  {fatherWhatsappOption === "other" && (
                    <div className="relative flex items-center">
                      <span className="absolute left-4 font-bold text-slate-500">{dialCode}</span>
                      <input 
                        type="tel" 
                        required
                        disabled={isDetailsLocked || !selectedCountryIso}
                        pattern="[0-9]{10}"
                        maxLength={10}
                        placeholder="10 digit number"
                        title="Please enter exactly 10 digits"
                        value={detailsForm.fatherWhatsapp}
                        onChange={(e) => setDetailsForm({...detailsForm, fatherWhatsapp: e.target.value.replace(/\D/g, '')})}
                        className={`w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pr-4 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100 ${dialCode ? 'pl-[4.5rem]' : 'pl-4'}`} 
                      />
                    </div>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label className="mb-1 block text-sm font-bold text-slate-700">Email Address</label>
                  <input 
                    type="email" 
                    required
                    disabled={isDetailsLocked}
                    value={detailsForm.email}
                    onChange={(e) => setDetailsForm({...detailsForm, email: e.target.value})}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-1 focus:ring-[#1E40AF] disabled:opacity-70 disabled:bg-slate-100" 
                  />
                </div>
              </div>

              {!isDetailsLocked && (
                <div className="mt-8 flex justify-end border-t border-slate-100 pt-6">
                  <button type="submit" className="inline-flex h-12 items-center justify-center rounded-xl bg-[#1E40AF] px-8 text-sm font-bold text-white transition-all hover:bg-blue-800 hover:-translate-y-0.5 shadow-sm">
                    Save Details & Lock Profile
                  </button>
                </div>
              )}
            </form>
          </div>
        </section>
        )})()}
      </main>
    </div>
  );
}
