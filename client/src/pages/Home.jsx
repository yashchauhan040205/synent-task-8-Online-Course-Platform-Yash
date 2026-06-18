import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CourseCard from '../components/CourseCard';
import api from '../services/api';
import { Search, GraduationCap, Award, Compass, BookOpen } from 'lucide-react';

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses');
        if (res.data.success) {
          setCourses(res.data.courses);
        }
      } catch (err) {
        console.error('Error fetching courses:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const categories = ['All', 'Web Development', 'React', 'Node.js', 'Programming'];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructorName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      course.title.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      course.description.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-100 border-b border-slate-200/80 pt-20 pb-16 lg:pt-24">
        {/* Soft Indigo Gradient Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.05),transparent_50%)]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <div className="space-y-4 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
              🚀 Explore New Skills
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Learn Without Limits, <br />
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Lead With Knowledge
              </span>
            </h1>
            <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
              Unlock access to world-class online courses, structured learning modules, and expert-led tutorials. Build verified skills at your own pace.
            </p>
          </div>

          {/* Search Box */}
          <div className="max-w-xl mx-auto">
            <div className="relative flex items-center bg-white border border-slate-200 rounded-2xl p-1 shadow-sm focus-within:border-indigo-500/50 transition-colors">
              <Search className="h-5 w-5 text-slate-400 ml-3.5" />
              <input
                type="text"
                placeholder="What do you want to learn today?"
                className="w-full bg-transparent border-0 px-3 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button
                onClick={() => setSearchTerm(searchTerm)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors duration-150 shadow-md shadow-indigo-600/10"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass p-8 rounded-2xl flex gap-4 items-start shadow-sm">
            <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100/50">
              <GraduationCap className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800 mb-2">Expert Instructors</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Learn core technologies from industry experts with real-world developer experience.
              </p>
            </div>
          </div>
          <div className="glass p-8 rounded-2xl flex gap-4 items-start shadow-sm">
            <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100/50">
              <Award className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800 mb-2">Lifetime Access</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Enroll once and access syllabus lectures, videos, and materials indefinitely.
              </p>
            </div>
          </div>
          <div className="glass p-8 rounded-2xl flex gap-4 items-start shadow-sm">
            <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100/50">
              <Compass className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800 mb-2">Self-Paced Modules</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Track lesson completions with automatic progress metrics built into your dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Section & Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Explore Courses</h2>
            <p className="text-slate-500 text-sm">Choose from our curated courses to jumpstart your career.</p>
          </div>

          {/* Categories Pill Navigation */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all duration-150 ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600"></div>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="glass p-12 text-center rounded-2xl shadow-sm">
            <BookOpen className="h-10 w-10 text-slate-400 mx-auto mb-4" />
            <h3 className="text-base font-bold text-slate-800 font-sans">No courses found</h3>
            <p className="text-slate-500 text-sm mt-1">Try resetting your search query or selecting another category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
