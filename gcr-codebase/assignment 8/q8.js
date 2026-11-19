// Q8. Movie Ticket Booking System

class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}

// Added to MovieTicket.prototype after the class definitions
MovieTicket.prototype.printTicket = function () {
  console.log(`Movie: ${this.movieName} | Seat: ${this.seatNo} | Price: Rs. ${this.price}`);
};

const t1 = new OnlineTicket("Interstellar", "A12", 300, 30);
const t2 = new OnlineTicket("Inception", "C5", 250, 25);

// printTicket() is found through the prototype chain:
// OnlineTicket.prototype -> MovieTicket.prototype
t1.printTicket();
console.log("Total amount:", t1.getTotalAmount());
t2.printTicket();
console.log("Total amount:", t2.getTotalAmount());

console.log("Own property of t1?", t1.hasOwnProperty("printTicket")); // false
console.log("Found on MovieTicket.prototype?", MovieTicket.prototype.hasOwnProperty("printTicket")); // true
console.log("t1 instanceof MovieTicket:", t1 instanceof MovieTicket);