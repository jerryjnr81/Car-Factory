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
  getCarBySerialNumber(serialNumber) {
    return this.cars.find(car => car.serialNumber === serialNumber);
  }

  getAllCars() {
    return this.cars;
  }
}
// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚗 Car API running on http://localhost:${PORT}`);
});
