import React, { useState } from 'react';
import { Link } from 'react-router';
import {
  Inbox,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Download,
  FileText,
  Calendar,
  User,
  Search,
  Filter,
  ChevronDown,
  MessageCircle,
  Star,
  AlertCircle,
  TrendingUp,
  Users,
  Award
} from 'lucide-react';

const Submissions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterTask, setFilterTask] = useState('all');
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [grade, setGrade] = useState('');

  const submissions = [
    {
      id: 1,
      taskTitle: "React Component Architecture",
      studentName: "Alex Thompson",
      studentEmail: "alex@example.com",
      submittedAt: "2024-12-22T14:30:00",
      status: "pending",
      grade: null,
      marks: null,
      feedback: null,
      answer: "https://github.com/alex/react-component-library",
      attachment: "react-assignment.zip",
      submittedDate: "2024-12-22"
    },
    {
      id: 2,
      taskTitle: "React Component Architecture",
      studentName: "Emily Davis",
      studentEmail: "emily@example.com",
      submittedAt: "2024-12-21T10:15:00",
      status: "accepted",
      grade: "A",
      marks: 92,
      feedback: "Excellent work! Great use of hooks and clean code structure.",
      answer: "https://github.com/emily/react-components",
      attachment: "react-submission.zip",
      submittedDate: "2024-12-21"
    },
    {
      id: 3,
      taskTitle: "Database Design Project",
      studentName: "Michael Chen",
      studentEmail: "michael@example.com",
      submittedAt: "2024-12-23T09:45:00",
      status: "pending",
      grade: null,
      marks: null,
      feedback: null,
      answer: "https://drive.google.com/file/d/xyz789",
      attachment: "database-design.pdf",
      submittedDate: "2024-12-23"
    },
    {
      id: 4,
      taskTitle: "Database Design Project",
      studentName: "Sarah Johnson",
      studentEmail: "sarah@example.com",
      submittedAt: "2024-12-20T16:20:00",
      status: "rejected",
      grade: "C",
      marks: 65,
      feedback: "Good attempt but missing normalization and proper indexing. Please resubmit with improvements.",
      answer: "https://github.com/sarah/database-project",
      attachment: "db-project.zip",
      submittedDate: "2024-12-20"
    },
    {
      id: 5,
      taskTitle: "API Integration Assignment",
      studentName: "James Wilson",
      studentEmail: "james@example.com",
      submittedAt: "2024-12-24T11:30:00",
      status: "pending",
      grade: null,
      marks: null,
      feedback: null,
      answer: "https://github.com/james/weather-app",
      attachment: "weather-app.zip",
      submittedDate: "2024-12-24"
    },
    {
      id: 6,
      taskTitle: "JavaScript Algorithms",
      studentName: "Lisa Brown",
      studentEmail: "lisa@example.com",
      submittedAt: "2024-12-19T13:50:00",
      status: "accepted",
      grade: "A+",
      marks: 98,
      feedback: "Outstanding implementation! Excellent test coverage and performance analysis.",
      answer: "https://github.com/lisa/algorithms",
      attachment: "algorithms.js",
      submittedDate: "2024-12-19"
    }
  ];

  const tasks = [...new Set(submissions.map(s => s.taskTitle))];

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

  const handleReview = (submission) => {
    setSelectedSubmission(submission);
    setFeedbackText(submission.feedback || '');
    setGrade(submission.grade || '');
  };

  const handleSubmitReview = () => {
    console.log('Review submitted:', { submissionId: selectedSubmission.id, feedback: feedbackText, grade });
    setSelectedSubmission(null);
    setFeedbackText('');
    setGrade('');
  };

  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = submission.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          submission.taskTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || submission.status === filterStatus;
    const matchesTask = filterTask === 'all' || submission.taskTitle === filterTask;
    return matchesSearch && matchesStatus && matchesTask;
  });

  const stats = {
    total: submissions.length,
    pending: submissions.filter(s => s.status === 'pending').length,
    accepted: submissions.filter(s => s.status === 'accepted').length,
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
                <Inbox className="w-8 h-8 text-indigo-600" />
                Student Submissions
              </h1>
              <p className="text-gray-600 mt-1">Review and grade student assignments</p>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by student or task..."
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
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
              </select>
              <select
                value={filterTask}
                onChange={(e) => setFilterTask(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                <option value="all">All Tasks</option>
                {tasks.map((task, index) => (
                  <option key={index} value={task}>{task}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-indigo-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs">Total</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Users className="w-6 h-6 text-indigo-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <Clock className="w-6 h-6 text-yellow-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs">Accepted</p>
                <p className="text-2xl font-bold text-green-600">{stats.accepted}</p>
              </div>
              <CheckCircle className="w-6 h-6 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs">Rejected</p>
                <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
              </div>
              <XCircle className="w-6 h-6 text-red-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs">Avg. Grade</p>
                <p className="text-2xl font-bold text-purple-600">{stats.averageGrade.toFixed(1)}%</p>
              </div>
              <TrendingUp className="w-6 h-6 text-purple-500" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {filteredSubmissions.length > 0 ? (
              filteredSubmissions.map((submission) => (
                <div key={submission.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 overflow-hidden">
                  <div className="p-5">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(submission.status)}`}>
                            {getStatusIcon(submission.status)}
                            {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                          </span>
                          {submission.grade && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                              <Star className="w-3 h-3 text-yellow-500" />
                              Grade: {submission.grade} ({submission.marks}%)
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {submission.taskTitle}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            <span>{submission.studentName}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>Submitted: {formatDate(submission.submittedAt)}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-500 mb-2">{submission.studentEmail}</p>
                        {submission.feedback && (
                          <div className="bg-gray-50 rounded-lg p-2 mt-2">
                            <div className="flex items-start gap-2">
                              <MessageCircle className="w-3 h-3 text-indigo-500 mt-0.5" />
                              <p className="text-xs text-gray-600">{submission.feedback}</p>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-row md:flex-col gap-2">
                        <button 
                          onClick={() => handleReview(submission)}
                          className="inline-flex items-center justify-center gap-1 px-3 py-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          Review
                        </button>
                        <button className="inline-flex items-center justify-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                          <Download className="w-4 h-4" />
                          Download
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <FileText className="w-3 h-3" />
                        <span>{submission.attachment}</span>
                      </div>
                      <a 
                        href={submission.answer}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-indigo-600 hover:text-indigo-700 hover:underline"
                      >
                        View Submission Link
                      </a>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <Inbox className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">No submissions found</h3>
                <p className="text-gray-500">No submissions match your search criteria</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            {selectedSubmission ? (
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-indigo-600" />
                    Review Submission
                  </h3>
                  <button 
                    onClick={() => setSelectedSubmission(null)}
                    className="text-gray-400 hover:text-gray-600 text-xl"
                  >
                    ×
                  </button>
                </div>
                
                <div className="space-y-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Student</p>
                    <p className="font-medium text-gray-900">{selectedSubmission.studentName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Task</p>
                    <p className="font-medium text-gray-900">{selectedSubmission.taskTitle}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Submitted</p>
                    <p className="text-sm text-gray-600">{formatDate(selectedSubmission.submittedAt)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Submission Link</p>
                    <a 
                      href={selectedSubmission.answer}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-indigo-600 hover:underline break-all"
                    >
                      {selectedSubmission.answer}
                    </a>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Grade
                    </label>
                    <select
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Select Grade</option>
                      <option value="A+">A+ (97-100%)</option>
                      <option value="A">A (93-96%)</option>
                      <option value="A-">A- (90-92%)</option>
                      <option value="B+">B+ (87-89%)</option>
                      <option value="B">B (83-86%)</option>
                      <option value="B-">B- (80-82%)</option>
                      <option value="C+">C+ (77-79%)</option>
                      <option value="C">C (73-76%)</option>
                      <option value="C-">C- (70-72%)</option>
                      <option value="D">D (60-69%)</option>
                      <option value="F">F (Below 60%)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Feedback
                    </label>
                    <textarea
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      rows="4"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Provide feedback to the student..."
                    ></textarea>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={handleSubmitReview}
                      className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                    >
                      Submit Review
                    </button>
                    <button
                      onClick={() => setSelectedSubmission(null)}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 sticky top-24">
                <div className="text-center">
                  <Award className="w-12 h-12 text-indigo-400 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Review Guide</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Click "Review" on any submission to grade and provide feedback
                  </p>
                  <div className="space-y-3 text-left bg-white rounded-lg p-4">
                    <p className="text-xs font-medium text-gray-700 mb-2">Tips for effective review:</p>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500 mt-0.5" />
                      <p className="text-xs text-gray-600">Be specific and constructive</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500 mt-0.5" />
                      <p className="text-xs text-gray-600">Highlight strengths and areas for improvement</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500 mt-0.5" />
                      <p className="text-xs text-gray-600">Provide clear grading rationale</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500 mt-0.5" />
                      <p className="text-xs text-gray-600">Encourage resubmission if needed</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {filteredSubmissions.length > 0 && (
          <div className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-900">Review Reminder</p>
                <p className="text-sm text-blue-700">
                  You have {stats.pending} pending submissions to review. Try to provide feedback within 48 hours for better student engagement.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Submissions;