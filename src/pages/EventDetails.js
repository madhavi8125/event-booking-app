import { useParams, useNavigate } from "react-router-dom";
import events from "../data/events";
import { useState } from "react";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === parseInt(id));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tickets, setTickets] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || tickets <= 0) {
      alert("Please fill all fields correctly.");
      return;
    }

    const booking = { eventName: event.name, name, email, tickets };

    const existing = JSON.parse(localStorage.getItem("bookings")) || [];
    localStorage.setItem("bookings", JSON.stringify([...existing, booking]));

    setSuccess("Booking successful!");
    setName("");
    setEmail("");
    setTickets("");
  };

  return (
    <div className="container">
      <h2>{event.name}</h2>
      <p>{event.date}</p>
      <p>{event.location}</p>
      <p>{event.description}</p>

      <h3>Book Event</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Number of Tickets"
          value={tickets}
          onChange={(e) => setTickets(e.target.value)}
          min="1"
          required
        />

        <button type="submit">Book Event</button>
      </form>

      {success && <p className="success">{success}</p>}
    </div>
  );
}

export default EventDetails;
