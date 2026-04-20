import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, XCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const { data } = await api.get('/reservations/my-reservations');
        setReservations(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching reservations');
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      try {
        await api.put(`/reservations/${id}/cancel`);
        // Update state
        setReservations(reservations.map(res => 
          res._id === id ? { ...res, status: 'cancelled' } : res
        ));
      } catch (err) {
        alert(err.response?.data?.message || 'Error cancelling reservation');
      }
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My Dashboard</h1>
        <p className="mt-2 text-lg text-gray-600">Welcome back, {user.name}!</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-8 border border-red-100 font-medium">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
          <h3 className="text-lg leading-6 font-bold text-gray-900 flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-primary-600" />
            My Reservations
          </h3>
          <span className="bg-white px-3 py-1 rounded-full text-sm font-medium border border-gray-200 text-gray-600 shadow-sm">
            {reservations.length} total
          </span>
        </div>
        
        {reservations.length === 0 ? (
          <div className="p-12 text-center">
            <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 text-lg mb-6">You haven't reserved any courses yet.</p>
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 transition shadow-sm"
            >
              Browse Courses
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {reservations.map((reservation) => (
              <li key={reservation._id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center mb-1">
                      <p className="text-xl font-bold text-gray-900 truncate mr-3">
                        {reservation.course?.title || 'Course Unavailable'}
                      </p>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                        reservation.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {reservation.status}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                        <p>Booked on {new Date(reservation.bookingDate).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center">
                        <span className="font-medium text-gray-900 mr-1">Schedule:</span>
                        {reservation.course?.schedule}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-shrink-0 gap-3">
                    {reservation.course && (
                      <Link
                        to={`/courses/${reservation.course._id}`}
                        className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition shadow-sm"
                      >
                        View Course
                      </Link>
                    )}
                    
                    {reservation.status === 'active' && (
                      <button
                        onClick={() => handleCancel(reservation._id)}
                        className="flex items-center bg-red-50 text-red-700 border border-red-100 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition shadow-sm"
                      >
                        <XCircle className="w-4 h-4 mr-1.5" />
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
