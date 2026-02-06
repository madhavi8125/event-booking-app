import { useState } from "react";
import events from "../data/events";
import EventCard from "../components/EventCard";

function Home() {
  const [search, setSearch] = useState("");

  const filteredEvents = events.filter((event) =>
    event.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2 style={{ color: "#667eea" }}>Upcoming Events</h2>


      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", marginBottom: "20px", width: "300px" }}
      />

     <div className="card-container">
  {filteredEvents.length === 0 ? (
    <p>No events found.</p>
  ) : (
    filteredEvents.map((event) => (
      <EventCard key={event.id} event={event} />
    ))
  )}
</div>

    </div>
  );
}

export default Home;
