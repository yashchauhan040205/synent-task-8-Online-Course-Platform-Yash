import React, { useState, useEffect } from 'react';
import api from '../services/api';
import CourseCard from '../components/CourseCard';
import { BookOpen, Search, Filter } from 'lucide-react';

const CourseListing = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const getCourses = async () => {
      try {
        const res = await api.get('/courses');
        if (res.data.success) {
          setCourses(res.data.courses);
        }
      } catch (error) {
        console.error('Error fetching courses:', error.message);
      } finally {
        setLoading(false);
      }
    };
    getCourses();
  }, []);

  const categories = ['All', 'Web Development', 'React', 'Node.js', 'Programming'];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.description.toLowerCase().includes(search.toLowerCase()) ||
      course.instructorName.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' ||
      course.title.toLowerCase().includes(category.toLowerCase()) ||
      course.description.toLowerCase().includes(category.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">All Courses</h1>
        <p className="text-slate-500 text-sm mt-1">Browse through our library of top courses and find the perfect match for your skills.</p>
      </div>

      {/* Filters bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search */}
        <div className="relative w-full md:max-w-md bg-white border border-slate-200 rounded-xl px-4 py-2.5 flex items-center focus-within:border-indigo-500/50 transition-colors shadow-sm">
          <Search className="h-4 w-4 text-slate-400 mr-2" />
          <input
            type="text"
            placeholder="Search by title, instructor, or topic..."
            className="w-full bg-transparent border-0 p-0 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          <Filter className="h-4 w-4 text-slate-400 shrink-0 hidden md:block" />
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:block mr-2">Categories:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all duration-150 ${
                category === cat
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600"></div>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="glass p-12 text-center rounded-2xl shadow-sm">
          <BookOpen className="h-10 w-10 text-slate-400 mx-auto mb-4" />
          <h3 className="text-base font-bold text-slate-800 font-sans">No courses match your query</h3>
          <p className="text-slate-500 text-sm mt-1">Try resetting search strings or category filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseListing;
