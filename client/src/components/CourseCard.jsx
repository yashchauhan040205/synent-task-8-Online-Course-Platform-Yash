import React from 'react';
import { Link } from 'react-router-dom';
import { User, BookOpen, IndianRupee } from 'lucide-react';

const CourseCard = ({ course }) => {
  const totalLessons = course.modules?.reduce((acc, mod) => acc + (mod.lessons?.length || 0), 0) || 0;

  return (
    <div className="glass glass-hover rounded-2xl overflow-hidden flex flex-col h-full shadow-sm">
      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 border-b border-slate-100">
        <img
          src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80'}
          alt={course.title}
          className="object-cover w-full h-full transform hover:scale-103 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 border border-indigo-100">
          Popular
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow space-y-3">
        <h3 className="text-base font-bold text-slate-800 line-clamp-1 hover:text-indigo-600 transition-colors">
          <Link to={`/courses/${course._id}`}>{course.title}</Link>
        </h3>
        
        <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        {/* Info badges */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2 border-t border-slate-100 mt-auto">
          <div className="flex items-center gap-1">
            <User className="h-3.5 w-3.5 text-indigo-500" />
            <span className="truncate max-w-[120px]">{course.instructorName}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
            <span>{totalLessons} lessons</span>
          </div>
        </div>

        {/* Footer info & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-4">
          <div className="flex items-center text-slate-800 font-extrabold text-lg">
            <IndianRupee className="h-4 w-4 text-slate-700" />
            <span>{course.price}</span>
          </div>
          <Link
            to={`/courses/${course._id}`}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-all duration-150 shadow-sm hover:shadow"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
