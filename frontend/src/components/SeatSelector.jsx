import React, { useState, useEffect } from "react";
import { Button, Box } from "@mui/material";
import toast from "react-hot-toast";
import { getBookedSeats, saveSeat } from "../utils/storage";

export default function SeatSelector({ busId, busName, travelName }) {
  const seats = Array.from({ length: 10 }, (_, i) => i + 1);

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [booked, setBooked] = useState([]);

  // Load booked seats every time component renders
  useEffect(() => {
    setBooked(getBookedSeats(busId));
  }, [busId]);

  const toggleSeat = (seat) => {
    if (selectedSeats.includes(seat)) {
      // unselect seat
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else {
      // select seat
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const handleBook = () => {
    if (selectedSeats.length === 0) {
      toast.error("Please select at least one seat");
      return;
    }

    selectedSeats.forEach((seat) => {
      saveSeat(busId, seat, busName, travelName);
    });

    toast.success(`Booked seats: ${selectedSeats.join(", ")}`);

    // refresh booked seats
    setBooked(getBookedSeats(busId));
    setSelectedSeats([]);
  };

  return (
    <Box sx={{ textAlign: "center" }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 2,
          maxWidth: 350,
          margin: "auto",
        }}
      >
        {seats.map((s) => {
          const isBooked = booked.includes(s);
          const isSelected = selectedSeats.includes(s);

          return (
            <Button
              key={s}
              disabled={isBooked}
              onClick={() => toggleSeat(s)}
              sx={{
                backgroundColor: isBooked
                  ? "red"       // booked
                  : isSelected
                  ? "blue"      // selected
                  : "green",    // available
                "&:hover": {
                  backgroundColor: isBooked
                    ? "red"
                    : isSelected
                    ? "blue"
                    : "green",
                },
                color: "#fff",
              }}
            >
              {s}
            </Button>
          );
        })}
      </Box>

      <Button variant="contained" sx={{ mt: 3 }} onClick={handleBook}>
        Book Seats
      </Button>
    </Box>
  );
}
