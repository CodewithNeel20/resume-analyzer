import React, { useEffect, useState } from 'react';
import { getHistory } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { FileText, Calendar, TrendingUp, AlertCircle } from 'lucide-react';

const History = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await getHistory();
      setReports(response.data.reports);
    } catch (error) {
      console.error('Failed to fetch history', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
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
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Report History</h1>
          <p className="text-white text-opacity-90">View all your previous resume analyses</p>
        </div>

        {reports.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <AlertCircle className="mx-auto text-gray-400 mb-4" size={64} />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Reports Yet</h2>
            <p className="text-gray-600 mb-6">Upload your first resume to get started!</p>
            <button
              onClick={() => navigate('/upload')}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition"
            >
              Upload Resume
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {reports.map((report) => (
              <div
                key={report._id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer"
                onClick={() => navigate(`/report/${report._id}`)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <FileText className="text-purple-600" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{report.fileName}</h3>
                      <div className="flex items-center text-gray-600 text-sm mt-1">
                        <Calendar size={16} className="mr-1" />
                        {formatDate(report.createdAt)}
                      </div>
                    </div>
                  </div>
                  <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition">
                    View Report
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className={`p-4 rounded-lg ${getScoreColor(report.score)}`}>
                    <p className="text-sm font-medium mb-1">Resume Score</p>
                    <p className="text-2xl font-bold">{report.score}%</p>
                  </div>
                  <div className={`p-4 rounded-lg ${getScoreColor(report.atsScore)}`}>
                    <p className="text-sm font-medium mb-1">ATS Score</p>
                    <p className="text-2xl font-bold">{report.atsScore}%</p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-600 mb-1">Skills Found</p>
                    <p className="text-2xl font-bold text-blue-600">{report.currentSkills.length}</p>
                  </div>
                  <div className="p-4 bg-indigo-50 rounded-lg">
                    <p className="text-sm font-medium text-indigo-600 mb-1">Recommendations</p>
                    <p className="text-2xl font-bold text-indigo-600">{report.careerRecommendations.length}</p>
                  </div>
                </div>

                {report.careerRecommendations.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-2">Top Recommendation:</p>
                    <div className="flex items-center">
                      <TrendingUp className="text-green-600 mr-2" size={20} />
                      <span className="font-semibold text-gray-800">
                        {report.careerRecommendations[0].role}
                      </span>
                      <span className="ml-2 text-green-600 font-medium">
                        {report.careerRecommendations[0].matchPercentage}% match
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;