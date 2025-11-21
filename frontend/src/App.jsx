import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Buses from "./pages/Buses";
import Seats from "./pages/Seats";
import Topbar from "./components/Topbar";
import Bookings from "./pages/Bookings";

export default function App() {
  return (
    <>
      <Topbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buses/:travelId" element={<Buses />} />
        <Route path="/seats/:busId" element={<Seats />} />
        <Route path="/bookings" element={<Bookings />} />
      </Routes>
    </>
  );
}
