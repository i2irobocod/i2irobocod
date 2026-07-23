import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BookOpen, LogOut } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/writer-dashboard")({
  component: WriterDashboard,
});

function WriterDashboard() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<any[]>([]);
  const [activeCourse, setActiveCourse] = useState<any | null>(null);

  useEffect(() => {
    // Check role
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.role !== 'writer') {
        navigate({ to: '/login' });
      }
    } else {
      navigate({ to: '/login' });
    }

    const adminCourses = localStorage.getItem('adminCourses');
    if (adminCourses) setCourses(JSON.parse(adminCourses));
  }, [navigate]);

  return (
    <div className="min-h-screen bg-primary-soft/40 p-4 text-foreground sm:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              localStorage.removeItem('currentUser');
              navigate({ to: '/login' });
            }}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-2xl border border-border bg-white px-4 text-sm font-bold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
          <h1 className="text-3xl font-black text-primary-deep">Writer Dashboard</h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-black text-primary-deep">Course Management</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map(course => {
            const status = course.status || 'draft';
            return (
            <div key={course.id} className="flex flex-col rounded-3xl border border-border bg-white shadow-soft overflow-hidden">
              <div className="h-40 w-full bg-slate-100 relative">
                {course.thumbnail ? (
                  <img src={course.thumbnail} alt={course.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-accent-soft text-primary">
                    <BookOpen className="h-10 w-10" />
                  </div>
                )}
                <div className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold shadow-sm backdrop-blur-sm uppercase">
                  {status.replace('_', ' ')}
                </div>
                <div className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold shadow-sm backdrop-blur-sm">
                  {course.type === 'junior' ? 'Junior' : 'Senior'}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-primary-deep">{course.name}</h3>
                
                <div className="mt-6 flex flex-col gap-3 mt-auto">
                  <button
                    onClick={() => navigate({ to: `/writer-course/${course.id}` })}
                    disabled={status === 'submitted' || status === 'published'}
                    className={`w-full rounded-xl py-2 text-sm font-bold transition-colors ${
                      status === 'submitted' || status === 'published' 
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-primary-soft text-primary-deep hover:bg-primary hover:text-white'
                    }`}
                  >
                    {status === 'submitted' || status === 'published' ? 'Locked' : 'Edit Content'}
                  </button>
                  <button
                    onClick={() => {
                      const updated = courses.map(c => c.id === course.id ? { ...c, status: 'submitted' } : c);
                      setCourses(updated);
                      localStorage.setItem('adminCourses', JSON.stringify(updated));
                    }}
                    disabled={status === 'submitted' || status === 'published'}
                    className={`w-full rounded-xl py-2 text-sm font-bold transition-colors ${
                      status === 'submitted' || status === 'published'
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                    }`}
                  >
                    Submit for Review
                  </button>
                </div>
              </div>
            </div>
            );
          })}
          {courses.length === 0 && (
            <div className="col-span-full rounded-3xl border border-dashed border-border p-12 text-center">
              <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="mt-4 text-lg font-bold text-slate-600">No courses available</h3>
              <p className="mt-2 text-sm text-slate-500">Admins need to create courses first.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
