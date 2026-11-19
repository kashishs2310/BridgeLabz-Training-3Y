// Q7. Banking Application (private fields)

class BankAccount {
  #balance;

  constructor(initialBalance = 0) {
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount <= 0) {
      throw new Error("Deposit amount must be greater than 0");
    }
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (amount <= 0) {
      throw new Error("Withdrawal amount must be greater than 0");
    }
    if (amount > this.#balance) {
      throw new Error("Insufficient balance");
    }
    this.#balance -= amount;
    return this.#balance;
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(1000);

// Valid deposits
account.deposit(500);
console.log("After deposit of 500:", account.getBalance());
account.deposit(250);
console.log("After deposit of 250:", account.getBalance());

// Invalid withdrawals
try {
  account.withdraw(5000);
} catch (error) {
  console.log("Withdrawal failed:", error.message);
}

try {
  account.withdraw(-100);
} catch (error) {
  console.log("Withdrawal failed:", error.message);
}

// Valid withdrawal
account.withdraw(300);
console.log("After withdrawal of 300:", account.getBalance());

// #balance cannot be accessed directly
console.log("Direct access:", account.balance); // undefined