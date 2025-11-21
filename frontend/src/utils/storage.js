export const saveSeat = (busId, seat, busName, travelName) => {
  const data = JSON.parse(localStorage.getItem("bookings")) || {};

  const booking = {
    seat,
    busId,
    busName,
    travelName,
    date: new Date().toLocaleString(),
  };

  if (!data[busId]) data[busId] = [];
  data[busId].push(booking);

  localStorage.setItem("bookings", JSON.stringify(data));
};

export const getBookedSeats = (busId) => {
  const data = JSON.parse(localStorage.getItem("bookings")) || {};
  if (!data[busId]) return [];
  return data[busId].map((b) => b.seat);
};

export const cancelSeat = (busId, seat) => {
  const data = JSON.parse(localStorage.getItem("bookings")) || {};
  if (!data[busId]) return;

  data[busId] = data[busId].filter((b) => b.seat !== seat);

  localStorage.setItem("bookings", JSON.stringify(data));
};
