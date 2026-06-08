const express = require("express");

const router = express.Router();

const {
  bookMovie,
  cancelMovieBooking,
  getBookingHistory
} = require("../controllers/bookingController");

router.post("/book-movie", bookMovie);

router.post("/cancel-booking", cancelMovieBooking);

router.get("/booking-history", getBookingHistory);

module.exports = router;