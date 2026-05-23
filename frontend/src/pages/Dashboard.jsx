import React, { useEffect, useState } from 'react';
import { getDashboard } from '../services/api';
import { FileText, TrendingUp, Briefcase, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getDashboard();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch dashboard', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Uploads</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalUploads}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="text-purple-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Average Score</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.averageScore}%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Top Role</p>
                <p className="text-xl font-bold text-gray-800 mt-2">
                  {stats.recommendedRoles[0]?.role || 'N/A'}
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Briefcase className="text-indigo-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Roles */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Career Recommendations</h2>
          {stats.recommendedRoles.length > 0 ? (
            <div className="space-y-3">
              {stats.recommendedRoles.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-800 font-medium">{item.role}</span>
                  <span className="text-purple-600 font-bold">{item.count} mentions</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <AlertCircle className="mx-auto mb-2" size={48} />
              <p>Upload a resume to get career recommendations</p>
            </div>
          )}
        </div>

        {/* Latest Report */}
        {stats.latestReport && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Latest Report</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Resume Score</p>
                <p className="text-2xl font-bold text-green-600">{stats.latestReport.score}%</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">ATS Score</p>
                <p className="text-2xl font-bold text-blue-600">{stats.latestReport.atsScore}%</p>
              </div>
            </div>
            <button
              onClick={() => navigate(`/report/${stats.latestReport._id}`)}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transition"
            >
              View Full Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;