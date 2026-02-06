import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import EventDetails from "./pages/EventDetails";
import Bookings from "./pages/Bookings";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/event/:id" element={<EventDetails />} />
        <Route path="/bookings" element={<Bookings />} />
      </Routes>
      <footer style={{ textAlign: "center", padding: "15px", marginTop: "20px" }}>
  © 2026 Event Booking App | Built by Madhavi
        </footer>
    </Router>
  );
}

export default App;

