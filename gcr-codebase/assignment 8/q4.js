// Q4. Employee Inheritance (method overriding + runtime polymorphism)

class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    return `${this.name} works in the ${this.department} department.`;
  }
}

class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }

  // Overrides Employee.work()
  work() {
    return `${this.name} manages a team of ${this.teamSize} in the ${this.department} department.`;
  }
}

const emp = new Employee("Rohit", "Engineering");
const mgr = new Manager("Neha", "Engineering", 8);

// Runtime polymorphism: same call, behaviour decided by the actual object type
const staff = [emp, mgr];
staff.forEach((person) => console.log(person.work()));