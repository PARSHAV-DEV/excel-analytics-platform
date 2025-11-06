import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  uploadFile,
  deleteFile,
  setCurrentFile,
  fetchFilesHistory,
} from "../features/files/fileSlice";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  FileSpreadsheet,
  Trash2,
  Loader2,
  BarChart3,
  Info,
  MessageSquare,
  Lightbulb,
} from "lucide-react";

const Dashboard = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { allFiles, loading, error } = useSelector((state) => state.files);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchFilesHistory());
  }, [dispatch]);

  const handleFileChange = (e) => setSelectedFile(e.target.files[0]);

  const handleUpload = () => {
    if (!selectedFile) return;
    const formData = new FormData();
    formData.append("file", selectedFile);

    dispatch(uploadFile(formData))
      .unwrap()
      .then((res) => navigate(`/analysis/${res.fileInfo._id}`))
      .catch((err) => console.error("Upload failed:", err));
  };

  const handleDelete = (fileId) => {
    if (window.confirm("Are you sure you want to delete this file?")) {
      dispatch(deleteFile(fileId))
        .unwrap()
        .then(() => console.log("File deleted successfully"))
        .catch((err) => alert(`Could not delete file: ${err}`));
    }
  };

  const handleAnalyze = (file) => {
    dispatch(setCurrentFile(file));
    navigate(`/analysis/${file.fileInfo._id}`);
  };

  const formatDate = (isoDate) => {
    if (!isoDate) return "Invalid date";
    const d = new Date(isoDate);
    return `${String(d.getDate()).padStart(2, "0")}/${String(
      d.getMonth() + 1
    ).padStart(2, "0")}/${d.getFullYear()}`;
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold text-gray-800">
          Welcome, {user?.name || "User"} 👋
        </h1>
        <p className="text-gray-500 mt-2">
          Manage your uploaded Excel files and explore data insights seamlessly.
        </p>
      </motion.div>

      {/* Upload Section */}
      <motion.div
        className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <Upload className="text-blue-600" /> Upload a New File
        </h2>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <input
            type="file"
            onChange={handleFileChange}
            accept=".xlsx, .xls, .csv"
            className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg p-2 cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <button
            onClick={handleUpload}
            disabled={loading || !selectedFile}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
              </>
            ) : (
              "Upload & Analyze"
            )}
          </button>
        </div>
        {error && <p className="text-red-500 mt-3 text-sm">{error}</p>}
        {selectedFile && (
          <p className="text-sm text-gray-500 mt-2">
            Selected file: <strong>{selectedFile.name}</strong>
          </p>
        )}
      </motion.div>

      {/* File History */}
      <motion.div
        className="bg-white p-8 rounded-xl shadow-lg border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="text-blue-600" /> My Upload History
        </h2>
        {loading ? (
          <div className="text-center py-6 text-gray-500">Loading...</div>
        ) : allFiles && allFiles.length > 0 ? (
          <div className="divide-y divide-gray-200">
            <AnimatePresence>
              {allFiles.map((file) => (
                <motion.div
                  key={file.fileInfo._id}
                  className="py-4 flex justify-between items-center cursor-pointer hover:bg-gray-50 px-3 rounded-md transition"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => handleAnalyze(file)}
                >
                  <div className="flex items-center gap-3">
                    <FileSpreadsheet className="text-blue-600 w-6 h-6" />
                    <div>
                      <p className="font-semibold text-gray-800 hover:text-blue-600 transition">
                        {file.fileInfo.originalName}
                      </p>
                      <p className="text-sm text-gray-500">
                        Uploaded on: {formatDate(file.fileInfo.uploadDate)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(file.fileInfo._id);
                    }}
                    className="text-red-500 hover:bg-red-50 px-3 py-1 rounded-md flex items-center gap-1 transition"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-10 text-gray-500">
            <FileSpreadsheet className="w-12 h-12 mx-auto mb-2 text-gray-400" />
            <p>No files uploaded yet.</p>
            <p className="text-sm text-gray-400">
              Start by uploading a file above.
            </p>
          </div>
        )}
      </motion.div>

      {/* About Section */}
      <motion.div
        className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-xl shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <Info className="text-blue-600" /> About This Platform
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Excel Analytics Platform empowers you to transform spreadsheet data
          into actionable insights. With our intuitive tools, you can upload
          files, generate interactive visualizations, and explore your data in
          seconds — all within a secure, user-friendly interface.
        </p>
      </motion.div>

      {/* Quick Tips */}
      <motion.div
        className="bg-white p-8 rounded-xl shadow-md border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <Lightbulb className="text-yellow-500" /> Quick Tips
        </h2>
        <ul className="text-gray-700 space-y-2 list-disc list-inside">
          <li>Upload .xlsx or .csv files up to 10MB.</li>
          <li>Click a file in history to view its graphs and trends.</li>
          <li>Use the dashboard anytime to re-analyze your data.</li>
          <li>Deleted files cannot be restored — download before removing.</li>
        </ul>
      </motion.div>

      {/* Support Section */}
      <motion.div
        className="bg-blue-600 text-white p-8 rounded-xl shadow-md text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl font-semibold mb-3 flex items-center justify-center gap-2">
          <MessageSquare /> Need Help or Have Feedback?
        </h2>
        <p className="mb-4 text-blue-100">
          Our support team is ready to assist you with any issues or feature
          requests.
        </p>
        <a
          href="mailto:support@excelanalytics.com"
          className="bg-white text-blue-600 font-semibold px-6 py-2 rounded-lg hover:bg-blue-50 transition"
        >
          Contact Support
        </a>
      </motion.div>
    </div>
  );
};

export default Dashboard;
