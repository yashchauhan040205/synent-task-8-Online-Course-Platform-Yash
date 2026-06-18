import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { PlayCircle, Trash2, Plus, Edit, ArrowLeft, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Mode state: 'list' | 'create' | 'edit' | 'syllabus'
  const [mode, setMode] = useState('list');
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Form states
  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    price: '',
    thumbnail: '',
    instructorName: ''
  });

  const [moduleTitle, setModuleTitle] = useState('');
  const [lessonForm, setLessonForm] = useState({
    title: '',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    duration: '10 mins'
  });
  const [activeModuleId, setActiveModuleId] = useState('');

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get('/courses');
      if (res.data.success) {
        setCourses(res.data.courses);
      }
    } catch (err) {
      setError('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/courses', courseForm);
      if (res.data.success) {
        fetchCourses();
        setMode('list');
        resetCourseForm();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create course');
    }
  };

  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/courses/${selectedCourse._id}`, courseForm);
      if (res.data.success) {
        fetchCourses();
        setMode('list');
        resetCourseForm();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update course');
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return;
    try {
      const res = await api.delete(`/courses/${id}`);
      if (res.data.success) {
        fetchCourses();
      }
    } catch (err) {
      setError('Failed to delete course');
    }
  };

  const handleAddModule = async (e) => {
    e.preventDefault();
    if (!moduleTitle) return;
    try {
      const res = await api.post(`/courses/${selectedCourse._id}/modules`, { title: moduleTitle });
      if (res.data.success) {
        setSelectedCourse(res.data.course);
        setModuleTitle('');
        fetchCourses();
      }
    } catch (err) {
      setError('Failed to add module');
    }
  };

  const handleDeleteModule = async (moduleId) => {
    if (!window.confirm('Delete this module and all its lessons?')) return;
    try {
      const res = await api.delete(`/courses/${selectedCourse._id}/modules/${moduleId}`);
      if (res.data.success) {
        setSelectedCourse(res.data.course);
        fetchCourses();
      }
    } catch (err) {
      setError('Failed to delete module');
    }
  };

  const handleAddLesson = async (e, moduleId) => {
    e.preventDefault();
    if (!lessonForm.title || !lessonForm.videoUrl || !lessonForm.duration) return;
    try {
      const res = await api.post(`/courses/${selectedCourse._id}/modules/${moduleId}/lessons`, lessonForm);
      if (res.data.success) {
        setSelectedCourse(res.data.course);
        setLessonForm({
          title: '',
          videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
          duration: '10 mins'
        });
        setActiveModuleId('');
        fetchCourses();
      }
    } catch (err) {
      setError('Failed to add lesson');
    }
  };

  const handleDeleteLesson = async (moduleId, lessonId) => {
    if (!window.confirm('Delete this lesson?')) return;
    try {
      const res = await api.delete(`/courses/${selectedCourse._id}/modules/${moduleId}/lessons/${lessonId}`);
      if (res.data.success) {
        setSelectedCourse(res.data.course);
        fetchCourses();
      }
    } catch (err) {
      setError('Failed to delete lesson');
    }
  };

  const enterEditMode = (course) => {
    setSelectedCourse(course);
    setCourseForm({
      title: course.title,
      description: course.description,
      price: course.price,
      thumbnail: course.thumbnail,
      instructorName: course.instructorName
    });
    setMode('edit');
  };

  const enterSyllabusMode = (course) => {
    setSelectedCourse(course);
    setMode('syllabus');
  };

  const resetCourseForm = () => {
    setCourseForm({
      title: '',
      description: '',
      price: '',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
      instructorName: ''
    });
    setSelectedCourse(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Title */}
      <div className="border-b border-slate-900 pb-6 flex justify-between items-center gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Manage Courses</h1>
          <p className="text-slate-400 text-sm mt-1">Configure study syllabi, edit lesson links, or delete old courses.</p>
        </div>

        {mode !== 'list' && (
          <button
            onClick={() => {
              setMode('list');
              resetCourseForm();
            }}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors flex items-center gap-1"
          >
            <ArrowLeft className="h-4.5 w-4.5" /> Back
          </button>
        )}
      </div>

      {error && (
        <div className="bg-rose-950/30 border border-rose-900/50 p-4 rounded-xl text-rose-400 text-sm flex gap-2">
          <span>{error}</span>
        </div>
      )}

      {/* 1. COURSES LIST VIEW */}
      {mode === 'list' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-white">Course Directory</h2>
            <button
              onClick={() => {
                resetCourseForm();
                setMode('create');
              }}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-colors flex items-center gap-1.5 shadow-lg shadow-violet-900/20"
            >
              <Plus className="h-4 w-4" /> Add Course
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-500"></div>
            </div>
          ) : courses.length === 0 ? (
            <p className="text-slate-500 text-sm text-center py-10">No courses available. Click Add Course to create one.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {courses.map((course) => (
                <div key={course._id} className="glass p-6 rounded-2xl border border-slate-900 flex flex-col md:flex-row gap-6 items-start justify-between shadow-lg">
                  <div className="flex gap-4 items-start">
                    <img src={course.thumbnail} alt={course.title} className="w-24 h-16 rounded-lg object-cover bg-slate-900 border border-slate-850 shrink-0" />
                    <div className="space-y-1">
                      <h3 className="font-bold text-white text-base line-clamp-1">{course.title}</h3>
                      <p className="text-xs text-slate-500">Instructor: {course.instructorName}</p>
                      <p className="text-xs text-violet-400 font-semibold">Price: ₹{course.price}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
                    <button
                      onClick={() => enterSyllabusMode(course)}
                      className="px-3 py-2 text-xs font-semibold rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                    >
                      Syllabus
                    </button>
                    <button
                      onClick={() => enterEditMode(course)}
                      className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                      title="Edit details"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteCourse(course._id)}
                      className="p-2 rounded-lg bg-rose-950/20 border border-rose-900/30 text-rose-400 hover:text-white hover:bg-rose-600 transition-colors"
                      title="Delete course"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 2. CREATE/EDIT COURSE FORM */}
      {(mode === 'create' || mode === 'edit') && (
        <form onSubmit={mode === 'create' ? handleCreateCourse : handleUpdateCourse} className="glass p-8 rounded-2xl border border-slate-900 space-y-6 max-w-3xl mx-auto shadow-2xl">
          <h2 className="text-xl font-bold text-white">{mode === 'create' ? 'Create New Course' : 'Edit Course Details'}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Course Title</label>
              <input
                type="text"
                placeholder="e.g. React complete Guide"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:border-violet-500/50"
                value={courseForm.title}
                onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Instructor Name</label>
              <input
                type="text"
                placeholder="e.g. John Smith"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:border-violet-500/50"
                value={courseForm.instructorName}
                onChange={(e) => setCourseForm({ ...courseForm, instructorName: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Price (INR)</label>
              <input
                type="number"
                placeholder="e.g. 499"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:border-violet-500/50"
                value={courseForm.price}
                onChange={(e) => setCourseForm({ ...courseForm, price: e.target.value })}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Thumbnail Image URL</label>
              <input
                type="url"
                placeholder="https://example.com/image.jpg"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:border-violet-500/50"
                value={courseForm.thumbnail}
                onChange={(e) => setCourseForm({ ...courseForm, thumbnail: e.target.value })}
                required
              />
            </div>
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Course Description</label>
              <textarea
                rows="4"
                placeholder="Enter detailed description..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:border-violet-500/50"
                value={courseForm.description}
                onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-lg shadow-violet-900/20"
          >
            {mode === 'create' ? 'Create Course' : 'Save Changes'}
          </button>
        </form>
      )}

      {/* 3. SYLLABUS BUILDER MODE */}
      {mode === 'syllabus' && selectedCourse && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Syllabus view */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center bg-slate-900/30 p-4 rounded-xl border border-slate-900">
              <span className="text-sm font-bold text-slate-300">Course Syllabus: {selectedCourse.title}</span>
              <span className="text-xs text-violet-400 bg-violet-950/40 px-2 py-0.5 rounded-full border border-violet-900/40 font-semibold">
                {selectedCourse.modules?.length || 0} Modules
              </span>
            </div>

            {selectedCourse.modules?.length === 0 ? (
              <p className="text-slate-500 text-sm py-6 text-center border border-dashed border-slate-800 rounded-xl">No modules built yet. Create one on the right side.</p>
            ) : (
              <div className="space-y-4">
                {selectedCourse.modules.map((mod, modIdx) => (
                  <div key={mod._id} className="glass p-5 rounded-2xl border border-slate-900 space-y-4 shadow-md">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-white text-base">Module {modIdx + 1}: {mod.title}</h3>
                      <button
                        onClick={() => handleDeleteModule(mod._id)}
                        className="text-xs text-rose-400 hover:text-rose-300 font-semibold"
                      >
                        Remove Module
                      </button>
                    </div>

                    {/* Lessons list */}
                    <div className="space-y-2.5 pl-4 border-l border-slate-800">
                      {mod.lessons?.length === 0 ? (
                        <p className="text-slate-600 text-xs py-1">No lessons in this module. Add a lesson below.</p>
                      ) : (
                        mod.lessons.map((les) => (
                          <div key={les._id} className="flex items-center justify-between text-xs text-slate-300 py-1.5">
                            <span className="line-clamp-1">{les.title} ({les.duration})</span>
                            <button
                              onClick={() => handleDeleteLesson(mod._id, les._id)}
                              className="text-rose-500 hover:text-rose-300"
                            >
                              ✕
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Add Lesson Form toggler */}
                    {activeModuleId === mod._id ? (
                      <form onSubmit={(e) => handleAddLesson(e, mod._id)} className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 space-y-3 mt-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Lesson Title</label>
                          <input
                            type="text"
                            placeholder="e.g. Setting up node"
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 text-xs focus:border-violet-500/50"
                            value={lessonForm.title}
                            onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Video URL</label>
                            <input
                              type="url"
                              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 text-xs focus:border-violet-500/50"
                              value={lessonForm.videoUrl}
                              onChange={(e) => setLessonForm({ ...lessonForm, videoUrl: e.target.value })}
                              required
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Duration</label>
                            <input
                              type="text"
                              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 text-xs focus:border-violet-500/50"
                              value={lessonForm.duration}
                              onChange={(e) => setLessonForm({ ...lessonForm, duration: e.target.value })}
                              required
                            />
                          </div>
                        </div>
                        <div className="flex gap-2 justify-end pt-2">
                          <button
                            type="button"
                            onClick={() => setActiveModuleId('')}
                            className="px-3 py-1.5 rounded-lg text-[10px] font-semibold text-slate-400 hover:text-white"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-[10px] font-semibold"
                          >
                            Save Lesson
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        onClick={() => setActiveModuleId(mod._id)}
                        className="text-xs text-violet-400 hover:text-violet-300 font-semibold flex items-center gap-1 mt-4"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add Lesson
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Module Form Panel */}
          <div className="glass p-6 rounded-2xl border border-slate-900 space-y-6 self-start shadow-md">
            <h3 className="text-base font-bold text-white">Add Module</h3>

            <form onSubmit={handleAddModule} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Module Title</label>
                <input
                  type="text"
                  placeholder="e.g. Getting started with css"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm focus:border-violet-500/50"
                  value={moduleTitle}
                  onChange={(e) => setModuleTitle(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-violet-900/10"
              >
                <Plus className="h-4 w-4" /> Save Module
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageCourses;
