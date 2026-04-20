import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, User as InstructorIcon } from 'lucide-react';

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2">{course.title}</h3>
          <span className="bg-primary-50 text-primary-700 text-lg font-bold px-3 py-1 rounded-lg">
            ${course.price}
          </span>
        </div>
        <p className="text-gray-600 mb-6 line-clamp-2 text-sm leading-relaxed">{course.description}</p>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center text-sm text-gray-600">
            <InstructorIcon className="w-4 h-4 mr-2 text-gray-400" />
            <span className="font-medium">{course.instructor}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-2 text-gray-400" />
            <span>{course.schedule}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Users className="w-4 h-4 mr-2 text-gray-400" />
            <span>{course.availableSeats} seats available</span>
          </div>
        </div>
      </div>
      
      <div className="p-6 pt-0 mt-auto">
        <Link
          to={`/courses/${course._id}`}
          className="block w-full text-center bg-gray-900 text-white py-2.5 rounded-xl font-medium hover:bg-gray-800 transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CourseCard;
