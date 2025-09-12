import express from 'express';
import bodyParser from 'body-parser';

class Car {
  constructor(name, model, color, year, serialNumber) {
    this.name = name;
    this.model = model;
    this.color = color;
    this.year = year;
    this.serialNumber = serialNumber;
  }
}

class CarManager {
  constructor() {
    this.cars = [];
  }

  createCar(data) {
    const { name, model, color, year, serialNumber } = data;
    if (this.getCarBySerialNumber(serialNumber)) {
      return { error: 'Car with this serial number already exists.' };
    }
    const car = new Car(name, model, color, year, serialNumber);
    this.cars.push(car);
    return car;
  }

  updateCar(serialNumber, updateData) {
    const car = this.getCarBySerialNumber(serialNumber);
    if (!car) return null;

    car.name = updateData.name || car.name;
    car.model = updateData.model || car.model;
    car.color = updateData.color || car.color;
    car.year = updateData.year || car.year;


    return true;
  }

  getCarBySerialNumber(serialNumber) {
    return this.cars.find(car => car.serialNumber === serialNumber);
  }

  getAllCars() {
    return this.cars;
  }
}

const app = express();
const CarManager = new CarManager();

app.use(bodyParser.json());

app.put("/update", (req, res) => {
    const serialNumber = req.query.serialNumber;
    const updateCar = CarManager.updateCar(serialNumber, req.body);
    if (!updateCar) return res.status(404).json({error: "Car Not Found"});
    res.json(updateCar);
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚗 Car API running on http://localhost:${PORT}`);
});
