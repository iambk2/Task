import { useParams, useNavigate } from "react-router-dom";
import BusList from "../components/BusList";
import { buses } from "../data/buses";
import { Grid, Typography, Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";


export default function Buses() {
  const { travelId } = useParams();
  const list = buses[travelId];
  const navigate = useNavigate();

  return (
    <>
     <Button
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
      >
        Back
      </Button>

      <Grid container spacing={2} p={2}>
      {list.map((bus) => (
        <Grid item xs={12} sm={6} key={bus.id}>
          <BusList bus={bus} />
        </Grid>
      ))}
    </Grid>

    </>
  
  );
}
