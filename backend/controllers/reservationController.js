import Reservation from '../models/Reservation.js';
import Course from '../models/Course.js';

// @desc    Create new reservation
// @route   POST /api/reservations
// @access  Private
const createReservation = async (req, res, next) => {
  try {
    const { courseId } = req.body;

    const course = await Course.findById(courseId);

    if (!course) {
      res.status(404);
      throw new Error('Course not found');
    }

    if (course.availableSeats <= 0) {
      res.status(400);
      throw new Error('No available seats for this course');
    }

    // Check if user already reserved
    const existingReservation = await Reservation.findOne({
      user: req.user._id,
      course: courseId,
      status: 'active',
    });

    if (existingReservation) {
      res.status(400);
      throw new Error('You have already reserved this course');
    }

    const reservation = new Reservation({
      user: req.user._id,
      course: courseId,
    });

    const createdReservation = await reservation.save();

    // Decrease available seats
    course.availableSeats -= 1;
    await course.save();

    res.status(201).json(createdReservation);
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user reservations
// @route   GET /api/reservations/my-reservations
// @access  Private
const getMyReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({ user: req.user._id }).populate('course', 'title instructor price schedule');
    res.json(reservations);
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel reservation
// @route   PUT /api/reservations/:id/cancel
// @access  Private
const cancelReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      res.status(404);
      throw new Error('Reservation not found');
    }

    // Check if reservation belongs to user or if user is admin
    if (reservation.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(401);
      throw new Error('Not authorized to cancel this reservation');
    }

    if (reservation.status === 'cancelled') {
      res.status(400);
      throw new Error('Reservation is already cancelled');
    }

    reservation.status = 'cancelled';
    await reservation.save();

    // Increase available seats
    const course = await Course.findById(reservation.course);
    if (course) {
      course.availableSeats += 1;
      await course.save();
    }

    res.json({ message: 'Reservation cancelled successfully', reservation });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Admin
const getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({}).populate('user', 'id name email').populate('course', 'title');
    res.json(reservations);
  } catch (error) {
    next(error);
  }
};

export { createReservation, getMyReservations, cancelReservation, getReservations };
