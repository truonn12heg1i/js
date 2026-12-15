let score = 6.5;
let absenday = 2;

console.log("Điểm:" ,score);
console.log("Số Ngày Vắng Học:" ,absenday);

if ( score < 0 || score > 10 ) {
    console.log("Điểm kh hợp lệ");
}
else {
    if( score >= 9.25 ){
        console.log("Học Sinh Xuất Sắc");
    }
    else if ( score >= 8 ){
        console.log("Học Sinh Giỏi")
    }
    else if ( score >= 6.75) {
        console.log("Học Sinh Khá");
    }
    else if ( score >= 5) {
        console.log("Học Sinh Trung Bình");
    }
    else{
        console.log("Học Sinh Yếu");
    }
}

if ( score >= 9.5 && absenday <=2 ) {
        console.log("Được Nhận Học Bổng");
}
else {
    console.log("Không Đủ Điều Kiện Nhận Học Bổng");
    
}