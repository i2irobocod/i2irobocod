import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, CheckCircle2, ListChecks, Video, ImageIcon, Type } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/admin-preview/$courseId")({
  component: AdminPreviewCourse,
});

function AdminPreviewCourse() {
  const { courseId } = Route.useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [blocks, setBlocks] = useState<any[]>([]);

  useEffect(() => {
    // Check role
    const userStr = localStorage.getItem('currentUser');
    if (!userStr || JSON.parse(userStr).role !== 'admin') {
      navigate({ to: '/login' });
      return;
    }

    // Load course
    const adminCoursesStr = localStorage.getItem('adminCourses');
    if (adminCoursesStr) {
      const allCourses = JSON.parse(adminCoursesStr);
      const c = allCourses.find((x: any) => x.id === courseId);
      if (c) {
        setCourse(c);
      } else {
        navigate({ to: '/admin-dashboard' });
      }
    }

    // Load lessons
    const savedLessons = localStorage.getItem(`course_lessons_${courseId}`);
    if (savedLessons) {
      const parsedLessons = JSON.parse(savedLessons);
      setLessons(parsedLessons);
      if (parsedLessons.length > 0) setActiveLessonId(parsedLessons[0].id);
    }
  }, [courseId, navigate]);

  useEffect(() => {
    if (activeLessonId) {
      const savedBlocks = localStorage.getItem(`lesson_blocks_${activeLessonId}`);
      if (savedBlocks) {
        setBlocks(JSON.parse(savedBlocks));
      } else {
        setBlocks([]);
      }
    }
  }, [activeLessonId]);

  if (!course) return <div className="p-8">Loading...</div>;

  const activeLesson = lessons.find(l => l.id === activeLessonId);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar: Lessons */}
      <div className="w-80 border-r border-slate-200 bg-white flex flex-col shadow-sm z-10">
        <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-slate-900 text-white">
          <button onClick={() => navigate({ to: '/admin-dashboard' })} className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-black leading-tight text-white flex items-center gap-2">Admin Preview <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded uppercase">Read Only</span></h1>
            <p className="text-xs text-slate-300 truncate w-48">{course.name}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {lessons.length === 0 && (
            <div className="text-sm text-slate-500 italic p-4 text-center">No lessons added yet.</div>
          )}
          {lessons.map((lesson, idx) => (
            <div 
              key={lesson.id} 
              className={`group flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${activeLessonId === lesson.id ? 'bg-primary-soft border border-primary/20 shadow-sm' : 'hover:bg-slate-100 border border-transparent'}`}
              onClick={() => setActiveLessonId(lesson.id)}
            >
              <div className="flex items-center gap-3">
                <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${activeLessonId === lesson.id ? 'bg-primary text-white' : 'bg-slate-200 text-slate-600'}`}>
                  {idx + 1}
                </span>
                <span className={`font-bold text-sm ${activeLessonId === lesson.id ? 'text-primary-deep' : 'text-slate-700'}`}>
                  {lesson.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
        {activeLesson ? (
          <>
            {/* Header */}
            <div className="bg-white border-b border-slate-200 p-8 px-12 flex items-center justify-between z-0">
              <h1 className="text-3xl font-black text-slate-800 w-full">{activeLesson.title}</h1>
            </div>

            {/* Block Editor (Read Only) */}
            <div className="flex-1 overflow-y-auto p-12">
              <div className="max-w-3xl mx-auto space-y-8 pb-20">
                
                {blocks.length === 0 && (
                  <div className="text-center p-12 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 font-bold">
                    This lesson is empty.
                  </div>
                )}

                {blocks.map((block) => (
                  <div key={block.id} className="relative bg-white rounded-2xl">
                    <div className="mb-2 text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                       {block.type === 'text' && <><Type className="w-3 h-3"/> Text</>}
                       {block.type === 'image' && <><ImageIcon className="w-3 h-3"/> Image</>}
                       {block.type === 'video' && <><Video className="w-3 h-3"/> Video</>}
                       {block.type === 'quiz' && <><ListChecks className="w-3 h-3"/> Quiz</>}
                    </div>
                    <div>
                      {block.type === 'text' && (
                        <div className="w-full text-slate-700 leading-relaxed text-lg whitespace-pre-wrap">
                          {block.content}
                        </div>
                      )}
                      
                      {block.type === 'image' && (
                        <div className="space-y-3">
                          {block.content.url && (
                            <div className="rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 max-h-96 flex justify-center shadow-sm">
                              <img src={block.content.url} alt={block.content.caption || "Image"} className="object-contain" />
                            </div>
                          )}
                          {block.content.caption && (
                            <div className="w-full text-center text-sm text-slate-500 italic">
                              {block.content.caption}
                            </div>
                          )}
                        </div>
                      )}

                      {block.type === 'video' && (
                        <div className="space-y-3">
                           {block.content.url && (
                            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 aspect-video flex items-center justify-center shadow-sm">
                              {/* In a real app we'd use an iframe/video player. Here we just show a placeholder */}
                              <div className="text-center text-slate-400">
                                <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <div className="text-sm font-bold">Video Embed</div>
                                <div className="text-xs opacity-75">{block.content.url}</div>
                              </div>
                            </div>
                          )}
                          {block.content.caption && (
                            <div className="w-full text-center text-sm text-slate-500 italic">
                              {block.content.caption}
                            </div>
                          )}
                        </div>
                      )}

                      {block.type === 'quiz' && (
                        <div className="space-y-6 bg-slate-50 border border-slate-200 p-8 rounded-3xl">
                          
                          <h3 className="text-xl font-bold text-slate-800">
                            {block.content.question}
                          </h3>

                          {block.content.questionType === 'multiple_choice' && (
                            <div className="space-y-3">
                              {block.content.options.map((opt: string, i: number) => (
                                <div key={i} className={`flex items-center gap-3 p-4 rounded-xl border-2 ${block.content.correctAnswer === opt ? 'bg-green-50 border-green-500' : 'bg-white border-slate-200 opacity-60'}`}>
                                  {block.content.correctAnswer === opt && (
                                     <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                                  )}
                                  <div className={`font-medium ${block.content.correctAnswer === opt ? 'text-green-800' : 'text-slate-500'}`}>
                                    {opt} {block.content.correctAnswer === opt && <span className="text-xs font-bold uppercase ml-2 text-green-600 bg-green-100 px-2 py-0.5 rounded">Correct Answer</span>}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {block.content.questionType === 'true_false' && (
                            <div className="flex gap-4">
                              {['True', 'False'].map((opt) => (
                                <div
                                  key={opt}
                                  className={`flex-1 py-4 text-center rounded-xl font-bold border-2 ${
                                    block.content.correctAnswer === opt 
                                      ? 'bg-green-50 border-green-500 text-green-700' 
                                      : 'bg-white border-slate-200 text-slate-400 opacity-60'
                                  }`}
                                >
                                  {opt} {block.content.correctAnswer === opt && <span className="block text-[10px] uppercase tracking-widest mt-1">Correct Answer</span>}
                                </div>
                              ))}
                            </div>
                          )}

                          {block.content.questionType === 'short_answer' && (
                            <div className="space-y-2">
                              <div className="w-full px-4 py-3 bg-white border border-green-500 text-green-700 rounded-xl font-bold shadow-sm">
                                {block.content.correctAnswer} <span className="text-[10px] uppercase bg-green-100 text-green-700 px-2 py-0.5 rounded ml-2">Correct Answer</span>
                              </div>
                            </div>
                          )}

                          {block.content.feedback && (
                            <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                              <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Feedback Displayed to Student</div>
                              <div className="text-indigo-900 font-medium">{block.content.feedback}</div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-10 text-slate-400">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
              <BookOpen className="w-10 h-10 text-slate-300" />
            </div>
            <h2 className="text-2xl font-black text-slate-600 mb-2">No Lesson Selected</h2>
            <p className="max-w-sm font-medium">Select a lesson from the sidebar to preview its content.</p>
          </div>
        )}
      </div>
    </div>
  );
}
