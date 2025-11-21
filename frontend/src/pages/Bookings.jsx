import React from "react";
import { Card, CardContent, Typography, Box, Button } from "@mui/material";
import toast from "react-hot-toast";
import { cancelSeat } from "../utils/storage";

export default function Bookings() {
  const [bookingsData, setBookingsData] = React.useState(
    JSON.parse(localStorage.getItem("bookings")) || {}
  );

  const refreshBookings = () => {
    setBookingsData(JSON.parse(localStorage.getItem("bookings")) || {});
  };

  const handleCancel = (busId, seat) => {
    cancelSeat(busId, seat);
    toast.success(`Seat ${seat} cancelled`);
    refreshBookings();
  };

  // Flatten into a single array
  const allBookings = Object.values(bookingsData).flat();

  if (allBookings.length === 0) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h5" mb={2}>
          Your Bookings
        </Typography>
        <Typography>No bookings found.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" mb={3}>
        Your Bookings
      </Typography>
      {/* <Button
        variant="contained"
        color="error"
        onClick={() => {
          localStorage.removeItem("bookings");
          setBookingsData({});
          toast.success("All old bookings cleared");
        }}
      >
        Clear Old Bookings
      </Button> */}

      {allBookings.map((b, index) => (
        <Card
          key={index}
          sx={{
            mb: 2,
            borderLeft: "6px solid #1976d2",
            borderRadius: 2,
            boxShadow: 3,
          }}
        >
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {b.travelName}
            </Typography>

            <Typography variant="subtitle1" sx={{ mt: 1 }}>
              Bus: <strong>{b.busName}</strong>
            </Typography>

            <Typography sx={{ mt: 1 }}>
              Seat Number: <strong>{b.seat}</strong>
            </Typography>

            <Typography sx={{ mt: 1, color: "gray" }}>
              Booking Time: {b.date}
            </Typography>

            <Button
              variant="outlined"
              color="error"
              sx={{ mt: 2 }}
              onClick={() => handleCancel(b.busId, b.seat)}
            >
              Cancel Booking
            </Button>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
