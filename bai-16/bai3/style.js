const students = [
    { name: "An", score: 8 },
    { name: "Bình", score: 5 },
    { name: "Chi", score: 9 },
    { name: "Dũng", score: 4 }
];

// 1. In tên, điểm từng sinh viên
function printAll(students) {
    for (let i = 0; i < students.length; i++) {
        console.log(students[i].name + " - "+ students[i].score + " điểm");
    }
}

// 2. Trả về mảng sinh viên có điểm >= 5
function getPassed(students) {
    let result = [];
    for (let i = 0; i < students.length; i++) {
        if (students[i].score >= 5) {
            result.push(students[i]);
        }
    }
    return result;
}

// 3. Tìm sinh viên theo tên
function findByName(students, name) {
    for (let i = 0; i < students.length; i++) {
        if (students[i].name === name) {
            return students[i];
        }
    }
    return null;
}

// Gọi hàm kiểm tra
printAll(students);

console.log(getPassed(students));

console.log(findByName(students, "Chi"));
console.log(findByName(students, "Nam"));