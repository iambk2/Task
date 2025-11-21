import { Grid } from "@mui/material";
import { travels } from "../data/travels";
import TravelCard from "../components/TravelCard";

export default function Home() {
  return (
    <Grid container spacing={2} p={2}>
      {travels.map((t) => (
        <Grid item xs={12} sm={6} md={4} key={t.id}>
          <TravelCard travel={t} />
        </Grid>
      ))}
    </Grid>
  );
}
