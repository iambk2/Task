import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Topbar() {
  return (
    <AppBar position="static" sx={{ mb: 2 }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* App Title */}
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Travel Booking
        </Typography>

        {/* Navigation Buttons */}
        <div>
          <Button color="inherit" component={Link} to="/" sx={{ mr: 1 }}>
            Home
          </Button>

          <Button color="inherit" component={Link} to="/bookings">
            Bookings
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}
