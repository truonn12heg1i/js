const scores = [7, 8.5, 4, 9, 6, 3.5, 10, 5, 8, 2];

function getAverage(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return Number((sum / arr.length).toFixed(2));
}


function getMax(arr) {
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
function getMin(arr) {
    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}
function countPassed(arr) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= 5) {
            count++;
        }
    }
    return count;
}

function getFailedScores(arr) {
    let failed = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 5) {
            failed.push(arr[i]);
        }
    }

    return failed;
}
console.log("Trung bình:", getAverage(scores));
console.log("Cao nhất:", getMax(scores));
console.log("Thấp nhất:", getMin(scores));
console.log("Số học sinh đạt:", countPassed(scores));
console.log("Điểm chưa đạt:", getFailedScores(scores));