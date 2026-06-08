import { useEffect, useState } from "react";
import axios from "axios";

function BookingHistory() {

  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/booking-history"
    );

    setHistory(res.data.data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div>

      <h2>Booking History</h2>

      {
        history.map((item) => (

          <div className="history-card" key={item.id}>

            <p>
              <strong>User:</strong> {item.name}
            </p>

            <p>
              <strong>Movie:</strong> {item.movie_name}
            </p>

            <p className="status">
              Status: {item.status}
            </p>

          </div>

        ))
      }

    </div>
  );
}

export default BookingHistory;