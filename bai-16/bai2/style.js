const scores = {
    math: 8,
    physics: 6.5,
    chemistry: 9,
    english: 5
};

// 1. Dùng for-in in ra từng môn và điểm
for (let subject in scores) {
    console.log(subject + ": " + scores[subject]);
}

// 2. Tính điểm tb
let values = Object.values(scores);
let sum = 0;
for (let i = 0; i < values.length; i++) {
    sum += values[i];
}
let average = sum / values.length;

console.log("Điểm trung bình:", average);

// 3. Tìm môn điểm cao nhất
function bestSubject(scores) {
    let best = "";
    let max = 0;
    for (let subject in scores) {
        if (scores[subject] > max) {
            max = scores[subject];
            best = subject;
        }
    }
    return best;
}

console.log(bestSubject(scores));