const db = require("../config/db");

const getMovieById = async (movieId) => {
  const [rows] = await db.query(
    "SELECT * FROM movies WHERE id = ?",
    [movieId]
  );

  return rows[0];
};


const createBooking = async (userId, movieId) => {
  return await db.query(
    "INSERT INTO bookings(user_id, movie_id) VALUES (?, ?)",
    [userId, movieId]
  );
};

const reduceSeat = async (movieId) => {
  return await db.query(
    "UPDATE movies SET available_seats = available_seats - 1 WHERE id = ?",
    [movieId]
  );
};

const findBooking = async (bookingId) => {
  const [rows] = await db.query(
    "SELECT * FROM bookings WHERE id = ? AND status='BOOKED'",
    [bookingId]
  );

  return rows[0];
};

const cancelBooking = async (bookingId) => {
  return await db.query(
    "UPDATE bookings SET status='CANCELLED' WHERE id = ?",
    [bookingId]
  );
};

const increaseSeat = async (movieId) => {
  return await db.query(
    "UPDATE movies SET available_seats = available_seats + 1 WHERE id = ?",
    [movieId]
  );
};

const bookingHistory = async () => {
  const [rows] = await db.query(`
    SELECT 
      bookings.id,
      users.name,
      movies.movie_name,
      bookings.status,
      bookings.booking_date
    FROM bookings
    JOIN users ON bookings.user_id = users.id
    JOIN movies ON bookings.movie_id = movies.id
    ORDER BY bookings.id DESC
  `);

  return rows;
};

const checkUserBookingCount = async (userId, movieId) => {

  const [rows] = await db.query(
    `SELECT COUNT(*) AS total
     FROM bookings
     WHERE user_id = ?
     AND movie_id = ?
     AND status = 'BOOKED'`,
    [userId, movieId]
  );

  return rows[0].total;
};
module.exports = {
  getMovieById,
  createBooking,
  reduceSeat,
  findBooking,
  cancelBooking,
  increaseSeat,
  bookingHistory,
  checkUserBookingCount
};