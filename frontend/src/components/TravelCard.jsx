import { Card, CardContent, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export const travels = [
  {
    id: 1,
    name: "KPN Travels",
    img: "/assets/1.jpg",
  },
  {
    id: 2,
    name: "SRM Travels",
    img: "/assets/2.jpg",
  },
  {
    id: 3,
    name: "RedBus",
    img: "/assets/3.jpg",
  },
];

export default function TravelCard({ travel }) {
  const navigate = useNavigate();

  return (
    <Card sx={{ maxWidth: 300, margin: "auto" }}>
      <img src={travel.img} width="100%" alt={travel.name} />
      <CardContent>
        <Typography variant="h6">{travel.name}</Typography>
        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 1 }}
          onClick={() => navigate(`/buses/${travel.id}`)}
        >
          View Buses
        </Button>
      </CardContent>
    </Card>
  );
}
