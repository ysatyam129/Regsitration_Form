'use client';
import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import AuthForm from '../components/AuthForm';
import UserList from '../components/UserList';

export default function Home() {
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(null);
  const [showUserList, setShowUserList] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleToggleForm = () => {
    setIsLogin(!isLogin);
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setShowUserList(false);
    toast.success('Logged out successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Toaster position="top-right" />
      
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Registration System</h1>
            {user && (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Welcome, {user.name}!</span>
                <button
                  onClick={() => setShowUserList(!showUserList)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  {showUserList ? 'Hide Users' : 'View Users'}
                </button>
                <button
                  onClick={() => window.open('http://localhost:5000/api/debug/db-stats', '_blank')}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  Check Database
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!user ? (
          /* Authentication Form */
          <div className="flex justify-center items-center min-h-[calc(100vh-200px)]">
            <AuthForm
              isLogin={isLogin}
              onToggle={handleToggleForm}
              onSuccess={handleAuthSuccess}
            />
          </div>
        ) : (
          /* Dashboard */
          <div className="space-y-8">
            {/* User Info Card */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4 text-gray-800">Your Profile</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="font-medium text-gray-600">Name:</span>
                  <span className="ml-2 text-gray-800">{user.name}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Age:</span>
                  <span className="ml-2 text-gray-800">{user.age}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Email:</span>
                  <span className="ml-2 text-gray-800">{user.email}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Phone:</span>
                  <span className="ml-2 text-gray-800">{user.phone}</span>
                </div>
              </div>
            </div>

            {/* User List */}
            {showUserList && <UserList />}
          </div>
        )}
      </main>
    </div>
  );
}