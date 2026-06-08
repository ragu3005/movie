import { useState } from "react";
import axios from "axios";

function BookMovie() {

  const [userId, setUserId] = useState("");
  const [movieId, setMovieId] = useState("");

  const handleBooking = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/book-movie",
        {
          userId,
          movieId
        }
      );

      alert(res.data.message);

    } catch (error) {

      alert(error.response.data.message);
    
    }
  };

  return (
    <div className="form-container">

      <h2>Book Movie</h2>

      <input
        type="number"
        placeholder="Enter User ID"
        onChange={(e) => setUserId(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Movie ID"
        onChange={(e) => setMovieId(e.target.value)}
      />

      <button onClick={handleBooking}>
        Book Movie
      </button>

    </div>
  );
}

export default BookMovie;