import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchAdminData } from '../features/admin/adminSlice';
import { setCurrentFile } from '../features/files/fileSlice';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('files');

  const { stats, users, files, isLoading, error } = useSelector(
    (state) => state.admin
  );

  useEffect(() => {
    dispatch(fetchAdminData());
  }, [dispatch]);

  const handleAdminAnalyze = (file) => {
    dispatch(setCurrentFile(file));
    navigate(`/analysis/${file._id}`);
  };

  // Format date (DD/MM/YYYY)
  const formatDate = (isoDate) => {
    if (!isoDate) return 'Invalid date';
    const date = new Date(isoDate);
    return date.toLocaleDateString('en-GB'); // Simpler + localised format
  };

  // Loading and error states
  if (isLoading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-gray-600 text-lg font-semibold">
          Loading admin data...
        </div>
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center h-64 text-red-500 text-lg font-bold">
        Error: {error}
      </div>
    );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-500 mt-2 sm:mt-0">
          Manage users and uploaded files
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Files" value={stats.files} color="blue" />
        <StatCard title="Total Users" value={stats.users} color="indigo" />
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <TabButton
            name="files"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            📂 Files ({files.length})
          </TabButton>
          <TabButton
            name="users"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          >
            👥 Users ({users.length})
          </TabButton>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6 transition-all duration-300">
        {activeTab === 'files' && (
          <Table
            title="All Uploaded Files"
            headers={['File Name', 'Uploaded By', 'Upload Date']}
          >
            {files.length > 0 ? (
              files.map((file) => (
                <tr
                  key={file._id}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="py-3 px-4 font-medium text-blue-600 hover:underline cursor-pointer">
                    <button onClick={() => handleAdminAnalyze(file)}>
                      {file.fileInfo.originalName}
                    </button>
                  </td>
                  <td className="py-3 px-4">{file.user?.name || 'N/A'}</td>
                  <td className="py-3 px-4">
                    {formatDate(file.fileInfo.uploadDate)}
                  </td>
                </tr>
              ))
            ) : (
              <EmptyState message="No files uploaded yet." />
            )}
          </Table>
        )}

        {activeTab === 'users' && (
          <Table
            title="Registered Users"
            headers={['Name', 'Email', 'Admin', 'Joined']}
          >
            {users.length > 0 ? (
              users.map((user) => (
                <tr
                  key={user._id}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="py-3 px-4">{user.name}</td>
                  <td className="py-3 px-4">{user.email}</td>
                  <td className="py-3 px-4">
                    <AdminBadge isAdmin={user.isAdmin} />
                  </td>
                  <td className="py-3 px-4">{formatDate(user.createdAt)}</td>
                </tr>
              ))
            ) : (
              <EmptyState message="No registered users found." />
            )}
          </Table>
        )}
      </div>
    </div>
  );
};

// --- UI Components ---
const TabButton = ({ name, activeTab, setActiveTab, children }) => (
  <button
    onClick={() => setActiveTab(name)}
    className={`pb-3 px-2 font-medium text-sm transition-all duration-200 border-b-2 ${
      activeTab === name
        ? 'border-blue-600 text-blue-600'
        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
    }`}
  >
    {children}
  </button>
);

const StatCard = ({ title, value, color }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  };
  return (
    <div className={`p-5 rounded-xl shadow-sm border ${colors[color]}`}>
      <h3 className="text-sm font-semibold uppercase tracking-wide opacity-70">
        {title}
      </h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
};

const Table = ({ title, headers, children }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden">
    <div className="px-6 py-4 border-b border-gray-100">
      <h2 className="text-lg font-semibold text-gray-700">{title}</h2>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                className="py-3 px-4 text-left font-semibold uppercase text-gray-600"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 text-gray-700">
          {children}
        </tbody>
      </table>
    </div>
  </div>
);

const AdminBadge = ({ isAdmin }) => (
  <span
    className={`px-2 py-1 text-xs font-semibold rounded-full ${
      isAdmin
        ? 'bg-green-100 text-green-700 border border-green-200'
        : 'bg-gray-100 text-gray-700 border border-gray-200'
    }`}
  >
    {isAdmin ? 'Yes' : 'No'}
  </span>
);

const EmptyState = ({ message }) => (
  <tr>
    <td colSpan="100%" className="py-8 text-center text-gray-500 italic">
      {message}
    </td>
  </tr>
);

export default AdminDashboard;
