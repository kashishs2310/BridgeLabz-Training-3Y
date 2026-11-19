// Q1. Student Result Processing (reduce + Classes)

class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  calculateAverage() {
    if (this.marks.length === 0) return 0;
    const total = this.marks.reduce((sum, mark) => sum + mark, 0);
    return total / this.marks.length;
  }

  getGrade() {
    const avg = this.calculateAverage();
    if (avg >= 80) return "A";
    if (avg >= 60) return "B";
    if (avg >= 40) return "C";
    return "F";
  }
}

// Testing with 3 students
const students = [
  new Student("Aarav", [90, 85, 92, 88]),
  new Student("Riya", [70, 65, 60, 72]),
  new Student("Kunal", [30, 35, 28, 40]),
];

students.forEach((s) => {
  console.log(`${s.name} -> Average: ${s.calculateAverage().toFixed(2)}, Grade: ${s.getGrade()}`);
});