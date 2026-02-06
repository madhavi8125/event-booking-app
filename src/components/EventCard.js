import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="card">
      <h3>{event.name}</h3>
      <p>{event.date}</p>
      <p>{event.location}</p>
      <Link to={`/event/${event.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}

export default EventCard;
