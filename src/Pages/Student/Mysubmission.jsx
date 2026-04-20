import React, { useState } from 'react';
import { Link } from 'react-router';
import {
  History,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Download,
  FileText,
  Calendar,
  User,
  BookOpen,
  AlertCircle,
  ChevronRight,
  Star,
  MessageCircle,
  Filter,
  Search
} from 'lucide-react';

const Mysubmission = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const submissions = [
    {
      id: 1,
      taskTitle: "React Component Architecture",
      taskDescription: "Create a reusable component library using React hooks",
      submittedAt: "2024-12-22T14:30:00",
      status: "accepted",
      grade: "A",
      marks: 92,
      feedback: "Excellent work! Great use of hooks and clean code structure.",
      teacher: "Prof. Sarah Johnson",
      answer: "https://github.com/student/react-component-library",
      submittedFile: "react-assignment.zip"
    },
    {
      id: 2,
      taskTitle: "Database Design Project",
      taskDescription: "Design a normalized database schema for e-commerce",
      submittedAt: "2024-12-24T10:15:00",
      status: "pending",
      grade: null,
      marks: null,
      feedback: null,
      teacher: "Dr. Michael Chen",
      answer: "https://drive.google.com/file/d/xyz123",
      submittedFile: "database-design.pdf"
    },
    {
      id: 3,
      taskTitle: "API Integration Assignment",
      taskDescription: "Build a weather app using public API",
      submittedAt: "2024-12-20T16:45:00",
      status: "rejected",
      grade: "C",
      marks: 65,
      feedback: "Good attempt but missing error handling and authentication. Please resubmit with improvements.",
      teacher: "Prof. Emily Brown",
      answer: "https://github.com/student/weather-app",
      submittedFile: "weather-app.zip"
    },
    {
      id: 4,
      taskTitle: "UI/UX Case Study",
      taskDescription: "Analyze popular app's user experience",
      submittedAt: "2024-12-25T09:20:00",
      status: "accepted",
      grade: "A+",
      marks: 98,
      feedback: "Outstanding analysis! Excellent recommendations and wireframes.",
      teacher: "Prof. David Wilson",
      answer: "https://docs.google.com/presentation/d/abc123",
      submittedFile: "ux-case-study.pdf"
    },
    {
      id: 5,
      taskTitle: "JavaScript Algorithms",
      taskDescription: "Implement sorting and searching algorithms",
      submittedAt: "2024-12-21T11:30:00",
      status: "pending",
      grade: null,
      marks: null,
      feedback: null,
      teacher: "Dr. Lisa Anderson",
      answer: "https://github.com/student/algorithms-project",
      submittedFile: "algorithms.js"
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'accepted': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const getGradeColor = (grade) => {
    if (!grade) return 'text-gray-600';
    if (grade === 'A+' || grade === 'A') return 'text-green-600';
    if (grade === 'B' || grade === 'B+') return 'text-blue-600';
    if (grade === 'C') return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = submission.taskTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          submission.teacher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || submission.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: submissions.length,
    accepted: submissions.filter(s => s.status === 'accepted').length,
    pending: submissions.filter(s => s.status === 'pending').length,
    rejected: submissions.filter(s => s.status === 'rejected').length,
    averageGrade: submissions.filter(s => s.marks).reduce((acc, s) => acc + (s.marks || 0), 0) / submissions.filter(s => s.marks).length || 0
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <History className="w-8 h-8 text-indigo-600" />
                My Submissions
              </h1>
              <p className="text-gray-600 mt-1">Track and manage all your assignment submissions</p>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by task or teacher..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-64"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                <option value="all">All Status</option>
                <option value="accepted">Accepted</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-indigo-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Submissions</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <FileText className="w-8 h-8 text-indigo-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Accepted</p>
                <p className="text-2xl font-bold text-green-600">{stats.accepted}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Pending Review</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Average Grade</p>
                <p className="text-2xl font-bold text-purple-600">{stats.averageGrade.toFixed(1)}%</p>
              </div>
              <Star className="w-8 h-8 text-purple-500" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {filteredSubmissions.length > 0 ? (
            filteredSubmissions.map((submission) => (
              <div key={submission.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(submission.status)}`}>
                          {getStatusIcon(submission.status)}
                          {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                        </span>
                        {submission.grade && (
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 ${getGradeColor(submission.grade)}`}>
                            <Star className="w-3 h-3" />
                            Grade: {submission.grade} ({submission.marks}%)
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {submission.taskTitle}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {submission.taskDescription}
                      </p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Submitted: {formatDate(submission.submittedAt)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{submission.teacher}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Download className="w-4 h-4" />
                          <span className="text-indigo-600 cursor-pointer hover:underline">
                            {submission.submittedFile}
                          </span>
                        </div>
                      </div>
                      {submission.feedback && (
                        <div className="bg-gray-50 rounded-lg p-3 mt-2">
                          <div className="flex items-start gap-2">
                            <MessageCircle className="w-4 h-4 text-indigo-500 mt-0.5" />
                            <div>
                              <p className="text-xs font-medium text-gray-700 mb-1">Teacher's Feedback:</p>
                              <p className="text-sm text-gray-600">{submission.feedback}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-row md:flex-col gap-2">
                      <button className="inline-flex items-center justify-center gap-1 px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                        View Submission
                      </button>
                      {submission.status === 'rejected' && (
                        <Link 
                          to={`/resubmit/${submission.id}`}
                          className="inline-flex items-center justify-center gap-1 px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                        >
                          <FileText className="w-4 h-4" />
                          Resubmit
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      )}
                      {submission.status === 'pending' && (
                        <button className="inline-flex items-center justify-center gap-1 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg cursor-not-allowed">
                          <Clock className="w-4 h-4" />
                          Awaiting Review
                        </button>
                      )}
                      {submission.status === 'accepted' && (
                        <button className="inline-flex items-center justify-center gap-1 px-4 py-2 text-sm font-medium text-green-600 bg-green-50 rounded-lg">
                          <CheckCircle className="w-4 h-4" />
                          Completed
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-1">No submissions found</h3>
              <p className="text-gray-500">You haven't submitted any assignments yet</p>
              <Link 
                to="/tasks"
                className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Browse Tasks
              </Link>
            </div>
          )}
        </div>

        {filteredSubmissions.length > 0 && (
          <div className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-900">Pro Tip</p>
                <p className="text-sm text-blue-700">
                  Review your rejected submissions carefully and resubmit with suggested improvements. 
                  Accepted submissions contribute to your final grade!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Mysubmission;