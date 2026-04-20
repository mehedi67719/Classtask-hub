import React, { useState } from 'react';
import { Link } from 'react-router';
import { 
  Search, 
  Filter, 
  Clock, 
  Calendar, 
  User, 
  Eye, 
  CheckCircle,
  AlertCircle,
  BookOpen,
  ChevronRight,
  FileText,
  Download,
  Users
} from 'lucide-react';

const Tasks = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedTask, setSelectedTask] = useState(null);

  const tasks = [
    {
      id: 1,
      title: "React Component Architecture",
      description: "Create a reusable component library using React hooks and context API. Submit GitHub link and documentation.",
      deadline: "2024-12-25T23:59:59",
      status: "active",
      submissions: 24,
      totalStudents: 35,
      teacher: "Prof. Sarah Johnson",
      createdAt: "2024-12-20"
    },
    {
      id: 2,
      title: "Database Design Project",
      description: "Design a normalized database schema for an e-commerce platform. Include ER diagram and SQL queries.",
      deadline: "2024-12-28T23:59:59",
      status: "active",
      submissions: 18,
      totalStudents: 32,
      teacher: "Dr. Michael Chen",
      createdAt: "2024-12-21"
    },
    {
      id: 3,
      title: "API Integration Assignment",
      description: "Integrate REST API with authentication. Build a weather app using any public API.",
      deadline: "2024-12-22T23:59:59",
      status: "urgent",
      submissions: 30,
      totalStudents: 30,
      teacher: "Prof. Emily Brown",
      createdAt: "2024-12-18"
    },
    {
      id: 4,
      title: "UI/UX Case Study",
      description: "Analyze a popular app's user experience. Create a case study with wireframes and recommendations.",
      deadline: "2024-12-30T23:59:59",
      status: "upcoming",
      submissions: 0,
      totalStudents: 28,
      teacher: "Prof. David Wilson",
      createdAt: "2024-12-22"
    },
    {
      id: 5,
      title: "JavaScript Algorithms",
      description: "Implement sorting and searching algorithms. Write unit tests and performance analysis.",
      deadline: "2024-12-24T23:59:59",
      status: "active",
      submissions: 15,
      totalStudents: 33,
      teacher: "Dr. Lisa Anderson",
      createdAt: "2024-12-19"
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'active': return <CheckCircle className="w-3 h-3" />;
      case 'urgent': return <AlertCircle className="w-3 h-3" />;
      case 'upcoming': return <Clock className="w-3 h-3" />;
      default: return null;
    }
  };

  const formatDeadline = (deadline) => {
    const date = new Date(deadline);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getDaysLeft = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || task.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <BookOpen className="w-8 h-8 text-indigo-600" />
                All Tasks
              </h1>
              <p className="text-gray-600 mt-1">Manage and track all your assignments</p>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                <option value="all">All Tasks</option>
                <option value="active">Active</option>
                <option value="urgent">Urgent</option>
                <option value="upcoming">Upcoming</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <div key={task.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                            {getStatusIcon(task.status)}
                            {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                          </span>
                          {getDaysLeft(task.deadline) <= 2 && task.status !== 'upcoming' && (
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                              <Clock className="w-3 h-3" />
                              {getDaysLeft(task.deadline)} days left
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {task.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {task.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Due: {formatDeadline(task.deadline)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{task.teacher}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{task.submissions}/{task.totalStudents} submitted</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setSelectedTask(task)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          View Details
                        </button>
                        <button className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                          <Download className="w-4 h-4" />
                          Resources
                        </button>
                      </div>
                      <Link 
                        to={`/submit-task/${task.id}`}
                        className="inline-flex items-center gap-1 px-4 py-1.5 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                      >
                        Submit Task
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-1">No tasks found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            {selectedTask ? (
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Task Details</h3>
                  <button 
                    onClick={() => setSelectedTask(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">{selectedTask.title}</h4>
                    <p className="text-sm text-gray-600">{selectedTask.description}</p>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-500">Deadline:</span>
                      <span className="font-medium">{formatDeadline(selectedTask.deadline)}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-500">Teacher:</span>
                      <span className="font-medium">{selectedTask.teacher}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-500">Submissions:</span>
                      <span className="font-medium">{selectedTask.submissions}/{selectedTask.totalStudents}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Created:</span>
                      <span className="font-medium">{selectedTask.createdAt}</span>
                    </div>
                  </div>
                  <div className="pt-3">
                    <div className="bg-gray-50 rounded-lg p-3 mb-3">
                      <p className="text-xs text-gray-500 mb-2">Submission Requirements:</p>
                      <ul className="text-xs text-gray-600 space-y-1 list-disc list-inside">
                        <li>Upload your solution file (PDF/DOC)</li>
                        <li>Include GitHub repository link</li>
                        <li>Add comments explaining your approach</li>
                      </ul>
                    </div>
                    <Link 
                      to={`/submit-task/${selectedTask.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
                    >
                      <FileText className="w-4 h-4" />
                      Submit Now
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 sticky top-24">
                <div className="text-center">
                  <Eye className="w-12 h-12 text-indigo-400 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Task Preview</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Click on "View Details" to see full task information and requirements
                  </p>
                  <div className="bg-white rounded-lg p-3 text-left">
                    <p className="text-xs text-gray-500 mb-2">Quick Stats:</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Total Tasks:</span>
                        <span className="font-semibold">{tasks.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Active Tasks:</span>
                        <span className="font-semibold text-green-600">{tasks.filter(t => t.status === 'active').length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Urgent Tasks:</span>
                        <span className="font-semibold text-red-600">{tasks.filter(t => t.status === 'urgent').length}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;