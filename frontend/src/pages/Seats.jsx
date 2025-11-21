import { useParams, useLocation, useNavigate } from "react-router-dom";
import SeatSelector from "../components/SeatSelector";
import { Typography, Box, Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function Seats() {
  const { busId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <Box p={2}>
      <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
      >
        Back
      </Button>

      <Typography variant="h5" mb={1}>
        {state?.busName} - Seats
      </Typography>
      <Typography variant="subtitle1" mb={2}>
        Travel: {state?.travelName}
      </Typography>

      <SeatSelector
        busId={busId}
        busName={state?.busName}
        travelName={state?.travelName}
      />
    </Box>
  );
}
