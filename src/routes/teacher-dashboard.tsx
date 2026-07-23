import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Users, Clock } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/teacher-dashboard")({
  component: TeacherDashboard,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      eagleViewName: search.eagleViewName as string | undefined
    };
  }
});

function TeacherDashboard() {
  const navigate = useNavigate();
  const [assignedCourses, setAssignedCourses] = useState<any[]>([]);
  const [teacherName, setTeacherName] = useState("");
  const [students, setStudents] = useState<any[]>([]);
  const [greeting, setGreeting] = useState("");
  const [quote, setQuote] = useState("");
  const search = Route.useSearch();

  useEffect(() => {
    if (search.eagleViewName) {
       setTeacherName(search.eagleViewName);
    } else {
      const userStr = localStorage.getItem('currentUser');
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user.role !== 'teacher') {
          navigate({ to: '/login' });
        } else {
          setTeacherName(user.name);
        }
      } else {
        navigate({ to: '/login' });
      }
    }

    const savedStudents = localStorage.getItem('students');
    if (savedStudents) setStudents(JSON.parse(savedStudents));
    
    // Dynamic Greeting Logic
    const hour = new Date().getHours();
    let nameToUse = search.eagleViewName || "Teacher";
    if (!nameToUse) {
       const userStr = localStorage.getItem('currentUser');
       if (userStr) {
          try {
             nameToUse = JSON.parse(userStr).name;
          } catch (e) {}
       }
    }
    
    if (hour >= 5 && hour < 12) {
      setGreeting(`Good morning, ${nameToUse}!`);
    } else if (hour >= 12 && hour < 17) {
      setGreeting(`Good afternoon, ${nameToUse}!`);
    } else if (hour >= 17 && hour < 21) {
      setGreeting(`Good evening, ${nameToUse}!`);
    } else {
      setGreeting(`Hello ${nameToUse}, burning the midnight oil!`);
    }

    const teacherQuotes = [
      "The art of teaching is the art of assisting discovery.",
      "Education is not the filling of a pail, but the lighting of a fire.",
      "Teaching is the greatest act of optimism.",
      "A good teacher can inspire hope, ignite the imagination, and instill a love of learning.",
      "To teach is to touch a life forever."
    ];
    setQuote(teacherQuotes[Math.floor(Math.random() * teacherQuotes.length)]);
    
  }, [navigate, search.eagleViewName]);

  useEffect(() => {
    if (teacherName) {
      const savedCourses = localStorage.getItem('enrolledCourses');
      if (savedCourses) {
        const parsed = JSON.parse(savedCourses);
        setAssignedCourses(parsed.filter((c: any) => c.assignedTeacher === teacherName));
      }
    }
  }, [teacherName]);

  // Mock Calendar Data
  const meetings = [
    { time: "10:00 AM", course: "Fun Math", student: "ST001" },
    { time: "01:30 PM", course: "Physics & Chem", student: "ST003" },
    { time: "04:00 PM", course: "Python & Web", student: "ST004" }
  ];

  const getStudentName = (id: string) => {
    const student = students.find(s => s.id === id);
    return student ? student.name : "Unknown Student";
  };

  return (
    <div className="min-h-screen bg-primary-soft/40 p-4 text-foreground sm:p-8">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              localStorage.removeItem('currentUser');
              navigate({ to: '/login' });
            }}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-primary/20 bg-white px-4 text-sm font-bold text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft"
          >
            <ArrowLeft className="h-5 w-5" /> Logout
          </button>
          <h1 className="text-3xl font-black text-primary-deep">Teacher Dashboard</h1>
        </div>
        <div className="rounded-xl bg-white px-4 py-2 font-bold text-primary-deep shadow-sm border border-border">
          {teacherName}
        </div>
      </div>

      {/* Greeting and Quote Banner */}
      <div className="mx-auto max-w-7xl mb-8 rounded-3xl bg-[#DBF1FF] border-2 border-[#122A5E] p-8 shadow-soft">
        <h2 className="mb-2 text-3xl font-black text-[#122A5E] md:text-4xl">{greeting}</h2>
        <p className="text-lg text-[#122A5E]/80 italic md:text-xl">"{quote}"</p>
      </div>

      <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-3">
        {/* Left Column: Assigned Students */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8">
            <h2 className="mb-6 text-2xl font-black text-primary-deep flex items-center gap-2">
              <Users className="h-6 w-6 text-primary" /> My Students
            </h2>
            
            {assignedCourses.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-border p-12 text-center text-muted-foreground">
                You have no students assigned to you yet.
              </div>
            ) : (
              <div className="space-y-4">
                {assignedCourses.map((course, idx) => (
                  <div key={idx} className="flex items-center justify-between rounded-2xl border border-border bg-muted/30 p-5 transition-all hover:bg-primary-soft/50 hover:border-primary/30">
                    <div className="flex items-center gap-4">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground font-black shadow-sm">
                        {course.studentId}
                      </div>
                      <div>
                        <div className="text-lg font-bold text-primary-deep">{getStudentName(course.studentId)}</div>
                        <div className="text-sm font-medium text-muted-foreground">{course.name} <span className="opacity-60">({course.plan})</span></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Calendar Widget */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8">
            <h2 className="mb-6 text-xl font-black text-primary-deep flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" /> Schedule
            </h2>
            
            {/* Mini mock calendar header */}
            <div className="mb-6 rounded-2xl bg-primary-soft p-4 text-center">
              <div className="text-sm font-bold text-primary uppercase tracking-wider">Today</div>
              <div className="text-3xl font-black text-primary-deep">{new Date().getDate()}</div>
            </div>

            <div className="space-y-4">
              {meetings.map((meeting, i) => (
                <div key={i} className="flex gap-4 relative">
                  {/* Timeline dot */}
                  <div className="absolute left-1.5 top-2 bottom-0 w-0.5 bg-border -z-10" />
                  <div className="mt-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-primary shadow-sm" />
                  
                  <div className="flex-1 rounded-2xl border border-border bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-bold text-primary mb-1">
                      <Clock className="h-3 w-3" /> {meeting.time}
                    </div>
                    <div className="font-bold text-primary-deep">{meeting.course}</div>
                    <div className="text-sm text-muted-foreground">with {meeting.student}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="mt-6 w-full rounded-xl border border-dashed border-primary/50 bg-primary-soft/30 py-3 text-sm font-bold text-primary transition-all hover:bg-primary-soft">
              + Schedule Meeting
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
