import { useEffect, useState } from "react";

function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(data);
  }, []);

  const removeBooking = (index) => {
    const updated = bookings.filter((_, i) => i !== index);
    localStorage.setItem("bookings", JSON.stringify(updated));
    setBookings(updated);
  };

  return (
    <div className="container">
      <h2>My Bookings</h2>
      <h3>Total Bookings: {bookings.length}</h3>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        bookings.map((booking, index) => (
          <div key={index} className="card">
            <h4>{booking.eventName}</h4>
            <p>Name: {booking.name}</p>
            <p>Email: {booking.email}</p>
            <p>Tickets: {booking.tickets}</p>
            <button onClick={() => removeBooking(index)}>Remove</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Bookings;
