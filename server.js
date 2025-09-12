import express from "express";
const app = express();
const port = 1500;

app.use(express.json());

class Car {
  constructor(name, serialNumber, model, color, year) {
    this.name = name;
    this.serialNumber = serialNumber;
    this.model = model;
    this.color = color;
    this.year = year;
  }
}

const cars = [
  new Car("Mercedes Benz", "WDBBA48D1HA071877", "GLK 350 4matic", "Black", 2025),
  new Car("Lexus", "1FA6P8HF2B1004321", "ES 350", "Ash", 2025),
];

app.get("/", (req, res) => {
  res.json(cars);
});

app.get("/create", (req, res) => {
  res.send(`
    <h1>Create a New Car</h1>
    <form method="POST" action="/create">
      <label>Brand Name: <input type="text" name="name" required /></label><br/>
      <label>Serial Number: <input type="text" name="serialNumber" required /></label><br/>
      <label>Model: <input type="text" name="model" required /></label><br/>
      <label>Color: <input type="text" name="color" required /></label><br/>
      <label>Year: <input type="number" name="year" required /></label><br/>
      <button type="submit">Add Car</button>
    </form>
  `);
});

app.post("/create", (req, res) => {
  const { name, serialNumber, model, color, year } = req.body;

  const exists = cars.find(car => car.serialNumber === serialNumber);
  if (exists) {
    return res.send("A car with that serial number already exists.");
  }

  const newCar = new Car(name, serialNumber, model, color, parseInt(year));
  cars.push(newCar);
  res.send("Car added successfully! <a href='/'>View all cars</a>");
});


app.get("/car/:serialNumber", (req, res) => {
  const { serialNumber } = req.params;
  const car = cars.find(c => c.serialNumber === serialNumber);

  if (!car) {
    return res.status(404).send("Car not found.");
  }

  res.json(car);
});
const updateCar = (req, res) => {
  const { name, serialNumber, model, color, year } = req.body;

  if (!serialNumber) {
    return res
      .status(404)
      .json({ message: "serial number is required to update car." });
  }

  const car = cars.find((c) => c.serialNumber === serialNumber);
  if (!car) {
    return res.status(404).json({ message: "car not found" });
  }

  if (name) car.name = name;
  if (model) car.model = model;
  if (color) car.color = color;
  if (year) car.year = year;

  res.status(200).json({ message: "car updated successfully.", car });
};

const deleteCar = (req, res) => {
  const { serialNumber } = req.body;

  const index = cars.findIndex((c) => c.serialNumber === serialNumber);
  if (index == -1) {
    return res.status(404).json({ message: "Car not found." });
  }

  const deleteCar = cars.splice(index, 1);
  res
    .status(200)
    .json({ message: "Car deleted successful", car: deleteCar[0] });
};

const getCarBySerialNumber = (req, res) => {
  const { serialNumber } = req.body;

  if (!serialNumber) {
    return res
      .status(404)
      .json({ message: "serial number is required to get car." });
  }

  const car = cars.find((c) => c.serialNumber === serialNumber);
  if (!car) {
    return res.status(404).json({ message: "car not found" });
  }

  res.status(200).json({ message: "car found successfully.", car });
};

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
