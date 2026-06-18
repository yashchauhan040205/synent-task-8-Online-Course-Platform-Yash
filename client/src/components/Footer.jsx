import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpenCheck, Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-100 border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & About */}
          <div className="space-y-4 col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-slate-900 tracking-tight">
              <div className="bg-indigo-600 p-1.5 rounded-lg flex items-center justify-center shadow-md shadow-indigo-600/10">
                <BookOpenCheck className="h-5 w-5 text-white" />
              </div>
              <span>Learn<span className="text-indigo-600">Hub</span></span>
            </Link>
            <p className="text-slate-500 text-sm max-w-sm">
              Empowering learners worldwide through affordable, high-quality coding courses and real-time project instruction. Set your own pace and achieve your career goals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-slate-800 text-xs font-bold tracking-wider uppercase mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-500 hover:text-slate-900 text-sm font-semibold transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/courses" className="text-slate-500 hover:text-slate-900 text-sm font-semibold transition-colors">All Courses</Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-slate-500 hover:text-slate-900 text-sm font-semibold transition-colors">Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h3 className="text-slate-800 text-xs font-bold tracking-wider uppercase mb-4">Contact</h3>
            <ul className="space-y-2 mb-4">
              <li className="flex items-center gap-2 text-slate-500 text-sm">
                <Mail className="h-4 w-4 text-indigo-500" /> support@learnhub.com
              </li>
            </ul>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-slate-700 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-700 transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-700 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-slate-400 text-xs gap-4">
          <p>© {new Date().getFullYear()} LearnHub Inc. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
