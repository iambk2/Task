import { Card, CardContent, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function BusList({ bus }) {
  const navigate = useNavigate();

  return (
    <Card sx={{ maxWidth: 400, margin: "auto", mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{bus.name}</Typography>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 1 }}
          onClick={() =>
            navigate(`/seats/${bus.id}`, {
              state: { busName: bus.name, travelName: bus.travelName },
            })
          }
        >
          Select Seats
        </Button>
      </CardContent>
    </Card>
  );
}
