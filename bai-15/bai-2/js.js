console.log("Phần A");

const words = ["javascript", "html", "css", "react", "node", "typescript", "git"];


// 1. Lọc từ dài hơn 4 ký tự, viết hoa chữ cái đầu và nối chuỗi
let result1 = words
    .filter(word => word.length > 4)
    .map(word => word[0].toUpperCase() + word.slice(1))
    .join(", ");

console.log(result1);


// 2. Tổng số ký tự
let result2 = words.reduce((sum, word) => sum + word.length, 0);

console.log(result2);


// 3. Từ dài nhất
let result3 = words.reduce((longest, word) => {
    if (word.length > longest.length) {
        return word;
    }
    return longest;
});

console.log(result3);

console.log("Phần B");



const nested = [1, [2, 3], [4, [5, 6]], 7];

// 4. Dùng flat() làm phẳng 1 cấp
let result4 = nested.flat();

console.log(result4);

// 5. Dùng flat() làm phẳng hoàn toàn
let result5 = nested.flat(Infinity);

console.log(result5);

// 6. Dùng concat() nối các mảng
let result6 = ["a", "b"].concat(["c"], ["d", "e"]);

console.log(result6);

// 7. Dùng Array.from() tách chuỗi thành mảng ký tự
let result7 = Array.from("hello");

console.log(result7);

// 8. Dùng fill() tạo mảng gồm 5 số 0
let result8 = Array(5).fill(0);

console.log(result8);

// 9. Dùng at() lấy phần tử cuối cùng của mảng words
let result9 = words.at(-1);

console.log(result9);