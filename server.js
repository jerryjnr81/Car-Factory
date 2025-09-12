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


app.get("/", (req, res) => {
  res.json(cars);
});

const updateCar = (req, res) => {
    const { name, serialNumber, model, color, year } = req.body;

    if (!serialNumber) {
        return res.status(404).json({message: "serial number is required to update car."});
    }

    const car = this.cars.find(c => c.serialNumber === serialNumber);
    if (!car) {
        return res.status(404).json({message: "car not found"});
    }


    if (name) car.name = name;
    if (model) car.model = model;
    if (color) car.color = color;
    if (year) car.year = year;

    res.status(200).json({message: "car updated successfully.", car});
}

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

