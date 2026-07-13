import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, User, BookOpen, UserCheck, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/admin-dashboard")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const navigate = useNavigate();
  const [students, setStudents] = useState<any[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  
  useEffect(() => {
    // Check role
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.role !== 'admin') {
        navigate({ to: '/login' });
      }
    } else {
      navigate({ to: '/login' });
    }

    const savedStudents = localStorage.getItem('students');
    if (savedStudents) setStudents(JSON.parse(savedStudents));

    const savedCourses = localStorage.getItem('enrolledCourses');
    if (savedCourses) setEnrolledCourses(JSON.parse(savedCourses));
  }, [navigate]);

  const handleAssignTeacher = (studentId: string, courseName: string, teacher: string) => {
    const updated = enrolledCourses.map(c => {
      if (c.studentId === studentId && c.name === courseName) {
        return { ...c, assignedTeacher: teacher };
      }
      return c;
    });
    setEnrolledCourses(updated);
    localStorage.setItem('enrolledCourses', JSON.stringify(updated));
  };

  const handleUnenroll = (studentId: string, courseName: string) => {
    const updated = enrolledCourses.filter(c => !(c.studentId === studentId && c.name === courseName));
    setEnrolledCourses(updated);
    localStorage.setItem('enrolledCourses', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-primary-soft/40 p-4 text-foreground sm:p-8">
      <div className="mb-8 flex items-center gap-4">
        <button
          onClick={() => {
             localStorage.removeItem('currentUser');
             navigate({ to: '/login' });
          }}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-primary/20 bg-white px-4 text-sm font-bold text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft"
        >
          <ArrowLeft className="h-5 w-5" /> Logout
        </button>
        <h1 className="text-3xl font-black text-primary-deep">Admin Dashboard</h1>
      </div>

      <div className="mx-auto max-w-7xl space-y-8">
        {students.map(student => {
          const studentCourses = enrolledCourses.filter(c => c.studentId === student.id);
          
          return (
            <div key={student.id} className="rounded-3xl border border-border bg-white p-6 shadow-soft sm:p-8">
              <div className="mb-6 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-primary-soft text-primary-deep">
                  <User className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-primary-deep">{student.name} <span className="text-lg font-medium text-muted-foreground">({student.id})</span></h2>
                  <p className="text-sm text-muted-foreground">{student.email} • Age: {student.age} • Level: {student.type === 'junior' ? 'Junior' : 'Senior'}</p>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-lg font-bold text-primary-deep flex items-center gap-2">
                  <BookOpen className="h-5 w-5" /> Enrolled Courses
                </h3>
                
                {studentCourses.length === 0 ? (
                  <p className="text-sm text-muted-foreground italic">No courses enrolled yet.</p>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {studentCourses.map((course, i) => (
                      <div key={i} className="flex flex-col gap-4 rounded-2xl border border-border bg-muted/30 p-4 transition-colors hover:border-primary/30">
                        <div>
                          <div className="font-bold text-primary-deep">{course.name}</div>
                          <div className="text-xs text-muted-foreground">{course.plan}</div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <label className="text-xs font-bold text-primary-deep flex items-center gap-1">
                            <UserCheck className="h-3 w-3" /> Assign Teacher
                          </label>
                          <select 
                            className="w-full rounded-xl border border-border bg-white p-2 text-sm text-primary-deep shadow-sm focus:border-primary focus:outline-none"
                            value={course.assignedTeacher || ""}
                            onChange={(e) => handleAssignTeacher(student.id, course.name, e.target.value)}
                          >
                            <option value="">Unassigned</option>
                            <option value="Teacher 1">Teacher 1</option>
                            <option value="Teacher 2">Teacher 2</option>
                          </select>
                        </div>
                        
                        <button
                          onClick={() => handleUnenroll(student.id, course.name)}
                          className="mt-2 inline-flex h-9 items-center justify-center gap-2 rounded-xl bg-red-50 text-xs font-bold text-red-600 transition-colors hover:bg-red-100"
                        >
                          <Trash2 className="h-4 w-4" /> Unenroll
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
