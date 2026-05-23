import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getReport } from '../services/api';
import {
  Award,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle,
  Briefcase,
  ArrowLeft,
  Target,
  Lightbulb
} from 'lucide-react';

const Report = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReport();
  }, [id]);

  const fetchReport = async () => {
    try {
      const response = await getReport(id);
      setReport(response.data.report);
    } catch (error) {
      console.error('Failed to fetch report', error);
      navigate('/history');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score) => {
    if (score >= 80) return 'bg-green-50 border-green-200';
    if (score >= 60) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-600"></div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-white">
          <XCircle size={64} className="mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Report Not Found</h2>
          <button
            onClick={() => navigate('/history')}
            className="bg-white text-purple-600 px-6 py-2 rounded-lg font-medium hover:shadow-lg transition"
          >
            Go to History
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate('/history')}
          className="flex items-center text-white mb-6 hover:text-opacity-80 transition"
        >
          <ArrowLeft className="mr-2" size={20} />
          Back to History
        </button>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{report.fileName}</h1>
              <p className="text-gray-600 mt-1">
                Analyzed on {new Date(report.createdAt).toLocaleDateString()}
              </p>
            </div>
            <Award className="text-purple-600" size={48} />
          </div>

          {/* Scores */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`border-2 rounded-xl p-6 ${getScoreBg(report.score)}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-700 font-medium mb-1">Resume Score</p>
                  <p className={`text-5xl font-bold ${getScoreColor(report.score)}`}>
                    {report.score}%
                  </p>
                </div>
                <TrendingUp className={getScoreColor(report.score)} size={48} />
              </div>
            </div>

            <div className={`border-2 rounded-xl p-6 ${getScoreBg(report.atsScore)}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-700 font-medium mb-1">ATS Score</p>
                  <p className={`text-5xl font-bold ${getScoreColor(report.atsScore)}`}>
                    {report.atsScore}%
                  </p>
                </div>
                <Target className={getScoreColor(report.atsScore)} size={48} />
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        {report.summary && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <Lightbulb className="mr-2 text-yellow-500" size={28} />
              Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">{report.summary}</p>
          </div>
        )}

        {/* Strengths and Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <CheckCircle className="mr-2 text-green-600" size={28} />
              Strengths
            </h2>
            <ul className="space-y-3">
              {report.strengths.map((strength, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="text-green-600 mr-2 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <TrendingDown className="mr-2 text-red-600" size={28} />
              Areas for Improvement
            </h2>
            <ul className="space-y-3">
              {report.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-start">
                  <XCircle className="text-red-600 mr-2 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">{weakness}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Skills Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Current Skills</h2>
            <div className="flex flex-wrap gap-2">
              {report.currentSkills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Skills to Add</h2>
            <div className="flex flex-wrap gap-2">
              {report.missingSkills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Career Recommendations */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <Briefcase className="mr-2 text-indigo-600" size={28} />
            Career Recommendations
          </h2>
          <div className="space-y-4">
            {report.careerRecommendations.map((rec, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-800">{rec.role}</h3>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                    {rec.matchPercentage}% Match
                  </span>
                </div>
                <p className="text-gray-700">{rec.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Resume Improvements */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Suggested Improvements</h2>
          <div className="space-y-6">
            {report.improvements.map((improvement, index) => (
              <div key={index} className="border-l-4 border-purple-600 pl-4">
                <h3 className="font-bold text-gray-800 mb-2">{improvement.section}</h3>
                <div className="bg-red-50 p-3 rounded-lg mb-2">
                  <p className="text-sm text-gray-600 mb-1">Before:</p>
                  <p className="text-gray-800">{improvement.original}</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">After:</p>
                  <p className="text-gray-800">{improvement.improved}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;