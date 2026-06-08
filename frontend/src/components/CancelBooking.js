import { useState } from "react";
import axios from "axios";

function CancelBooking() {

  const [bookingId, setBookingId] = useState("");

  const handleCancel = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/cancel-booking",
        {
          bookingId
        }
      );

      alert(res.data.message);

    } catch (error) {

      alert(error.response.data.message);

    }
  };

  return (
    <div className="form-container">

      <h2>Cancel Booking</h2>

      <input
        type="number"
        placeholder="Enter Booking ID"
        onChange={(e) => setBookingId(e.target.value)}
      />

      <button onClick={handleCancel}>
        Cancel Booking
      </button>

    </div>
  );
}

export default CancelBooking;