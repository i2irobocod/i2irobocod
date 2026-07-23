import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Plus, MoveUp, MoveDown, Image as ImageIcon, Type, Trash2, BookOpen, GripVertical, Upload, Video, ListChecks, PlusCircle, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/writer-course/$courseId")({
  component: WriterCourseEditor,
});

function WriterCourseEditor() {
  const { courseId } = Route.useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [blocks, setBlocks] = useState<any[]>([]);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragEnabledIndex, setDragEnabledIndex] = useState<number | null>(null);

  useEffect(() => {
    // Check role
    const userStr = localStorage.getItem('currentUser');
    if (!userStr || JSON.parse(userStr).role !== 'writer') {
      navigate({ to: '/login' });
      return;
    }

    // Load course
    const adminCoursesStr = localStorage.getItem('adminCourses');
    if (adminCoursesStr) {
      const allCourses = JSON.parse(adminCoursesStr);
      const c = allCourses.find((x: any) => x.id === courseId);
      if (c) {
        if (c.status === 'submitted' || c.status === 'published') {
          navigate({ to: '/writer-dashboard' }); // Locked
          return;
        }
        setCourse(c);
      } else {
        navigate({ to: '/writer-dashboard' });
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

  const saveLessons = (newLessons: any[]) => {
    setLessons(newLessons);
    localStorage.setItem(`course_lessons_${courseId}`, JSON.stringify(newLessons));
  };

  const saveBlocks = (newBlocks: any[]) => {
    setBlocks(newBlocks);
    localStorage.setItem(`lesson_blocks_${activeLessonId}`, JSON.stringify(newBlocks));
  };

  const handleAddLesson = () => {
    const newLesson = {
      id: Math.random().toString(36).substr(2, 9),
      title: `New Lesson ${lessons.length + 1}`
    };
    saveLessons([...lessons, newLesson]);
    setActiveLessonId(newLesson.id);
  };

  const handleDeleteLesson = (id: string) => {
    const newLessons = lessons.filter(l => l.id !== id);
    saveLessons(newLessons);
    if (activeLessonId === id) {
      setActiveLessonId(newLessons.length > 0 ? newLessons[0].id : null);
    }
    localStorage.removeItem(`lesson_blocks_${id}`);
  };

  const handleAddBlock = (type: 'text' | 'image' | 'video' | 'quiz') => {
    if (!activeLessonId) return;
    let initialContent: any = null;
    if (type === 'text') initialContent = '';
    else if (type === 'image' || type === 'video') initialContent = { url: '', caption: '' };
    else if (type === 'quiz') {
      initialContent = {
        questionType: 'multiple_choice',
        question: '',
        options: ['Option 1', 'Option 2'],
        correctAnswer: 'Option 1',
        feedback: ''
      };
    }
    const newBlock = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: initialContent
    };
    saveBlocks([...blocks, newBlock]);
  };

  const updateBlockContent = (id: string, newContent: any) => {
    const updated = blocks.map(b => b.id === id ? { ...b, content: newContent } : b);
    saveBlocks(updated);
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === blocks.length - 1)) return;
    const newBlocks = [...blocks];
    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    [newBlocks[index], newBlocks[swapIndex]] = [newBlocks[swapIndex], newBlocks[index]];
    saveBlocks(newBlocks);
  };

  const deleteBlock = (id: string) => {
    saveBlocks(blocks.filter(b => b.id !== id));
  };

  const handleImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateBlockContent(id, { ...blocks.find(b => b.id === id)?.content, url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!course) return <div className="p-8">Loading...</div>;

  const activeLesson = lessons.find(l => l.id === activeLessonId);

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar: Lessons */}
      <div className="w-80 border-r border-slate-200 bg-white flex flex-col shadow-sm z-10">
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <button onClick={() => navigate({ to: '/writer-dashboard' })} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="font-black text-slate-800 leading-tight">Course Builder</h1>
            <p className="text-xs text-slate-500 truncate w-48">{course.name}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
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
              <button 
                onClick={(e) => { e.stopPropagation(); handleDeleteLesson(lesson.id); }}
                className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          
          <button 
            onClick={handleAddLesson}
            className="w-full mt-4 flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-dashed border-slate-300 text-slate-500 font-bold hover:border-primary hover:text-primary hover:bg-primary-soft transition-all"
          >
            <Plus className="w-5 h-5" /> Add Lesson
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {activeLesson ? (
          <>
            {/* Header */}
            <div className="bg-white border-b border-slate-200 p-6 px-10 flex items-center justify-between shadow-sm z-0">
              <input 
                type="text" 
                value={activeLesson.title}
                onChange={(e) => {
                  const updated = lessons.map(l => l.id === activeLesson.id ? { ...l, title: e.target.value } : l);
                  saveLessons(updated);
                }}
                className="text-2xl font-black text-primary-deep bg-transparent border-none outline-none focus:ring-0 placeholder:text-slate-300 w-full"
                placeholder="Lesson Title..."
              />
            </div>

            {/* Block Editor */}
            <div className="flex-1 overflow-y-auto p-10">
              <div className="max-w-3xl mx-auto space-y-6">
                
                {blocks.length === 0 && (
                  <div className="text-center p-12 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 font-bold">
                    This lesson is empty. Add a block to start building!
                  </div>
                )}

                {blocks.map((block, index) => (
                  <div 
                    key={block.id} 
                    draggable={dragEnabledIndex === index}
                    onDragStart={(e) => {
                      setDraggedIndex(index);
                      // Set drag image to a generic invisible image if we don't want the ghost, or leave default
                    }}
                    onDragOver={(e) => {
                      e.preventDefault(); // Necessary to allow dropping
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (draggedIndex === null || draggedIndex === index) return;
                      const newBlocks = [...blocks];
                      const draggedBlock = newBlocks[draggedIndex];
                      newBlocks.splice(draggedIndex, 1);
                      newBlocks.splice(index, 0, draggedBlock);
                      saveBlocks(newBlocks);
                      setDraggedIndex(null);
                      setDragEnabledIndex(null);
                    }}
                    onDragEnd={() => {
                      setDraggedIndex(null);
                      setDragEnabledIndex(null);
                    }}
                    className={`group relative bg-white border rounded-2xl shadow-sm transition-colors ${
                      draggedIndex === index ? 'opacity-50 border-dashed border-primary/50' : 'border-slate-200 hover:border-primary/40'
                    }`}
                  >
                    {/* Controls */}
                    <div className="absolute -left-12 top-1/2 -translate-y-1/2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div 
                        onMouseEnter={() => setDragEnabledIndex(index)}
                        onMouseLeave={() => setDragEnabledIndex(null)}
                        className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-primary hover:border-primary shadow-sm cursor-move flex items-center justify-center mb-2"
                        title="Drag to reorder"
                      >
                        <GripVertical className="w-4 h-4" />
                      </div>
                      <button onClick={() => moveBlock(index, 'up')} className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-primary hover:border-primary shadow-sm">
                        <MoveUp className="w-4 h-4" />
                      </button>
                      <button onClick={() => moveBlock(index, 'down')} className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-primary hover:border-primary shadow-sm">
                        <MoveDown className="w-4 h-4" />
                      </button>
                      <button onClick={() => deleteBlock(block.id)} className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-red-500 hover:border-red-500 shadow-sm mt-2">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-6">
                      {block.type === 'text' && (
                        <textarea
                          value={block.content}
                          onChange={(e) => updateBlockContent(block.id, e.target.value)}
                          placeholder="Start writing..."
                          className="w-full resize-none bg-transparent border-none outline-none focus:ring-0 text-slate-700 leading-relaxed min-h-[100px]"
                        />
                      )}
                      
                      {block.type === 'image' && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={block.content.url}
                              onChange={(e) => updateBlockContent(block.id, { ...block.content, url: e.target.value })}
                              placeholder="Image URL (e.g., https://example.com/img.png)"
                              className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary text-sm font-medium text-slate-700"
                            />
                            <div className="text-xs text-slate-400 font-bold uppercase px-2">OR</div>
                            <label className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-sm hover:bg-primary-deep transition-colors whitespace-nowrap">
                              <Upload className="w-4 h-4" /> Upload
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => handleImageUpload(block.id, e)} 
                              />
                            </label>
                          </div>
                          {block.content.url && (
                            <div className="rounded-xl overflow-hidden border border-slate-100 bg-slate-50 max-h-64 flex justify-center">
                              <img src={block.content.url} alt="Preview" className="object-contain" />
                            </div>
                          )}
                          <input
                            type="text"
                            value={block.content.caption}
                            onChange={(e) => updateBlockContent(block.id, { ...block.content, caption: e.target.value })}
                            placeholder="Caption (optional)..."
                            className="w-full text-center text-sm text-slate-500 bg-transparent border-none outline-none focus:ring-0 italic"
                          />
                        </div>
                      )}

                      {block.type === 'video' && (
                        <div className="space-y-4">
                          <input
                            type="text"
                            value={block.content.url}
                            onChange={(e) => updateBlockContent(block.id, { ...block.content, url: e.target.value })}
                            placeholder="Video URL (YouTube, Vimeo, or MP4 link)"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary text-sm font-medium text-slate-700"
                          />
                          <input
                            type="text"
                            value={block.content.caption}
                            onChange={(e) => updateBlockContent(block.id, { ...block.content, caption: e.target.value })}
                            placeholder="Caption (optional)..."
                            className="w-full text-center text-sm text-slate-500 bg-transparent border-none outline-none focus:ring-0 italic"
                          />
                        </div>
                      )}

                      {block.type === 'quiz' && (
                        <div className="space-y-6">
                          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                            <h3 className="font-bold text-slate-700 flex items-center gap-2">
                              <ListChecks className="w-5 h-5 text-indigo-500" /> Quiz Block
                            </h3>
                            <select
                              value={block.content.questionType}
                              onChange={(e) => {
                                const newType = e.target.value;
                                let newOptions = block.content.options;
                                let newCorrect = block.content.correctAnswer;
                                if (newType === 'true_false') {
                                  newOptions = ['True', 'False'];
                                  newCorrect = 'True';
                                } else if (newType === 'short_answer') {
                                  newOptions = [];
                                  newCorrect = '';
                                } else if (newType === 'multiple_choice' && block.content.questionType !== 'multiple_choice') {
                                  newOptions = ['Option 1', 'Option 2'];
                                  newCorrect = 'Option 1';
                                }
                                updateBlockContent(block.id, { 
                                  ...block.content, 
                                  questionType: newType,
                                  options: newOptions,
                                  correctAnswer: newCorrect
                                });
                              }}
                              className="text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:border-primary text-slate-700"
                            >
                              <option value="multiple_choice">Multiple Choice</option>
                              <option value="true_false">True / False</option>
                              <option value="short_answer">Short Answer</option>
                            </select>
                          </div>

                          <textarea
                            value={block.content.question}
                            onChange={(e) => updateBlockContent(block.id, { ...block.content, question: e.target.value })}
                            placeholder="Enter the question..."
                            className="w-full resize-none px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary text-slate-700 font-medium min-h-[80px]"
                          />

                          {block.content.questionType === 'multiple_choice' && (
                            <div className="space-y-3">
                              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Options (Select the correct answer)</label>
                              {block.content.options.map((opt: string, i: number) => (
                                <div key={i} className={`flex items-center gap-3 p-2 rounded-xl border ${block.content.correctAnswer === opt ? 'bg-green-50 border-green-200' : 'bg-white border-slate-200'}`}>
                                  <button 
                                    onClick={() => updateBlockContent(block.id, { ...block.content, correctAnswer: opt })}
                                    className={`p-1 rounded-full transition-colors ${block.content.correctAnswer === opt ? 'text-green-500' : 'text-slate-300 hover:text-slate-400'}`}
                                  >
                                    <CheckCircle2 className="w-5 h-5" />
                                  </button>
                                  <input
                                    type="text"
                                    value={opt}
                                    onChange={(e) => {
                                      const newOptions = [...block.content.options];
                                      const oldOpt = newOptions[i];
                                      newOptions[i] = e.target.value;
                                      let newCorrect = block.content.correctAnswer;
                                      if (newCorrect === oldOpt) newCorrect = e.target.value;
                                      updateBlockContent(block.id, { ...block.content, options: newOptions, correctAnswer: newCorrect });
                                    }}
                                    className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-sm font-medium text-slate-700"
                                  />
                                  <button 
                                    onClick={() => {
                                      if (block.content.options.length <= 2) return;
                                      const newOptions = block.content.options.filter((_: any, idx: number) => idx !== i);
                                      let newCorrect = block.content.correctAnswer;
                                      if (newCorrect === opt) newCorrect = newOptions[0];
                                      updateBlockContent(block.id, { ...block.content, options: newOptions, correctAnswer: newCorrect });
                                    }}
                                    disabled={block.content.options.length <= 2}
                                    className="p-1 text-slate-400 hover:text-red-500 disabled:opacity-30 transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              ))}
                              <button 
                                onClick={() => {
                                  const newOptions = [...block.content.options, `Option ${block.content.options.length + 1}`];
                                  updateBlockContent(block.id, { ...block.content, options: newOptions });
                                }}
                                className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-deep transition-colors p-2"
                              >
                                <PlusCircle className="w-4 h-4" /> Add Option
                              </button>
                            </div>
                          )}

                          {block.content.questionType === 'true_false' && (
                            <div className="flex gap-4">
                              {['True', 'False'].map((opt) => (
                                <button
                                  key={opt}
                                  onClick={() => updateBlockContent(block.id, { ...block.content, correctAnswer: opt })}
                                  className={`flex-1 py-3 rounded-xl font-bold border-2 transition-all ${
                                    block.content.correctAnswer === opt 
                                      ? 'bg-green-50 border-green-500 text-green-700' 
                                      : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          )}

                          {block.content.questionType === 'short_answer' && (
                            <div className="space-y-2">
                              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Correct Answer (Exact Match)</label>
                              <input
                                type="text"
                                value={block.content.correctAnswer}
                                onChange={(e) => updateBlockContent(block.id, { ...block.content, correctAnswer: e.target.value })}
                                placeholder="Enter the exact correct string..."
                                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-primary text-slate-700 font-medium"
                              />
                            </div>
                          )}

                          <div className="pt-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Feedback text (Shown after answer)</label>
                            <input
                              type="text"
                              value={block.content.feedback}
                              onChange={(e) => updateBlockContent(block.id, { ...block.content, feedback: e.target.value })}
                              placeholder="Explain why the answer is correct..."
                              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary text-sm font-medium text-slate-700"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                {/* Add Block Toolbar */}
                <div className="pt-8 pb-20 flex justify-center">
                  <div className="flex items-center gap-2 p-2 bg-white rounded-full shadow-md border border-slate-200">
                    <button 
                      onClick={() => handleAddBlock('text')}
                      className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-slate-100 text-sm font-bold text-slate-600 transition-colors"
                    >
                      <Type className="w-4 h-4 text-primary" /> Text Block
                    </button>
                    <div className="w-px h-6 bg-slate-200"></div>
                    <button 
                      onClick={() => handleAddBlock('image')}
                      className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-slate-100 text-sm font-bold text-slate-600 transition-colors"
                    >
                      <ImageIcon className="w-4 h-4 text-green-500" /> Image Block
                    </button>
                    <div className="w-px h-6 bg-slate-200"></div>
                    <button 
                      onClick={() => handleAddBlock('video')}
                      className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-slate-100 text-sm font-bold text-slate-600 transition-colors"
                    >
                      <Video className="w-4 h-4 text-red-500" /> Video Block
                    </button>
                    <div className="w-px h-6 bg-slate-200"></div>
                    <button 
                      onClick={() => handleAddBlock('quiz')}
                      className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-slate-100 text-sm font-bold text-slate-600 transition-colors"
                    >
                      <ListChecks className="w-4 h-4 text-indigo-500" /> Quiz Block
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-10 text-slate-400">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
              <BookOpen className="w-10 h-10 text-slate-300" />
            </div>
            <h2 className="text-2xl font-black text-slate-600 mb-2">No Lesson Selected</h2>
            <p className="max-w-sm font-medium">Select a lesson from the sidebar or create a new one to start writing content.</p>
          </div>
        )}
      </div>
    </div>
  );
}
