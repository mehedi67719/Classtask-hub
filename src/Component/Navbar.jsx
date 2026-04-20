import React from "react";
import { Link } from "react-router";
import { 
  LayoutDashboard, 
  ClipboardList, 
  PlusCircle, 
  Inbox, 
  Upload, 
  History, 
  LogOut, 
  LogIn,
  GraduationCap,
  Chalkboard
} from "lucide-react";

const Navbar = ({ user }) => {
  const role = user?.role || "student";

  return (
    <nav className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-2 shadow-md transition-transform group-hover:scale-105">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-lg md:text-xl tracking-tight">
              ClassTask<span className="text-indigo-400">Hub</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            <Link 
              to="/" 
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>

            <Link 
              to="/tasks" 
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium"
            >
              <ClipboardList className="w-4 h-4" />
              <span>Tasks</span>
            </Link>

            {role === "teacher" && (
              <>
                <Link 
                  to="/create-task" 
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Create Task</span>
                </Link>

                <Link 
                  to="/submissions" 
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium relative"
                >
                  <Inbox className="w-4 h-4" />
                  <span>Submissions</span>
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                    3
                  </span>
                </Link>
              </>
            )}

            {role === "student" && (
              <>
                <Link 
                  to="/my-submissions" 
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 text-sm font-medium"
                >
                  <History className="w-4 h-4" />
                  <span>My Submissions</span>
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
              {role === "teacher" ? (
                <>
                  <Chalkboard className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs text-gray-300 font-medium">Teacher</span>
                </>
              ) : (
                <>
                  <GraduationCap className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs text-gray-300 font-medium">Student</span>
                </>
              )}
            </div>

            {user ? (
              <button className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium border border-red-500/30">
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            ) : (
              <Link 
                to="/login" 
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium shadow-md"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="md:hidden px-4 py-2 bg-slate-800/50 border-t border-slate-700">
        <div className="flex justify-around">
          <Link to="/" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </Link>
          <Link to="/tasks" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
            <ClipboardList className="w-5 h-5" />
            <span className="text-xs">Tasks</span>
          </Link>
          {role === "teacher" && (
            <Link to="/create-task" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
              <PlusCircle className="w-5 h-5" />
              <span className="text-xs">Create</span>
            </Link>
          )}
          {role === "student" && (
            <Link to="/my-submissions" className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
              <Upload className="w-5 h-5" />
              <span className="text-xs">Submit</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;