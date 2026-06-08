const bookingModel = require("../models/bookingModel");

const bookMovie = async (req, res) => {

  try {

    const { userId, movieId } = req.body;

    if (!userId || !movieId) {

      return res.status(400).json({
        success: false,
        message: "userId and movieId required"
      });

    }

    const movie = await bookingModel.getMovieById(movieId);

    const totalBookings =
      await bookingModel.checkUserBookingCount(
        userId,
        movieId
      );

    if (totalBookings >= 3) {

      return res.status(400).json({
        success: false,
        message:
          "Maximum 3 tickets allowed for this movie"
      });

    }

    if (!movie) {

      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });

    }

    if (movie.available_seats <= 0) {

      return res.status(400).json({
        success: false,
        message: "No seats available"
      });

    }

    await bookingModel.createBooking(
      userId,
      movieId
    );

    await bookingModel.reduceSeat(movieId);

    res.status(200).json({
      success: true,
      message: "Movie booked successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const cancelMovieBooking = async (req, res) => {

  try {

    const { bookingId } = req.body;

    const booking =
      await bookingModel.findBooking(bookingId);

    if (!booking) {

      return res.status(404).json({
        success: false,
        message: "Invalid booking"
      });

    }

    await bookingModel.cancelBooking(bookingId);

    await bookingModel.increaseSeat(
      booking.movie_id
    );

    res.status(200).json({
      success: true,
      message:
        "Booking cancelled successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getBookingHistory = async (req, res) => {

  try {

    const data =
      await bookingModel.bookingHistory();

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  bookMovie,
  cancelMovieBooking,
  getBookingHistory
};