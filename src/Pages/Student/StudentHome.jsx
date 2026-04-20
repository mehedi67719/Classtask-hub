import React, { useState } from 'react';
import { Link } from 'react-router';
import {
  LayoutDashboard,
  BookOpen,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Calendar,
  Award,
  FileText,
  Users,
  Bell,
  ChevronRight,
  Star,
  BarChart3,
  Activity,
  Target,
  Zap
} from 'lucide-react';

const StudentHome = () => {
  const [studentName] = useState("Alex Thompson");
  const [studentClass] = useState("Computer Science - Year 3");

  const stats = {
    totalTasks: 12,
    completedTasks: 8,
    pendingTasks: 3,
    overdueTasks: 1,
    averageGrade: 85.5,
    attendance: 94
  };

  const recentTasks = [
    {
      id: 1,
      title: "React Component Architecture",
      deadline: "2024-12-25T23:59:59",
      status: "pending",
      priority: "high",
      progress: 75
    },
    {
      id: 2,
      title: "Database Design Project",
      deadline: "2024-12-28T23:59:59",
      status: "in-progress",
      priority: "medium",
      progress: 40
    },
    {
      id: 3,
      title: "API Integration Assignment",
      deadline: "2024-12-22T23:59:59",
      status: "overdue",
      priority: "urgent",
      progress: 0
    },
    {
      id: 4,
      title: "JavaScript Algorithms",
      deadline: "2024-12-24T23:59:59",
      status: "completed",
      priority: "low",
      progress: 100
    }
  ];

  const upcomingDeadlines = [
    { id: 1, title: "API Integration Assignment", daysLeft: 1, subject: "Web Development" },
    { id: 2, title: "JavaScript Algorithms", daysLeft: 3, subject: "Programming" },
    { id: 3, title: "React Component Architecture", daysLeft: 4, subject: "Frontend" },
    { id: 4, title: "Database Design Project", daysLeft: 7, subject: "Database" }
  ];

  const recentSubmissions = [
    { id: 1, title: "UI/UX Case Study", submittedAt: "2024-12-20", grade: "A", marks: 92, status: "accepted" },
    { id: 2, title: "Data Structures Assignment", submittedAt: "2024-12-18", grade: "B+", marks: 85, status: "accepted" },
    { id: 3, title: "Cloud Computing Project", submittedAt: "2024-12-15", grade: "A-", marks: 88, status: "accepted" }
  ];

  const achievements = [
    { id: 1, title: "Quick Learner", description: "Submitted 5 tasks early", icon: "⚡" },
    { id: 2, title: "Perfect Score", description: "Got 100% in 2 assignments", icon: "🎯" },
    { id: 3, title: "Consistency", description: "Submitted 10 tasks on time", icon: "📅" }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'urgent': return 'text-red-600 bg-red-50';
      case 'high': return 'text-orange-600 bg-orange-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getDaysLeft = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <LayoutDashboard className="w-8 h-8 text-indigo-600" />
                Student Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Welcome back, <span className="font-semibold text-indigo-600">{studentName}</span>! Ready to learn today?
              </p>
              <p className="text-sm text-gray-500">{studentClass}</p>
            </div>
            <div className="flex gap-3">
              <button className="relative p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <Link to="/tasks" className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
                <BookOpen className="w-4 h-4" />
                Browse Tasks
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-indigo-500 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Tasks</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalTasks}</p>
              </div>
              <BookOpen className="w-8 h-8 text-indigo-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-green-500 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Completed</p>
                <p className="text-2xl font-bold text-green-600">{stats.completedTasks}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-yellow-500 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingTasks}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-purple-500 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Average Grade</p>
                <p className="text-2xl font-bold text-purple-600">{stats.averageGrade}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-500" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-indigo-600" />
                  Recent Tasks
                </h2>
                <Link to="/tasks" className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                  View all <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {recentTasks.map((task) => (
                  <div key={task.id} className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-medium text-gray-900">{task.title}</h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(task.status)}`}>
                            {task.status}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>Due: {new Date(task.deadline).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{getDaysLeft(task.deadline)} days left</span>
                          </div>
                        </div>
                        {task.status !== 'completed' && (
                          <div className="mt-3">
                            <div className="flex justify-between text-xs text-gray-600 mb-1">
                              <span>Progress</span>
                              <span>{task.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-indigo-600 rounded-full h-2 transition-all duration-500"
                                style={{ width: `${task.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>
                      <Link 
                        to={`/task/${task.id}`}
                        className="inline-flex items-center justify-center gap-1 px-3 py-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors"
                      >
                        {task.status === 'completed' ? 'View' : 'Continue'}
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-indigo-600" />
                Upcoming Deadlines
              </h2>
              <div className="space-y-3">
                {upcomingDeadlines.map((deadline) => (
                  <div key={deadline.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{deadline.title}</p>
                      <p className="text-xs text-gray-500">{deadline.subject}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-semibold ${deadline.daysLeft <= 2 ? 'text-red-600' : 'text-orange-600'}`}>
                        {deadline.daysLeft} days left
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/tasks" className="mt-4 text-sm text-indigo-600 hover:text-indigo-700 flex items-center justify-center gap-1">
                View all deadlines
              </Link>
            </div>

            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-sm p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-yellow-300" />
                <h2 className="text-lg font-semibold">Quick Stats</h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-90">Attendance Rate</span>
                  <span className="font-bold text-lg">{stats.attendance}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-90">Completion Rate</span>
                  <span className="font-bold text-lg">{Math.round((stats.completedTasks / stats.totalTasks) * 100)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm opacity-90">Overall Performance</span>
                  <span className="font-bold text-lg">Excellent</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-indigo-600" />
              Recent Achievements
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="text-center p-3 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg">
                  <div className="text-2xl mb-1">{achievement.icon}</div>
                  <p className="font-semibold text-gray-900 text-sm">{achievement.title}</p>
                  <p className="text-xs text-gray-500">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-indigo-600" />
              Recent Submissions
            </h2>
            <div className="space-y-3">
              {recentSubmissions.map((submission) => (
                <div key={submission.id} className="flex items-center justify-between p-3 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{submission.title}</p>
                    <p className="text-xs text-gray-500">Submitted: {submission.submittedAt}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-600">{submission.grade}</p>
                    <p className="text-xs text-gray-500">{submission.marks}%</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/my-submissions" className="mt-4 text-sm text-indigo-600 hover:text-indigo-700 flex items-center justify-center gap-1">
              View all submissions
            </Link>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900">Study Tips</p>
              <p className="text-sm text-blue-700">
                You have {stats.pendingTasks} pending tasks. Focus on completing high-priority assignments first!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentHome;