import React, { useState } from 'react';
import { uploadResume } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Upload as UploadIcon, FileText, CheckCircle, XCircle, Loader } from 'lucide-react';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange({ target: { files: e.dataTransfer.files } });
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    
    if (selectedFile) {
      const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      
      if (!validTypes.includes(selectedFile.type)) {
        setError('Please upload only PDF or DOCX files');
        return;
      }

      if (selectedFile.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }

      setFile(selectedFile);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await uploadResume(formData);
      navigate(`/report/${response.data.report._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <UploadIcon className="text-white" size={40} />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Upload Your Resume</h1>
            <p className="text-gray-600">Get instant AI-powered analysis and career recommendations</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center">
              <XCircle className="mr-2" size={20} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Drag and Drop Area */}
            <div
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                dragActive 
                  ? 'border-purple-600 bg-purple-50' 
                  : 'border-gray-300 hover:border-purple-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              {file ? (
                <div className="space-y-4">
                  <CheckCircle className="mx-auto text-green-600" size={64} />
                  <div>
                    <p className="text-xl font-semibold text-gray-800">{file.name}</p>
                    <p className="text-gray-600">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    className="text-red-600 hover:text-red-700 font-medium"
                  >
                    Remove File
                  </button>
                </div>
              ) : (
                <>
                  <FileText className="mx-auto text-gray-400 mb-4" size={64} />
                  <p className="text-xl font-semibold text-gray-800 mb-2">
                    Drag & Drop your resume here
                  </p>
                  <p className="text-gray-600 mb-4">or</p>
                  <label className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-medium cursor-pointer hover:shadow-lg transition">
                    Browse Files
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                    />
                  </label>
                  <p className="text-sm text-gray-500 mt-4">
                    Supported formats: PDF, DOCX (Max 5MB)
                  </p>
                </>
              )}
            </div>

            {/* Submit Button */}
            {file && (
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-lg font-medium text-lg hover:shadow-xl transition disabled:opacity-50 flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <Loader className="animate-spin mr-2" size={24} />
                    Analyzing Resume...
                  </>
                ) : (
                  <>
                    <UploadIcon className="mr-2" size={24} />
                    Analyze Resume
                  </>
                )}
              </button>
            )}
          </form>

          {/* Features List */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">What you'll get:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start">
                <CheckCircle className="text-green-600 mr-2 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-gray-800">Resume Score</p>
                  <p className="text-sm text-gray-600">Overall quality assessment</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="text-green-600 mr-2 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-gray-800">ATS Compatibility</p>
                  <p className="text-sm text-gray-600">Recruiter system readiness</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="text-green-600 mr-2 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-gray-800">Skill Gap Analysis</p>
                  <p className="text-sm text-gray-600">What's missing for your goals</p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="text-green-600 mr-2 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-gray-800">Career Recommendations</p>
                  <p className="text-sm text-gray-600">Best-fit job roles</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;