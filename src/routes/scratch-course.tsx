import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Circle } from "lucide-react";
import { scratchLessons } from "../data/scratch-course";
import { LessonCard } from "../components/LessonCard";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/scratch-course")({
  component: ScratchCourseComponent,
});

function ScratchCourseComponent() {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);

  useEffect(() => {
    const completed = JSON.parse(localStorage.getItem('completedLessons_Intro to Scratch') || '[]');
    setCompletedLessonIds(completed);
  }, []);

  const handleToggleComplete = (lessonId: string) => {
    let completed = JSON.parse(localStorage.getItem('completedLessons_Intro to Scratch') || '[]');
    if (completed.includes(lessonId)) {
      completed = completed.filter((id: string) => id !== lessonId);
    } else {
      completed.push(lessonId);
    }
    localStorage.setItem('completedLessons_Intro to Scratch', JSON.stringify(completed));
    setCompletedLessonIds(completed);
  };

  const activeLesson = scratchLessons[activeLessonIndex];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-4 sm:px-8 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Link
            to="/student-dashboard"
            search={{ tab: 'ongoing', eagleViewId: undefined }}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-primary-deep shadow-sm transition-all hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-primary-deep">
              Intro to Scratch
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-slate-100 rounded-full px-4 py-2">
          <div className="w-32 sm:w-48 bg-slate-200 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-green-500 h-full transition-all duration-500" 
              style={{ width: `${(completedLessonIds.length / scratchLessons.length) * 100}%` }}
            ></div>
          </div>
          <p className="text-sm font-bold text-slate-600 whitespace-nowrap">
            {completedLessonIds.length} / {scratchLessons.length}
          </p>
        </div>
      </div>

      <div className="flex flex-1 max-w-[1800px] w-full mx-auto">
        {/* Sidebar */}
        <div className="w-72 lg:w-80 border-r border-slate-200 bg-white hidden md:block overflow-y-auto custom-scrollbar" style={{ height: 'calc(100vh - 81px)' }}>
          <div className="p-4 space-y-2">
            {scratchLessons.map((lesson, idx) => {
              const isCompleted = completedLessonIds.includes(lesson.id);
              const isActive = activeLessonIndex === idx;
              return (
                <button
                  key={lesson.id}
                  onClick={() => setActiveLessonIndex(idx)}
                  className={`w-full flex items-center gap-3 p-3 text-left rounded-xl transition-all ${
                    isActive ? 'bg-primary-soft border border-primary/20 shadow-sm' : 'hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <div className={`shrink-0 ${isCompleted ? 'text-green-500' : 'text-slate-300'}`}>
                    {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Lesson {idx + 1}</div>
                    <div className={`text-sm font-bold leading-tight ${isActive ? 'text-primary-deep' : 'text-slate-700'}`}>{lesson.title}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile lesson selector (if sidebar is hidden) */}
        <div className="md:hidden p-4 bg-white border-b border-slate-200">
           <select 
             className="w-full bg-slate-100 border-none rounded-xl p-3 font-bold text-primary-deep"
             value={activeLessonIndex}
             onChange={(e) => setActiveLessonIndex(Number(e.target.value))}
           >
             {scratchLessons.map((lesson, idx) => (
               <option key={lesson.id} value={idx}>Lesson {idx + 1}: {lesson.title}</option>
             ))}
           </select>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8" style={{ height: 'calc(100vh - 81px)' }}>
          <div className="max-w-6xl mx-auto">
            <LessonCard 
              lesson={activeLesson} 
              lessonNumber={activeLessonIndex + 1} 
              isCompleted={completedLessonIds.includes(activeLesson.id)}
              onToggleComplete={() => handleToggleComplete(activeLesson.id)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
