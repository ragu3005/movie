import "./App.css";

import BookMovie from "./components/BookMovie";
import CancelBooking from "./components/CancelBooking";
import BookingHistory from "./components/BookingHistory";

function App() {
  return (
    <div className="app-container">

      <h1>Movie Booking App</h1>

      <BookMovie />

      <CancelBooking />

      <BookingHistory />

    </div>
  );
}

export default App;