import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { User, BookOpen, IndianRupee, ShieldAlert, Award, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        if (res.data.success) {
          setCourse(res.data.course);
        }
      } catch (err) {
        setError('Failed to load course details.');
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const totalLessons = course?.modules?.reduce((acc, mod) => acc + (mod.lessons?.length || 0), 0) || 0;
  const isEnrolled = user?.enrolledCourses?.includes(id);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleEnrollment = async () => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/courses/${id}` } } });
      return;
    }

    setError('');
    setEnrolling(true);

    try {
      const orderRes = await api.post('/payments/order', { courseId: id });
      
      if (!orderRes.data.success) {
        throw new Error(orderRes.data.message || 'Failed to initialize checkout');
      }

      const { order, isMock, key } = orderRes.data;

      if (isMock) {
        const verifyRes = await api.post('/payments/verify', {
          isMock: true,
          courseId: id
        });

        if (verifyRes.data.success) {
          await refreshUser();
          setEnrolling(false);
          navigate('/dashboard', { state: { enrollmentSuccess: true } });
        } else {
          throw new Error('Mock enrollment verification failed');
        }
        return;
      }

      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error('Razorpay SDK failed to load. Are you connected to the internet?');
      }

      const options = {
        key: key,
        amount: order.amount,
        currency: order.currency,
        name: 'LearnHub',
        description: `Enroll in ${course.title}`,
        order_id: order.id,
        prefill: {
          name: user.name,
          email: user.email
        },
        theme: {
          color: '#4f46e5' // Indigo-600
        },
        handler: async function (response) {
          try {
            setEnrolling(true);
            const verifyRes = await api.post('/payments/verify', {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              courseId: id,
              isMock: false
            });

            if (verifyRes.data.success) {
              await refreshUser();
              navigate('/dashboard', { state: { enrollmentSuccess: true } });
            } else {
              throw new Error('Payment signature verification failed.');
            }
          } catch (err) {
            setError(err.message || 'Payment verification failed.');
          } finally {
            setEnrolling(false);
          }
        },
        modal: {
          ondismiss: function () {
            setEnrolling(false);
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Checkout failed. Please try again.');
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error && !course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4 bg-slate-50">
        <ShieldAlert className="h-12 w-12 text-rose-500 mx-auto" />
        <h2 className="text-2xl font-bold text-slate-800">Error Occurred</h2>
        <p className="text-slate-550">{error}</p>
        <Link to="/" className="inline-block px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-24 bg-slate-50">
      {/* Banner Area */}
      <section className="bg-slate-100 border-b border-slate-200 py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(99,102,241,0.03),transparent_50%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center relative z-10">
          <div className="lg:col-span-2 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
              ⚡ Syllabus Outline
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">{course.title}</h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">{course.description}</p>
            
            <div className="flex flex-wrap gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <User className="h-4.5 w-4.5 text-indigo-600" />
                <span>Instructor: <strong>{course.instructorName}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4.5 w-4.5 text-indigo-600" />
                <span>Lifetime Access</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4.5 w-4.5 text-indigo-600" />
                <span>{totalLessons} Lectures</span>
              </div>
            </div>
          </div>

          {/* Checkout Card */}
          <div className="glass p-6 rounded-2xl border border-slate-200 flex flex-col space-y-6 self-start shadow-sm bg-white">
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
              <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-slate-500 text-sm font-semibold">Course Price</span>
                <span className="text-2xl font-extrabold text-slate-900 flex items-center">
                  <IndianRupee className="h-5 w-5 text-indigo-600" /> {course.price}
                </span>
              </div>

              {error && (
                <div className="bg-rose-50 border border-rose-200 p-3 rounded-lg text-rose-600 text-xs flex gap-2">
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-rose-500" />
                  <span>{error}</span>
                </div>
              )}

              {isEnrolled ? (
                <Link
                  to={`/learning/${id}`}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-center text-sm flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  Go to Classroom <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button
                  onClick={handleEnrollment}
                  disabled={enrolling}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  {enrolling ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                  ) : (
                    <>Enroll Now (Razorpay Test)</>
                  )}
                </button>
              )}
            </div>

            <div className="text-slate-400 text-xs text-center border-t border-slate-100 pt-4 space-y-1">
              <p>✔ Includes 7-day money-back guarantee</p>
              <p>✔ Access on mobile, laptop, and tablet</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-1">Course Curriculum</h2>
            <p className="text-slate-500 text-sm">Explore the modules and video lectures included in this curriculum.</p>
          </div>

          {course.modules?.length === 0 ? (
            <p className="text-slate-500 text-sm">Syllabus details are currently being finalized.</p>
          ) : (
            <div className="space-y-4">
              {course.modules.map((mod, modIdx) => (
                <div key={mod._id} className="glass p-5 rounded-2xl border border-slate-200 space-y-3 bg-white shadow-sm">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-bold text-slate-800">
                      Module {modIdx + 1}: {mod.title}
                    </h3>
                    <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100 font-semibold">
                      {mod.lessons?.length || 0} Lectures
                    </span>
                  </div>

                  <ul className="divide-y divide-slate-100">
                    {mod.lessons.map((les, lesIdx) => (
                      <li key={les._id} className="flex justify-between items-center py-2.5 text-sm">
                        <div className="flex items-center gap-2.5 text-slate-600">
                          <span className="text-slate-400 text-xs font-mono">{modIdx + 1}.{lesIdx + 1}</span>
                          <span className="line-clamp-1">{les.title}</span>
                        </div>
                        <span className="text-slate-400 text-xs font-mono">{les.duration}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Benefits Sidebar */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl border border-slate-200 bg-white space-y-4 shadow-sm">
            <h3 className="text-base font-bold text-slate-800">What You'll Earn</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li className="flex gap-2">
                <Award className="h-5 w-5 text-indigo-500 shrink-0" />
                <span>Verified Certificate of Completion from LearnHub</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="h-5 w-5 text-indigo-500 shrink-0" />
                <span>Full access to source codes and repositories</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="h-5 w-5 text-indigo-500 shrink-0" />
                <span>Interactive modules and progress metrics</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CourseDetails;
