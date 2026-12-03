
// 1. The Generic Function: count
function count<T>(arr: T[], predicate: (item: T) => boolean): number {
  let total = 0;
  for (const item of arr) {
    if (predicate(item)) {
      total++;
    }
  }
  return total;
}
// 2. Students Array
interface Student {
  name: string;
  grade: number;
}

const students: Student[] = [
  { name: "Zahra", grade: 88 },
  { name: "Omid", grade: 55 },
  { name: "Sadaf", grade: 75 },
  { name: "Bashir", grade: 42 },
  { name: "Mahsa", grade: 95 }
];

// Count students with a passing grade (>= 60)
const passingStudents = count(students, (student) => student.grade >= 60);
console.log("Passing students:", passingStudents); // Expected output: 3
// 3. Cities Array
const cities: string[] = [
  "Kabul",
  "Bamyan",
  "Khost",
  "Herat",
  "Kandahar"
];

// Count cities starting with the letter "K"
const kCities = count(cities, (city) => city.startsWith("K"));
console.log("Cities starting with K:", kCities); 