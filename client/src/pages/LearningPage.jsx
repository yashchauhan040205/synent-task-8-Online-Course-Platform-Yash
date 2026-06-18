import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { PlayCircle, CheckCircle, Circle, BookOpen, ShieldAlert, ArrowLeft } from 'lucide-react';

const LearningPage = () => {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState({ completedLessons: [], percentage: 0 });
  const [activeLesson, setActiveLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLearningDetails = async () => {
      try {
        const courseRes = await api.get(`/courses/${courseId}`);
        const currentCourse = courseRes.data.course;
        setCourse(currentCourse);

        const progressRes = await api.get(`/progress/${courseId}`);
        setProgress(progressRes.data.progress);

        if (currentCourse.modules?.length > 0) {
          const firstModule = currentCourse.modules[0];
          if (firstModule.lessons?.length > 0) {
            setActiveLesson(firstModule.lessons[0]);
          }
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Access denied or course not found.');
      } finally {
        setLoading(false);
      }
    };

    fetchLearningDetails();
  }, [courseId]);

  const toggleLessonCompletion = async (lessonId, currentStatus) => {
    try {
      const isCompleted = !currentStatus;
      const res = await api.put(`/progress/${courseId}`, {
        lessonId,
        isCompleted
      });

      if (res.data.success) {
        setProgress(res.data.progress);
      }
    } catch (err) {
      console.error('Error updating progress:', err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4 bg-slate-50">
        <ShieldAlert className="h-12 w-12 text-rose-500 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-800">Access Denied</h2>
        <p className="text-slate-550">{error}</p>
        <Link to="/dashboard" className="inline-block px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const isCompleted = (lessonId) => progress.completedLessons.includes(lessonId);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Title Header bar */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm z-10">
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="p-2 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-slate-850 hover:bg-slate-50 transition-colors shadow-sm">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-base font-bold text-slate-800 line-clamp-1">{course?.title}</h1>
            <p className="text-xs text-slate-500">Instructor: {course?.instructorName}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-4 w-full sm:max-w-xs shrink-0">
          <div className="flex-grow space-y-1">
            <div className="flex justify-between text-xs font-semibold text-slate-500">
              <span>Your Course Progress</span>
              <span className="text-indigo-650 font-mono font-bold">{progress.percentage}%</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${progress.percentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </header>

      {/* Classroom View */}
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-10">
        {/* Left Side: Video & Details */}
        <section className="lg:col-span-7 p-6 space-y-6 flex flex-col justify-start">
          {activeLesson ? (
            <div className="space-y-6">
              {/* Native HTML5 Video Player */}
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-slate-200 shadow-md relative">
                <video
                  key={activeLesson._id}
                  src={activeLesson.videoUrl}
                  controls
                  className="w-full h-full"
                  poster={course?.thumbnail}
                  autoPlay
                ></video>
              </div>

              {/* Title & Complete Checkbox */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-indigo-650 uppercase tracking-wider">Active Lecture</span>
                  <h2 className="text-lg font-bold text-slate-800">{activeLesson.title}</h2>
                  <p className="text-xs text-slate-500">Duration: {activeLesson.duration}</p>
                </div>

                {/* Mark Complete Checkbox */}
                <button
                  onClick={() => toggleLessonCompletion(activeLesson._id, isCompleted(activeLesson._id))}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 border transition-all duration-150 ${
                    isCompleted(activeLesson._id)
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-600 hover:bg-slate-50 hover:border-slate-250 hover:text-slate-650 shadow-sm'
                      : 'bg-indigo-600 border-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                  }`}
                >
                  {isCompleted(activeLesson._id) ? (
                    <>
                      <CheckCircle className="h-4.5 w-4.5 text-emerald-550" /> Completed
                    </>
                  ) : (
                    <>
                      <Circle className="h-4.5 w-4.5" /> Mark Completed
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 flex-grow text-slate-400 bg-white rounded-2xl border border-slate-200">
              <BookOpen className="h-12 w-12 mb-3" />
              <p className="text-sm font-semibold">Please select a lecture from the curriculum to start playing.</p>
            </div>
          )}
        </section>

        {/* Right Side: Syllabus Navigation */}
        <section className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-slate-200 bg-white p-6 space-y-6 overflow-y-auto max-h-[85vh] shadow-sm">
          <div>
            <h3 className="text-sm font-bold text-slate-850">Course Curriculum</h3>
            <p className="text-xs text-slate-500">Select lectures to watch and check completions.</p>
          </div>

          <div className="space-y-6">
            {course?.modules?.map((mod, modIdx) => (
              <div key={mod._id} className="space-y-2.5">
                <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Module {modIdx + 1}: {mod.title}
                </h4>

                <div className="space-y-1.5">
                  {mod.lessons?.map((les) => {
                    const active = activeLesson?._id === les._id;
                    const completed = isCompleted(les._id);

                    return (
                      <button
                        key={les._id}
                        onClick={() => setActiveLesson(les)}
                        className={`w-full text-left p-3 rounded-xl border flex items-start gap-3 transition-all ${
                          active
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-900 shadow-inner'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                        }`}
                      >
                        {/* Checkbox Icon */}
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLessonCompletion(les._id, completed);
                          }}
                          className="mt-0.5 cursor-pointer shrink-0"
                        >
                          {completed ? (
                            <CheckCircle className="h-4.5 w-4.5 text-emerald-500" />
                          ) : (
                            <Circle className="h-4.5 w-4.5 text-slate-350 hover:text-indigo-650" />
                          )}
                        </div>

                        {/* Title Info */}
                        <div className="space-y-1">
                          <span className={`text-xs font-semibold line-clamp-2 leading-relaxed ${active ? 'text-indigo-700' : 'text-slate-700'}`}>
                            {les.title}
                          </span>
                          <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                            <span>{les.duration}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default LearningPage;
