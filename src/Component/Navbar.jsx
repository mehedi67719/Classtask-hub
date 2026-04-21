
import { Link } from "react-router";
import {
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  Inbox,
  History,
  LogOut,
  LogIn,
  GraduationCap,
  UserCircle,
  BookOpen,
  CheckSquare
} from "lucide-react";
import { AuthContext } from "./AuthContext";
import { useAuth } from "./UseAuth";

const Navbar = () => {
  const { profile, user, loading } = useAuth();





  if (loading) {
    return <p>loading...</p>
  }

  const role = profile?.role || "student";

  

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 border-b border-indigo-400/30 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">

          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2 shadow-md transition-transform group-hover:scale-105">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-lg md:text-xl tracking-tight">
              ClassTask<span className="text-yellow-300">Hub</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200 text-sm font-medium"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/tasks"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200 text-sm font-medium"
            >
              <ClipboardList className="w-4 h-4" />
              <span>Tasks</span>
            </Link>

            {role === "teacher" && (
              <>
                <Link
                  to="/create-task"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200 text-sm font-medium"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Create Task</span>
                </Link>

                <Link
                  to="/submissions"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200 text-sm font-medium relative"
                >
                  <Inbox className="w-4 h-4" />
                  <span>Submissions</span>
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-purple-700 text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                    3
                  </span>
                </Link>
              </>
            )}

            {role === "student" && (
              <>
                <Link
                  to="/my-submissions"
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/20 transition-all duration-200 text-sm font-medium"
                >
                  <History className="w-4 h-4" />
                  <span>My Submissions</span>
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5">
              {role === "teacher" ? (
                <>
                  <UserCircle className="w-4 h-4 text-yellow-300" />
                  <span className="text-xs text-white font-medium">Teacher</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-4 h-4 text-yellow-300" />
                  <span className="text-xs text-white font-medium">Student</span>
                </>
              )}
            </div>

            {user ? (
              <button className="flex items-center gap-2 bg-red-500/30 hover:bg-red-500/50 text-white px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium border border-red-500/50 backdrop-blur-sm">
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 bg-white text-purple-600 hover:bg-gray-100 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium shadow-md"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="md:hidden px-4 py-2 bg-purple-700/50 backdrop-blur-sm border-t border-indigo-400/30">
        <div className="flex justify-around">
          <Link to="/" className="flex flex-col items-center gap-1 text-white/70 hover:text-white transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-xs">Home</span>
          </Link>
          <Link to="/tasks" className="flex flex-col items-center gap-1 text-white/70 hover:text-white transition-colors">
            <ClipboardList className="w-5 h-5" />
            <span className="text-xs">Tasks</span>
          </Link>
          {role === "teacher" && (
            <Link to="/create-task" className="flex flex-col items-center gap-1 text-white/70 hover:text-white transition-colors">
              <PlusCircle className="w-5 h-5" />
              <span className="text-xs">Create</span>
            </Link>
          )}
          {role === "student" && (
            <Link to="/my-submissions" className="flex flex-col items-center gap-1 text-white/70 hover:text-white transition-colors">
              <CheckSquare className="w-5 h-5" />
              <span className="text-xs">Submit</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;