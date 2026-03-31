const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let seats = Array(20).fill("available");

app.get("/seats", (req, res) => {
  res.json(seats);
});

app.post("/book", (req, res) => {
  const { seatIndex } = req.body;

  if (seats[seatIndex] === "available") {
    seats[seatIndex] = "booked";
    return res.json({ success: true });
  } else {
    return res.json({ success: false, message: "Seat already booked" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));