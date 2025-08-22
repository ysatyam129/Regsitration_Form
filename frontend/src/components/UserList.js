'use client';
import { useState, useEffect } from 'react';
import { authAPI } from '../utils/api';
import toast from 'react-hot-toast';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await authAPI.getUsers();
      setUsers(response.data);
    } catch (error) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Registered Users</h3>
        <div className="text-center py-8">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-gray-800">
        Registered Users ({users.length})
      </h3>
      
      {users.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No users registered yet</p>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {users.map((user) => (
            <div key={user._id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="font-medium text-gray-600">Name:</span>
                  <span className="ml-2 text-gray-800">{user.name}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Age:</span>
                  <span className="ml-2 text-gray-800">{user.age}</span>
                </div>
                <div className="col-span-2">
                  <span className="font-medium text-gray-600">Email:</span>
                  <span className="ml-2 text-gray-800">{user.email}</span>
                </div>
                <div className="col-span-2">
                  <span className="font-medium text-gray-600">Phone:</span>
                  <span className="ml-2 text-gray-800">{user.phone}</span>
                </div>
                <div className="col-span-2 text-xs text-gray-500">
                  Registered: {new Date(user.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <button
        onClick={fetchUsers}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Refresh
      </button>
    </div>
  );
}