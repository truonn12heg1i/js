const student = {
    name: "Nguyen Van A",
    age: 16,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Lam Dong"
    }
};

// 1. In ra name và city
console.log(student.name);
console.log(student.address.city);

// 2. Thêm email
student.email = "student@gmail.com";

// 3. Tăng age thêm 1
student.age++;

// 4. Xóa skills
delete student.skills;

// 5. In toàn bộ
console.log(student);