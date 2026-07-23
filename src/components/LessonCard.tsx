import React from 'react';
import { Lesson } from '../data/scratch-course';
import { CheckCircle, Circle, ExternalLink } from 'lucide-react';

export function LessonCard({ 
  lesson, 
  lessonNumber, 
  isCompleted, 
  onToggleComplete 
}: { 
  lesson: Lesson; 
  lessonNumber: number;
  isCompleted: boolean;
  onToggleComplete: () => void;
}) {
  return (
    <div className="rounded-3xl border border-border bg-white shadow-soft overflow-hidden mb-12">
      <div className="bg-primary p-8 text-white">
        <div className="text-sm font-bold tracking-widest text-primary-200 mb-2 uppercase">
          Lesson {lessonNumber}
        </div>
        <h2 className="text-3xl font-black mb-4">{lesson.title}</h2>
        <p className="text-primary-100 text-lg max-w-2xl">{lesson.intro}</p>
      </div>
      
      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Lesson Content */}
          <div className="space-y-8">
            <section>
              <h3 className="text-xl font-bold text-primary-deep mb-4">What's Going On?</h3>
              <div className="text-slate-600 space-y-4 whitespace-pre-wrap leading-relaxed">
                {lesson.explanation}
              </div>
            </section>

            <section className="bg-primary-soft/50 rounded-2xl p-6 border border-primary/10">
              <h3 className="text-lg font-bold text-primary-deep mb-4">Let's Try It!</h3>
              <ol className="list-decimal list-outside ml-5 space-y-3 text-slate-700">
                {lesson.exercise.map((step, idx) => (
                  <li key={idx} className="pl-2">{step}</li>
                ))}
              </ol>
            </section>

            <section className="bg-accent-soft rounded-2xl p-6 border border-accent/20">
              <h3 className="text-lg font-bold text-accent-foreground mb-2 flex items-center gap-2">
                🌟 Challenge Time!
              </h3>
              <p className="text-slate-700">{lesson.challenge}</p>
            </section>
            
            <p className="font-bold text-green-600 text-lg text-center py-4">
              {lesson.closingLine}
            </p>
            
            <button 
              onClick={onToggleComplete}
              className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-lg transition-all ${isCompleted ? 'bg-green-100 text-green-700 border-2 border-green-500' : 'bg-slate-100 text-slate-500 border-2 border-transparent hover:bg-slate-200 hover:text-slate-700'}`}
            >
              {isCompleted ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
              {isCompleted ? "Lesson Completed!" : "Mark as Complete"}
            </button>
          </div>

          {/* Right Column: Scratch Editor Embed */}
          <div className="flex flex-col h-[600px] lg:h-auto min-h-[500px]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-primary-deep">Your Workspace</h3>
            </div>
            
            <div className="rounded-3xl border-4 border-slate-100 overflow-hidden bg-slate-50 flex flex-col items-center justify-center p-6 text-center shadow-inner relative mb-6">
              <div className="w-16 h-16 bg-primary-soft rounded-full flex items-center justify-center mb-4">
                <ExternalLink className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-xl font-black text-primary-deep mb-2">Ready to code?</h4>
              <p className="text-sm text-slate-600 mb-6 max-w-sm">
                Scratch needs to open in its own window so you have plenty of room to build your amazing projects!
              </p>
              
              <a 
                href="https://scratch.mit.edu/projects/editor/?tutorial=getStarted" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-md"
              >
                Open Scratch Editor <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="flex-1 rounded-3xl overflow-hidden border-4 border-slate-100 shadow-sm relative group">
              <img 
                src="/scratch-illustration-1.png" 
                alt="Colorful Scratch cat playing with glowing blocks" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-6">
                 <p className="text-white font-bold text-lg drop-shadow-md">Let's build something awesome!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
