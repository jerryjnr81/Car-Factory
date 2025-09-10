import express from "express";
const app = express();
const port = 1500;

app.use(express.json());

class Car {
  constructor(name, serialNumber, model, color, year) {
    this.Name = name;
    this.SerialNumber = serialNumber;
    this.Model = model;
    this.Color = color;
    this.Year = year;
  }
}
const cars = [
  new Car(
    "Mercedes Benz",
    "WDBBA48D1HA071877",
    "GLK 350 4matic",
    "Black",
    2025
  ),
  new Car("Lexus", "1FA6P8HF2B1004321", "ES 350", "Ash", 2025),
];

// Fetch all cars
app.get("/cars", (req, res) => {
  res.json(cars);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
