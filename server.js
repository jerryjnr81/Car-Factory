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

  deleteCar(serialNumber) {
    const index = this.cars.findIndex(car => car.serialNumber === serialNumber);
    if (index === -1) return false;
    this.cars.splice(index, 1);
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

app.post('/create', (req, res) => {
  const newCar = carManager.createCar(req.body);
  if (newCar.error) return res.status(400).json({ error: newCar.error });
  res.status(201).json(newCar);
});

app.put("/update", (req, res) => {
    const serialNumber = req.query.serialNumber;
    const updateCar = CarManager.updateCar(serialNumber, req.body);
    if (!updateCar) return res.status(404).json({error: "Car Not Found"});
    res.json(updateCar);
});

app.delete('/delete', (req, res) => {
  const serialNumber = req.query.serialNumber;
  const deleted = carManager.deleteCar(serialNumber);
  if (!deleted) return res.status(404).json({ error: 'Car not found' });
  res.json({ message: 'Car deleted successfully' });
});

app.get('/serialNumber/:serialNumber', (req, res) => {
  const car = carManager.getCarBySerialNumber(req.params.serialNumber);
  if (!car) return res.status(404).json({ error: 'Car not found' });
  res.json(car);
});

app.get('/all', (req, res) => {
  res.json(carManager.getAllCars());
});

app.get('/', (req, res) => {
  res.send('Welcome to the Car Factory API!');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Car API running on http://localhost:${PORT}`);
});
