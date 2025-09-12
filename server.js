import express from "express";
const app = express();
const port = 1500;

app.use(express.json());

class Car {
  constructor(name, serialNumber, model, color, year) {
    this.name = name;              // Changed from Name to name
    this.serialNumber = serialNumber;  // Changed from SerialNumber to serialNumber
    this.model = model;            // Changed from Model to model
    this.color = color;            // Changed from Color to color
    this.year = year;              // Changed from Year to year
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

    const car = cars.find(c => c.serialNumber === serialNumber);  // changed this.cars to cars
    if (!car) {
        return res.status(404).json({message: "car not found"});
    }

    if (name) car.name = name;
    if (model) car.model = model;
    if (color) car.color = color;
    if (year) car.year = year;

    res.status(200).json({message: "car updated successfully.", car});
}

const deleteCar = (req, res) => {   // added const before deleteCar
    const {serialNumber } = req.body;

    const index = cars.findIndex(c => c.serialNumber === serialNumber); // fixed typo and this.cars -> cars
    if (index == -1) {
        return res.status(404).json({message: 'Car not found.'});
    }

    const deleteCar = cars.splice(index, 1);
    res.status(200).json({message: 'Car deleted successful', car: deleteCar[0] });

};

const getCarBySerialNumber = (req, res) => {   // added const before getCarBySerialNumber
    const { serialNumber } = req.body;

    if (!serialNumber) { 
        return res.status(404).json({message: "serial number is required to get car."});
    }

    const car = cars.find(c => c.serialNumber === serialNumber);  // changed this.cars to cars
    if (!car) {
        return res.status(404).json({message: "car not found"});
    }

    res.status(200).json({message: "car found successfully.", car});
}


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
