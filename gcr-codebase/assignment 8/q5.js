// Q5. Ride-Sharing Application

class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicle) {
    super(name, rating);
    this.vehicle = vehicle; // e.g. { model, number }
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
  }

  calculateFare() {
    if (this.distance === undefined || this.distance === null || Number.isNaN(this.distance)) {
      throw new Error("Distance is required to calculate fare");
    }
    if (this.distance < 0) {
      throw new Error("Distance cannot be negative");
    }
    const baseFare = 50;
    const ratePerKm = 12;
    return baseFare + this.distance * ratePerKm;
  }
}

const rider = new User("Kashish", 4.8);
const driver = new Driver("Ramesh", 4.6, { model: "Swift Dzire", number: "UP80 AB 1234" });
console.log(`Rider: ${rider.name} (${rider.rating}) | Driver: ${driver.name} (${driver.rating}), ${driver.vehicle.model} ${driver.vehicle.number}`);

const trips = [
  new Trip("Agra", "Mathura", 58),
  new Trip("Mathura", "Vrindavan", -10),
  new Trip("Agra", "Fatehpur Sikri"), // distance not provided
];

trips.forEach((trip) => {
  try {
    console.log(`${trip.fromLocation} -> ${trip.toLocation}: Rs. ${trip.calculateFare()}`);
  } catch (error) {
    console.log(`Trip ${trip.fromLocation} -> ${trip.toLocation} failed: ${error.message}`);
  }
});