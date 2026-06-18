import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { BookOpen, GraduationCap, Award, CheckCircle, Video, ArrowRight, User } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const location = useLocation();

  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    if (location.state?.enrollmentSuccess) {
      setShowNotification(true);
      window.history.replaceState({}, document.title);
      const timer = setTimeout(() => setShowNotification(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [location]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user || !user.enrolledCourses?.length) {
        setEnrolledCourses([]);
        setLoading(false);
        return;
      }

      try {
        const coursesRes = await api.get('/courses');
        const allCourses = coursesRes.data.courses;

        const userEnrolled = allCourses.filter((course) =>
          user.enrolledCourses.includes(course._id)
        );

        const progressRequests = userEnrolled.map(async (course) => {
          try {
            const progressRes = await api.get(`/progress/${course._id}`);
            return {
              ...course,
              progress: progressRes.data.progress
            };
          } catch (err) {
            return {
              ...course,
              progress: { percentage: 0, completedLessons: [] }
            };
          }
        });

        const coursesWithProgress = await Promise.all(progressRequests);
        setEnrolledCourses(coursesWithProgress);
      } catch (err) {
        console.error('Error fetching dashboard info:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user]);

  const coursesCompletedCount = enrolledCourses.filter(c => c.progress?.percentage === 100).length;
  const avgProgress = enrolledCourses.length
    ? Math.round(enrolledCourses.reduce((acc, curr) => acc + (curr.progress?.percentage || 0), 0) / enrolledCourses.length)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 bg-slate-50">
      {/* Success Notification Banner */}
      {showNotification && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center justify-between text-emerald-800 text-sm shadow-sm animate-pulse">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
            <span><strong>Success!</strong> Your enrollment was processed. Welcome to the course!</span>
          </div>
          <button onClick={() => setShowNotification(false)} className="text-emerald-500 hover:text-emerald-800 font-bold ml-4">✕</button>
        </div>
      )}

      {/* Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Student Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">
            Welcome back, <strong>{user?.name}</strong>! Keep learning to upgrade your developer career.
          </p>
        </div>
        <Link
          to="/profile"
          className="self-start px-4 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-1.5 shadow-sm"
        >
          <User className="h-4 w-4 text-indigo-500" /> Edit Profile
        </Link>
      </div>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div className="glass p-6 rounded-2xl border border-slate-200 bg-white flex items-center gap-4 shadow-sm">
          <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
            <BookOpen className="h-6 w-6 text-indigo-600" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Enrolled Courses</span>
            <h3 className="text-2xl font-black text-slate-800 mt-0.5">{enrolledCourses.length}</h3>
          </div>
        </div>
        <div className="glass p-6 rounded-2xl border border-slate-200 bg-white flex items-center gap-4 shadow-sm">
          <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
            <CheckCircle className="h-6 w-6 text-indigo-600" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Completed Courses</span>
            <h3 className="text-2xl font-black text-slate-800 mt-0.5">{coursesCompletedCount}</h3>
          </div>
        </div>
        <div className="glass p-6 rounded-2xl border border-slate-200 bg-white flex items-center gap-4 shadow-sm">
          <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
            <GraduationCap className="h-6 w-6 text-indigo-600" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Average Progress</span>
            <h3 className="text-2xl font-black text-slate-800 mt-0.5">{avgProgress}%</h3>
          </div>
        </div>
      </section>

      {/* Enrolled Courses Grid */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Your Courses</h2>
          <p className="text-slate-500 text-sm">Jump back into where you left off in your modules.</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600"></div>
          </div>
        ) : enrolledCourses.length === 0 ? (
          <div className="glass p-12 text-center rounded-2xl border border-slate-200 max-w-2xl mx-auto bg-white shadow-sm space-y-4">
            <Video className="h-10 w-10 text-slate-400 mx-auto" />
            <div>
              <h3 className="text-base font-bold text-slate-800 font-sans">You are not enrolled in any courses</h3>
              <p className="text-slate-500 text-sm mt-1">Explore our catalog of web bootstrap and programming courses.</p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm"
            >
              Browse Courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {enrolledCourses.map((course) => (
              <div key={course._id} className="glass border border-slate-200 bg-white rounded-2xl overflow-hidden flex flex-col md:flex-row h-full shadow-sm">
                {/* Thumbnail */}
                <div className="relative aspect-video md:w-44 shrink-0 bg-slate-100 border-r border-slate-200">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                </div>

                {/* Info & Progress */}
                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-800 line-clamp-1">{course.title}</h3>
                    <p className="text-xs text-slate-500">Instructor: {course.instructorName}</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-slate-500">
                      <span>Progress</span>
                      <span className="text-indigo-600">{course.progress?.percentage || 0}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 transition-all duration-300"
                        style={{ width: `${course.progress?.percentage || 0}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link
                    to={`/learning/${course._id}`}
                    className="w-full text-center py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-all flex items-center justify-center gap-1.5"
                  >
                    Continue Learning <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
