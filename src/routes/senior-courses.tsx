import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Calculator, FlaskConical, Code2, Globe2, Stethoscope, Microscope, Palette, Bot, ArrowLeft, X, BookOpen } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/senior-courses")({
  component: SeniorCourses,
});

function EnrollmentModal({ isOpen, onClose, courseName, courseType }: { isOpen: boolean; onClose: () => void; courseName: string; courseType: 'junior' | 'senior' }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handlePlanSelect = (plan: string) => {
    navigate({ to: '/payment', search: { course: courseName, plan, type: courseType } });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl border border-border bg-white p-8 shadow-lift">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-primary-deep transition-all hover:-translate-y-0.5 hover:bg-primary-soft"
        >
          <X className="h-5 w-5" />
        </button>
        <h3 className="mb-2 text-2xl font-black text-primary-deep">Enroll in {courseName}</h3>
        <p className="mb-6 text-sm text-muted-foreground">Choose how you want to learn.</p>
        
        <div className="space-y-4">
          <button onClick={() => handlePlanSelect('1-on-1 Mentoring')} className="flex w-full items-center justify-between rounded-2xl border border-border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-soft">
            <div>
              <div className="font-bold text-primary-deep">1-on-1 Mentoring</div>
              <div className="text-sm text-muted-foreground">Personalized attention and flexible schedule.</div>
            </div>
          </button>
          <button onClick={() => handlePlanSelect('Batch Mentoring')} className="flex w-full items-center justify-between rounded-2xl border border-border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-soft">
            <div>
              <div className="font-bold text-primary-deep">Batch Mentoring</div>
              <div className="text-sm text-muted-foreground">Learn in a small group of up to 10 students.</div>
            </div>
          </button>
          <button onClick={() => handlePlanSelect('Recorded Classes')} className="flex w-full items-center justify-between rounded-2xl border border-border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-soft">
            <div>
              <div className="font-bold text-primary-deep">Recorded Classes</div>
              <div className="text-sm text-muted-foreground">Learn at your own pace with recorded sessions.</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

function SeniorCourses() {
  const [selectedCourse, setSelectedCourse] = useState<{name: string} | null>(null);
  const [activeTab, setActiveTab] = useState<'available' | 'enrolled'>('available');
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);

  useEffect(() => {
    const existing = localStorage.getItem('enrolledCourses');
    if (existing) {
      const parsed = JSON.parse(existing);
      const userStr = localStorage.getItem('currentUser');
      const user = userStr ? JSON.parse(userStr) : null;
      setEnrolledCourses(parsed.filter((c: any) => c.type === 'senior' && c.studentId === user?.id));
    } else {
      setEnrolledCourses([]);
    }
  }, [activeTab]);

  const courses = [
    { icon: Calculator, label: "JEE Mains & Advanced", desc: "Comprehensive prep for engineering." },
    { icon: FlaskConical, label: "Physics & Chem", desc: "In-depth science fundamentals." },
    { icon: Code2, label: "Python & Web", desc: "Learn to build modern software." },
    { icon: Globe2, label: "Foreign Languages", desc: "Master new languages fluently." },
    { icon: Stethoscope, label: "NEET", desc: "Develop logical reasoning skills." },
    { icon: Microscope, label: "STEM Classes", desc: "Advanced science and math." },
    { icon: Palette, label: "Product Designing", desc: "Learn UI/UX and product design." },
    { icon: Bot, label: "AI & Robotics", desc: "Build intelligent robots and systems." },
  ];

  return (
    <div className="min-h-screen bg-primary-soft/40 p-4 text-foreground sm:p-8">
      {/* Header / Back button */}
      <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-primary/20 bg-white px-4 text-sm font-bold text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft"
          >
            <ArrowLeft className="h-5 w-5" /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-black text-primary-deep">Senior Courses (12–16)</h1>
        </div>

        {/* Tabs */}
        <div className="flex rounded-2xl border border-border bg-white p-1 shadow-soft">
          <button
            onClick={() => setActiveTab('available')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'available' ? 'bg-primary text-white shadow-md' : 'text-muted-foreground hover:bg-primary-soft hover:text-primary-deep'}`}
          >
            Available Courses
          </button>
          <button
            onClick={() => setActiveTab('enrolled')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'enrolled' ? 'bg-primary text-white shadow-md' : 'text-muted-foreground hover:bg-primary-soft hover:text-primary-deep'}`}
          >
            Enrolled Courses
          </button>
        </div>
      </div>

      {activeTab === 'available' ? (
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((c) => {
            const isEnrolled = enrolledCourses.some((enrolled) => enrolled.name === c.label);
            return (
            <div
              key={c.label}
              className="group flex flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-white p-8 shadow-soft transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lift"
            >
              <div className="grid h-20 w-20 place-items-center rounded-2xl bg-accent-soft text-primary transition-colors group-hover:bg-accent">
                <c.icon className="h-10 w-10" strokeWidth={2} />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-primary-deep">{c.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              </div>
              <button 
                onClick={() => !isEnrolled && setSelectedCourse({ name: c.label })}
                disabled={isEnrolled}
                className={`mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl font-bold transition-all duration-200 ${
                  isEnrolled
                    ? "bg-muted text-muted-foreground cursor-not-allowed hover:translate-y-0"
                    : "bg-accent text-accent-foreground shadow-yellow hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
                }`}
              >
                {isEnrolled ? "Already Enrolled" : "Enroll"}
              </button>
            </div>
          )})}
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-7xl">
          {enrolledCourses.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {enrolledCourses.map((c, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-white p-8 shadow-soft"
                >
                  <div className="grid h-20 w-20 place-items-center rounded-2xl bg-green-100 text-green-600">
                    <BookOpen className="h-10 w-10" strokeWidth={2} />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-primary-deep">{c.name}</h3>
                    <p className="mt-2 text-sm font-medium text-primary">{c.plan}</p>
                    <p className="mt-1 text-xs text-muted-foreground">Enrolled on {new Date(c.enrolledAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-border bg-white p-12 text-center shadow-soft">
              <h3 className="text-2xl font-black text-primary-deep">No Enrolled Courses</h3>
              <p className="mt-2 text-muted-foreground">You haven't enrolled in any courses yet. Browse the available courses to get started!</p>
              <button 
                onClick={() => setActiveTab('available')}
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-accent px-8 font-bold text-accent-foreground shadow-yellow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                Browse Courses
              </button>
            </div>
          )}
        </div>
      )}

      <EnrollmentModal 
        isOpen={selectedCourse !== null} 
        onClose={() => setSelectedCourse(null)} 
        courseName={selectedCourse?.name || ""}
        courseType="senior"
      />
    </div>
  );
}
