import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Reservation from '../models/Reservation.js';
import connectDB from '../config/db.js';

dotenv.config();

connectDB();

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'user',
  },
];

const courses = [
  {
    title: 'Fullstack Web Development Bootcamp',
    description: 'Learn React, Node.js, Express, and MongoDB in this comprehensive bootcamp.',
    instructor: 'Jane Smith',
    price: 99.99,
    availableSeats: 30,
    schedule: 'Mon & Wed, 6:00 PM - 8:00 PM',
  },
  {
    title: 'Data Science with Python',
    description: 'Master Python, Pandas, NumPy, and Machine Learning algorithms.',
    instructor: 'Alan Turing',
    price: 149.99,
    availableSeats: 25,
    schedule: 'Tue & Thu, 7:00 PM - 9:00 PM',
  },
  {
    title: 'UI/UX Design Masterclass',
    description: 'Learn Figma, user research, and how to create stunning user interfaces.',
    instructor: 'Sarah Lee',
    price: 79.99,
    availableSeats: 40,
    schedule: 'Saturdays, 10:00 AM - 1:00 PM',
  },
];

const importData = async () => {
  try {
    await Reservation.deleteMany();
    await Course.deleteMany();
    await User.deleteMany();

    const createdUsers = [];
    for (const user of users) {
      const createdUser = await User.create(user);
      createdUsers.push(createdUser);
    }
    const adminUser = createdUsers[0]._id;

    await Course.insertMany(courses);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Reservation.deleteMany();
    await Course.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
