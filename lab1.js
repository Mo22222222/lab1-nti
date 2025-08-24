const students = [
  { id: 1, name: "Ahmed", grade: 85, passed: true },
  { id: 2, name: "Mona", grade: 45, passed: false },
  { id: 3, name: "Ali", grade: 70, passed: true },
  { id: 4, name: "Sara", grade: 30, passed: false },
  { id: 5, name: "Omar", grade: 90, passed: true },
];

// Find students who did not pass
const failedStudents = students.filter(student => !student.passed);

// Convert the names of failed students to uppercase
const failedNamesUpper = failedStudents.map(student => student.name.toUpperCase());

// Return the passed students
const passedStudents = students.filter(student => student.passed);

// Calculate the average grade
const avgGrade = students.reduce((sum, student) => sum + student.grade, 0) / students.length;

// Check that all students passed
const allPassed = students.every(student => student.passed);

// Check if any student failed
const anyFailed = students.some(student => !student.passed);

// Output results
console.log("Failed students:", failedStudents);
console.log("Failed names uppercase:", failedNamesUpper);
console.log("Passed students:", passedStudents);
console.log("Average grade:", avgGrade);
console.log("All students passed?", allPassed);
console.log("Any student failed?", anyFailed);