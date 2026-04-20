import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Clock, Users, User as InstructorIcon, CheckCircle, ArrowLeft } from 'lucide-react';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [course, setCourse] = [useState(null), useState('')][0]; // fixed below
  const [courseData, setCourseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reserving, setReserving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const { data } = await api.get(`/courses/${id}`);
        setCourseData(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching course details');
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleReserve = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setReserving(true);
    setError('');
    
    try {
      await api.post('/reservations', { courseId: id });
      setSuccess(true);
      
      // Update local available seats
      setCourseData(prev => ({
        ...prev,
        availableSeats: prev.availableSeats - 1
      }));
    } catch (err) {
      setError(err.response?.data?.message || 'Error reserving course');
    } finally {
      setReserving(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  );

  if (error && !courseData) return (
    <div className="max-w-3xl mx-auto mt-12 p-6 bg-red-50 text-red-700 rounded-xl text-center border border-red-100">
      {error}
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-gray-500 hover:text-gray-900 mb-8 transition font-medium"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to courses
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 md:p-12">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-8 gap-6">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              {courseData.title}
            </h1>
            <div className="flex-shrink-0 bg-primary-50 px-6 py-3 rounded-xl border border-primary-100 text-center">
              <span className="block text-sm text-primary-600 font-medium mb-1">Price</span>
              <span className="text-3xl font-bold text-primary-700">${courseData.price}</span>
            </div>
          </div>

          <div className="prose max-w-none text-gray-600 mb-10 text-lg leading-relaxed">
            <p>{courseData.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="bg-white p-3 rounded-lg shadow-sm mr-4">
                <InstructorIcon className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Instructor</p>
                <p className="font-bold text-gray-900">{courseData.instructor}</p>
              </div>
            </div>
            
            <div className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="bg-white p-3 rounded-lg shadow-sm mr-4">
                <Clock className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Schedule</p>
                <p className="font-bold text-gray-900">{courseData.schedule}</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="bg-white p-3 rounded-lg shadow-sm mr-4">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Availability</p>
                <p className="font-bold text-gray-900">{courseData.availableSeats} seats left</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8">
            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 font-medium text-center">
                {error}
              </div>
            )}
            
            {success ? (
              <div className="p-6 bg-green-50 rounded-xl border border-green-100 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <h3 className="text-xl font-bold text-green-800 mb-2">Reservation Successful!</h3>
                <p className="text-green-700 mb-4">You have successfully reserved a spot in this course.</p>
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition"
                >
                  View My Dashboard
                </button>
              </div>
            ) : (
              <button
                onClick={handleReserve}
                disabled={courseData.availableSeats === 0 || reserving}
                className={`w-full md:w-auto px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-sm ${
                  courseData.availableSeats === 0
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-primary-600 text-white hover:bg-primary-700 hover:shadow'
                }`}
              >
                {reserving ? 'Processing...' : courseData.availableSeats === 0 ? 'Sold Out' : 'Reserve Spot Now'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
