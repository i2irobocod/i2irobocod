import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, User, BookOpen, UserCheck, Trash2, Eye, ChevronDown, GraduationCap, Presentation, Search, X, Settings, TrendingUp, CheckCircle, XCircle, ExternalLink } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export const Route = createFileRoute("/admin-dashboard")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const navigate = useNavigate();
  const [students, setStudents] = useState<any[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [isEagleViewOpen, setIsEagleViewOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [managingStudentId, setManagingStudentId] = useState<string | null>(null);
  const [viewingStudentId, setViewingStudentId] = useState<string | null>(null);
  const [performanceStudentId, setPerformanceStudentId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'students' | 'courses' | 'review'>('students');
  const [courses, setCourses] = useState<any[]>([]);
  
  // Course Management State
  const [isEditingCourse, setIsEditingCourse] = useState(false);
  const [editingCourseData, setEditingCourseData] = useState<any>(null);
  const [courseToDelete, setCourseToDelete] = useState<any>(null);
  const [deleteConfirmationText, setDeleteConfirmationText] = useState("");

  const eagleViewRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (eagleViewRef.current && !eagleViewRef.current.contains(event.target as Node)) {
        setIsEagleViewOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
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

    const adminCoursesStr = localStorage.getItem('adminCourses');
    if (adminCoursesStr) {
      setCourses(JSON.parse(adminCoursesStr));
    } else {
      // Initialize with default base courses
      const defaultCourses = [
        { id: '1', type: 'junior', name: 'Skillful Minds', plan: 'Exploring Coding, AI, Robotics with fun activities.', thumbnail: '/skillful-minds.png', has1on1: true, hasBatch: true, hasRecorded: true, status: 'draft' },
        { id: '2', type: 'junior', name: 'Intro to Scratch', plan: 'Learn block-based coding with interactive lessons and games.', thumbnail: '', has1on1: true, hasBatch: true, hasRecorded: true, status: 'draft' },
        { id: '3', type: 'senior', name: 'JEE Mains & Advanced', plan: 'Comprehensive prep for engineering.', thumbnail: '', has1on1: true, hasBatch: true, hasRecorded: true, status: 'draft' },
        { id: '4', type: 'senior', name: 'Physics & Chem', plan: 'In-depth science for high schoolers.', thumbnail: '', has1on1: true, hasBatch: true, hasRecorded: true, status: 'draft' },
        { id: '5', type: 'senior', name: 'Python & Web', plan: 'Learn to build modern software.', thumbnail: '', has1on1: true, hasBatch: true, hasRecorded: true, status: 'draft' },
        { id: '6', type: 'senior', name: 'Foreign Languages', plan: 'Master new languages fluently.', thumbnail: '', has1on1: true, hasBatch: true, hasRecorded: true, status: 'draft' },
        { id: '7', type: 'senior', name: 'NEET', plan: 'Develop logical reasoning skills.', thumbnail: '', has1on1: true, hasBatch: true, hasRecorded: true, status: 'draft' },
        { id: '8', type: 'senior', name: 'STEM Classes', plan: 'Advanced science and math.', thumbnail: '', has1on1: true, hasBatch: true, hasRecorded: true, status: 'draft' },
        { id: '9', type: 'senior', name: 'Product Designing', plan: 'Learn UI/UX and product design.', thumbnail: '', has1on1: true, hasBatch: true, hasRecorded: true, status: 'draft' },
        { id: '10', type: 'senior', name: 'AI & Robotics', plan: 'Build intelligent robots and systems.', thumbnail: '', has1on1: true, hasBatch: true, hasRecorded: true, status: 'draft' }
      ];
      localStorage.setItem('adminCourses', JSON.stringify(defaultCourses));
      setCourses(defaultCourses);
    }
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

  const handleImpersonateTeacher = (name: string) => {
    window.open(`/teacher-dashboard?eagleViewName=${encodeURIComponent(name)}`, '_blank');
  };

  const handleImpersonateStudent = (student: any) => {
    window.open(`/student-dashboard?tab=ongoing&eagleViewId=${student.id}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-primary-soft/40 p-4 text-foreground sm:p-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
          <h1 className="text-3xl font-black text-primary-deep">Admin Dashboard</h1>
        </div>

        {/* Eagle View Dropdown */}
        <div className="relative" ref={eagleViewRef}>
          <button 
            onClick={() => setIsEagleViewOpen(!isEagleViewOpen)}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30"
          >
            <Eye className="h-5 w-5" /> Eagle View <ChevronDown className={`h-4 w-4 transition-transform ${isEagleViewOpen ? "rotate-180" : ""}`} />
          </button>

          {isEagleViewOpen && (
            <div className="absolute right-0 top-full mt-2 w-72 origin-top-right rounded-3xl border border-border bg-white p-2 shadow-2xl z-50">
              <div className="p-3">
                <h3 className="mb-2 text-xs font-black uppercase tracking-widest text-muted-foreground">Impersonate User</h3>
                
                {/* Teachers Section */}
                <div className="mb-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold text-primary-deep">
                    <Presentation className="h-4 w-4 text-accent" /> Teachers
                  </div>
                  <div className="space-y-1">
                    {['Teacher 1', 'Teacher 2'].map(t => (
                      <button 
                        key={t}
                        onClick={() => handleImpersonateTeacher(t)}
                        className="w-full rounded-xl px-4 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-primary-soft hover:text-primary-deep"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Students Section */}
                <div>
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold text-primary-deep">
                    <GraduationCap className="h-4 w-4 text-accent" /> Students
                  </div>
                  <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                    {students.length > 0 ? students.map(s => (
                      <button 
                        key={s.id}
                        onClick={() => handleImpersonateStudent(s)}
                        className="flex w-full items-center justify-between rounded-xl px-4 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-primary-soft hover:text-primary-deep"
                      >
                        <span>{s.name}</span>
                        <span className="text-xs text-muted-foreground">{s.type}</span>
                      </button>
                    )) : (
                      <div className="px-4 py-2 text-xs text-muted-foreground italic">No students found</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-6">
        
        <div className="flex rounded-2xl border border-border bg-white p-1 shadow-soft w-fit mb-6">
          <button
            onClick={() => setActiveTab('students')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'students' ? 'bg-primary text-white shadow-md' : 'text-muted-foreground hover:bg-primary-soft hover:text-primary-deep'}`}
          >
            Students
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'courses' ? 'bg-primary text-white shadow-md' : 'text-muted-foreground hover:bg-primary-soft hover:text-primary-deep'}`}
          >
            Courses
          </button>
          <button
            onClick={() => setActiveTab('review')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'review' ? 'bg-primary text-white shadow-md' : 'text-muted-foreground hover:bg-primary-soft hover:text-primary-deep'}`}
          >
            Review Queue
            {courses.filter(c => c.status === 'submitted').length > 0 && (
              <span className="bg-red-500 text-white rounded-full px-2 py-0.5 text-xs">
                {courses.filter(c => c.status === 'submitted').length}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'students' && (
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="relative max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search students by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-2xl border border-border bg-white py-3 pl-12 pr-4 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Tabular Layout */}
        <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs uppercase text-slate-400 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-bold">Student</th>
                  <th className="px-6 py-4 font-bold">Age & Level</th>
                  <th className="px-6 py-4 font-bold">Courses</th>
                  <th className="px-6 py-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {students
                  .filter(s => {
                    const detailsStr = localStorage.getItem(`studentDetails_${s.id}`);
                    const details = detailsStr ? JSON.parse(detailsStr) : null;
                    const displayName = details?.name || s.name;
                    return displayName.toLowerCase().includes(searchQuery.toLowerCase()) || s.id.toLowerCase().includes(searchQuery.toLowerCase());
                  })
                  .map(student => {
                  const studentCourses = enrolledCourses.filter(c => c.studentId === student.id);
                  const detailsStr = localStorage.getItem(`studentDetails_${student.id}`);
                  const details = detailsStr ? JSON.parse(detailsStr) : null;
                  const displayName = details?.name || student.name;

                  return (
                    <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary-deep flex-shrink-0">
                            <User className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-bold text-primary-deep">{displayName}</div>
                            <div className="text-xs text-muted-foreground">Roll No: {student.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium">{student.age} yrs</div>
                        <div className="text-xs text-muted-foreground capitalize">{student.type}</div>
                      </td>
                      <td className="px-6 py-4">
                        {studentCourses.length === 0 ? (
                          <span className="text-xs italic text-slate-400">No courses</span>
                        ) : (
                          <div className="flex flex-wrap gap-1">
                            {studentCourses.map((c, i) => (
                              <span key={i} className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700 border border-blue-100">
                                {c.name}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap space-x-2">
                        <button
                          onClick={() => setViewingStudentId(student.id)}
                          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition-colors hover:border-primary/30 hover:bg-primary-soft hover:text-primary-deep"
                        >
                          <User className="h-3.5 w-3.5" /> View Profile
                        </button>
                        <button
                          onClick={() => setPerformanceStudentId(student.id)}
                          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                        >
                          <TrendingUp className="h-3.5 w-3.5" /> Performance
                        </button>
                        <button
                          onClick={() => setManagingStudentId(student.id)}
                          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition-colors hover:border-primary/30 hover:bg-primary-soft hover:text-primary-deep"
                        >
                          <Settings className="h-3.5 w-3.5" /> Manage Courses
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {students.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-500 italic">
                      No students found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        </div>
        )}

        {activeTab === 'courses' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-primary-deep">Course Management</h2>
              <button
                onClick={() => {
                  setEditingCourseData({
                    id: Date.now().toString(),
                    name: '',
                    thumbnail: '',
                    type: 'junior',
                    has1on1: false,
                    hasBatch: false,
                    hasRecorded: false,
                  });
                  setIsEditingCourse(true);
                }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-accent px-4 font-bold text-accent-foreground shadow-yellow transition-all hover:-translate-y-0.5"
              >
                Create New Course
              </button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map(course => (
                <div key={course.id} className="flex flex-col rounded-3xl border border-border bg-white shadow-soft overflow-hidden">
                  <div className="h-40 w-full bg-slate-100 relative">
                    {course.thumbnail ? (
                      <img src={course.thumbnail} alt={course.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-accent-soft text-primary">
                        <BookOpen className="h-10 w-10" />
                      </div>
                    )}
                    <div className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold shadow-sm backdrop-blur-sm">
                      {course.type === 'junior' ? 'Junior' : 'Senior'}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary-deep">{course.name}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {course.has1on1 && <span className="rounded-md bg-blue-100 px-2 py-1 text-xs font-bold text-blue-700">1-on-1</span>}
                      {course.hasBatch && <span className="rounded-md bg-green-100 px-2 py-1 text-xs font-bold text-green-700">Batch</span>}
                      {course.hasRecorded && <span className="rounded-md bg-purple-100 px-2 py-1 text-xs font-bold text-purple-700">Recorded</span>}
                    </div>
                    
                    <div className="mt-6 flex items-center gap-3">
                      <button
                        onClick={() => {
                          setEditingCourseData(course);
                          setIsEditingCourse(true);
                        }}
                        className="flex-1 rounded-xl bg-primary-soft py-2 text-sm font-bold text-primary-deep transition-colors hover:bg-primary hover:text-white"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setCourseToDelete(course)}
                        className="rounded-xl border-2 border-red-100 p-2 text-red-500 transition-colors hover:bg-red-50"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {courses.length === 0 && (
                <div className="col-span-full rounded-3xl border border-dashed border-border p-12 text-center">
                  <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
                  <h3 className="mt-4 text-lg font-bold text-slate-600">No courses created yet</h3>
                  <p className="mt-2 text-sm text-slate-500">Admins can create courses here.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'review' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black text-primary-deep">Review Queue</h2>
              <p className="text-sm text-slate-500 font-medium">Courses waiting for approval</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.filter(c => c.status === 'submitted').map(course => (
                <div key={course.id} className="flex flex-col rounded-3xl border-2 border-orange-200 bg-orange-50/30 shadow-soft overflow-hidden">
                  <div className="h-40 w-full bg-slate-100 relative">
                    {course.thumbnail ? (
                      <img src={course.thumbnail} alt={course.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-accent-soft text-primary">
                        <BookOpen className="h-10 w-10" />
                      </div>
                    )}
                    <div className="absolute top-3 right-3 rounded-full bg-orange-500 text-white px-3 py-1 text-xs font-bold shadow-sm">
                      Needs Review
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-primary-deep">{course.name}</h3>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-2">{course.plan}</p>
                    
                    <div className="mt-auto pt-6 space-y-3">
                      <button
                        onClick={() => window.open(`/admin-preview/${course.id}`, '_blank')}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
                      >
                        <ExternalLink className="w-4 h-4" /> Preview Course
                      </button>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            const newCourses = courses.map(c => c.id === course.id ? { ...c, status: 'changes_requested' } : c);
                            setCourses(newCourses);
                            localStorage.setItem('adminCourses', JSON.stringify(newCourses));
                          }}
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-red-50 text-red-600 py-2.5 text-sm font-bold transition-colors hover:bg-red-100"
                        >
                          <XCircle className="w-4 h-4" /> Request Changes
                        </button>
                        <button
                          onClick={() => {
                            const newCourses = courses.map(c => c.id === course.id ? { ...c, status: 'published' } : c);
                            setCourses(newCourses);
                            localStorage.setItem('adminCourses', JSON.stringify(newCourses));
                          }}
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-green-500 text-white py-2.5 text-sm font-bold transition-colors hover:bg-green-600 shadow-sm"
                        >
                          <CheckCircle className="w-4 h-4" /> Publish
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {courses.filter(c => c.status === 'submitted').length === 0 && (
                <div className="col-span-full rounded-3xl border border-dashed border-border p-12 text-center">
                  <CheckCircle className="mx-auto h-12 w-12 text-green-400" />
                  <h3 className="mt-4 text-lg font-bold text-slate-600">All caught up!</h3>
                  <p className="mt-2 text-sm text-slate-500">There are no courses waiting for review.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Editing Modal */}
      {isEditingCourse && editingCourseData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-white p-8 shadow-lift">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-black text-primary-deep">
                {editingCourseData.id === Date.now().toString() ? 'Create Course' : 'Edit Course'}
              </h2>
              <button
                onClick={() => setIsEditingCourse(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-primary-deep transition-all hover:bg-primary-soft"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-bold text-primary-deep">Course Name</label>
                <input
                  type="text"
                  value={editingCourseData.name}
                  onChange={e => setEditingCourseData({...editingCourseData, name: e.target.value})}
                  className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="e.g. Skillful Minds"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-primary-deep">Thumbnail Image</label>
                <div className="flex flex-col gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setEditingCourseData({...editingCourseData, thumbnail: reader.result as string});
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full rounded-xl border border-border px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-primary-soft file:text-primary hover:file:bg-primary/20"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-500 whitespace-nowrap">Or URL:</span>
                    <input
                      type="text"
                      value={editingCourseData.thumbnail}
                      onChange={e => setEditingCourseData({...editingCourseData, thumbnail: e.target.value})}
                      className="flex-1 rounded-xl border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="e.g. https://..."
                    />
                  </div>
                  {editingCourseData.thumbnail && editingCourseData.thumbnail.startsWith('data:image') && (
                    <div className="text-xs text-green-600 font-medium">✓ Image uploaded successfully</div>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-primary-deep">Target Group</label>
                <select
                  value={editingCourseData.type}
                  onChange={e => setEditingCourseData({...editingCourseData, type: e.target.value as 'junior' | 'senior'})}
                  className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="junior">Junior Courses (6-11)</option>
                  <option value="senior">Senior Courses (12-16)</option>
                </select>
              </div>

              <div className="mt-6 space-y-3">
                <label className="block text-sm font-bold text-primary-deep">Enabled Formats</label>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={editingCourseData.has1on1}
                    onChange={e => setEditingCourseData({...editingCourseData, has1on1: e.target.checked})}
                    className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
                  />
                  <span className="text-sm font-medium text-slate-700">1-on-1 Mentoring</span>
                </label>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={editingCourseData.hasBatch}
                    onChange={e => setEditingCourseData({...editingCourseData, hasBatch: e.target.checked})}
                    className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
                  />
                  <span className="text-sm font-medium text-slate-700">Batch Classes</span>
                </label>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={editingCourseData.hasRecorded}
                    onChange={e => setEditingCourseData({...editingCourseData, hasRecorded: e.target.checked})}
                    className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary"
                  />
                  <span className="text-sm font-medium text-slate-700">Recorded Classes</span>
                </label>
              </div>
            </div>

            <button
              onClick={() => {
                const newCourses = [...courses];
                const existingIndex = newCourses.findIndex(c => c.id === editingCourseData.id);
                if (existingIndex >= 0) {
                  newCourses[existingIndex] = editingCourseData;
                } else {
                  newCourses.push(editingCourseData);
                }
                setCourses(newCourses);
                localStorage.setItem('adminCourses', JSON.stringify(newCourses));
                setIsEditingCourse(false);
              }}
              className="mt-8 w-full rounded-xl bg-primary py-3 font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              Save Course
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {courseToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-border bg-white p-8 shadow-lift text-center">
            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-red-100 text-red-500">
              <Trash2 className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-black text-slate-800">Delete Course</h2>
            <p className="mt-2 text-sm text-slate-500">
              This will permanently delete <strong>{courseToDelete.name}</strong>. Type "DELETE" below to confirm.
            </p>
            
            <input
              type="text"
              value={deleteConfirmationText}
              onChange={e => setDeleteConfirmationText(e.target.value)}
              placeholder="DELETE"
              className="mt-6 w-full rounded-xl border border-border px-4 py-3 text-center text-sm font-bold tracking-widest focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
            />

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  setCourseToDelete(null);
                  setDeleteConfirmationText("");
                }}
                className="flex-1 rounded-xl border border-slate-200 py-3 font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const newCourses = courses.filter(c => c.id !== courseToDelete.id);
                  setCourses(newCourses);
                  localStorage.setItem('adminCourses', JSON.stringify(newCourses));
                  setCourseToDelete(null);
                  setDeleteConfirmationText("");
                }}
                disabled={deleteConfirmationText !== 'DELETE'}
                className="flex-1 rounded-xl bg-red-600 py-3 font-bold text-white transition-all hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Courses Modal */}
      {managingStudentId && (() => {
        const student = students.find(s => s.id === managingStudentId);
        if (!student) return null;
        const studentCourses = enrolledCourses.filter(c => c.studentId === student.id);
        
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
            <div className="w-full max-w-3xl rounded-3xl bg-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="flex items-center justify-between border-b border-slate-100 p-6 bg-slate-50">
                <div>
                  <h2 className="text-xl font-black text-primary-deep">Manage Courses</h2>
                  <p className="text-sm text-slate-500">For {student.name}</p>
                </div>
                <button 
                  onClick={() => setManagingStudentId(null)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-400 shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto">
                {studentCourses.length === 0 ? (
                  <div className="text-center py-8 text-slate-500 italic">No courses enrolled yet.</div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {studentCourses.map((course, i) => (
                      <div key={i} className="flex flex-col gap-4 rounded-2xl border border-border bg-slate-50 p-5 transition-colors hover:border-primary/30">
                        <div>
                          <div className="font-bold text-primary-deep">{course.name}</div>
                          <div className="text-xs text-muted-foreground mt-1">{course.plan}</div>
                        </div>

                        <div className="flex flex-col gap-2 mt-auto">
                          <label className="text-xs font-bold text-primary-deep flex items-center gap-1">
                            <UserCheck className="h-3 w-3" /> Assign Teacher
                          </label>
                          <select 
                            className="w-full rounded-xl border border-border bg-white p-2.5 text-sm font-medium text-primary-deep shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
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
                          className="mt-2 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-red-50 text-xs font-bold text-red-600 transition-colors hover:bg-red-100 w-full"
                        >
                          <Trash2 className="h-4 w-4" /> Unenroll
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* View Profile Modal */}
      {viewingStudentId && (() => {
        const student = students.find(s => s.id === viewingStudentId);
        if (!student) return null;
        
        const detailsStr = localStorage.getItem(`studentDetails_${student.id}`);
        const details = detailsStr ? JSON.parse(detailsStr) : null;
        const isLocked = details && !details.unlockedByAdmin && details.name;

        const handleUnlock = () => {
          if (details) {
            const updated = { ...details, unlockedByAdmin: true };
            localStorage.setItem(`studentDetails_${student.id}`, JSON.stringify(updated));
            alert("Student details unlocked for editing!");
            setViewingStudentId(null);
          }
        };
        
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
            <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="flex items-center justify-between border-b border-slate-100 p-6 bg-slate-50">
                <div>
                  <h2 className="text-xl font-black text-primary-deep">Student Profile</h2>
                  <p className="text-sm text-slate-500">{student.name} ({student.id})</p>
                </div>
                <button 
                  onClick={() => setViewingStudentId(null)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-400 shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto space-y-6">
                {!details ? (
                  <div className="text-center py-8 text-slate-500 italic">Student has not filled their details yet.</div>
                ) : (
                  <>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Basic Info</h3>
                        <div className="space-y-3">
                          <div>
                            <div className="text-xs text-slate-500 font-medium">Name</div>
                            <div className="font-bold text-slate-800">{details.name || "N/A"}</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">Class / Grade</div>
                            <div className="font-bold text-slate-800">{details.className || "N/A"}</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">Gender</div>
                            <div className="font-bold text-slate-800">{details.gender || "N/A"}</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">School</div>
                            <div className="font-bold text-slate-800">{details.school === "Other" ? details.customSchool : details.school || "N/A"}</div>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Location</h3>
                        <div className="space-y-3">
                          <div>
                            <div className="text-xs text-slate-500 font-medium">Country</div>
                            <div className="font-bold text-slate-800">{details.country || "N/A"}</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">State</div>
                            <div className="font-bold text-slate-800">{details.state || "N/A"}</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">City</div>
                            <div className="font-bold text-slate-800">{details.city || "N/A"}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 mt-4">Parent Contact</h3>
                      <div className="grid sm:grid-cols-2 gap-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="space-y-3">
                          <div className="font-bold text-slate-800">Mother</div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">Phone</div>
                            <div className="font-medium text-slate-700">{details.motherPhone || "N/A"}</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">WhatsApp</div>
                            <div className="font-medium text-slate-700">{details.motherWhatsapp || "N/A"}</div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="font-bold text-slate-800">Father</div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">Phone</div>
                            <div className="font-medium text-slate-700">{details.fatherPhone || "N/A"}</div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">WhatsApp</div>
                            <div className="font-medium text-slate-700">{details.fatherWhatsapp || "N/A"}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                        Status: 
                        <span className={`px-2 py-1 rounded-md text-xs ${isLocked ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                          {isLocked ? "Locked" : "Editable"}
                        </span>
                      </div>
                      
                      {isLocked && (
                        <button 
                          onClick={handleUnlock}
                          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-primary/30"
                        >
                          Unlock for Editing
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* View Performance Modal */}
      {performanceStudentId && (() => {
        const student = students.find(s => s.id === performanceStudentId);
        if (!student) return null;
        
        const detailsStr = localStorage.getItem(`studentDetails_${student.id}`);
        const details = detailsStr ? JSON.parse(detailsStr) : null;
        const displayName = details?.name || student.name;
        
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
            <div className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="flex items-center justify-between border-b border-slate-100 p-6 bg-slate-50">
                <div>
                  <h2 className="text-xl font-black text-primary-deep">Student Performance</h2>
                  <p className="text-sm text-slate-500">{displayName} ({student.id})</p>
                </div>
                <button 
                  onClick={() => setPerformanceStudentId(null)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white text-slate-400 shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto">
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
                      Scored <span className="font-bold text-white">94</span> this week, up from <span className="font-bold text-white">82</span> last week!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
