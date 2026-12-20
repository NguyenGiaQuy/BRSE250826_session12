function bai1() {
    let a = Number(prompt("Nhập số a:"));
    let b = Number(prompt("Nhập số b:"));

    if (isNaN(a) || isNaN(b)) {
        alert("Dữ liệu không hợp lệ!");
    } else if (b === 0) {
        alert("Không thể chia cho 0!");
    } else if (a % b === 0) {
        alert(a + " chia hết cho " + b);
    } else {
        alert(a + " không chia hết cho " + b);
    }
}

function bai2() {
    let age = Number(prompt("Nhập tuổi của học sinh:"));

    if (isNaN(age) || age <= 0) {
        alert("Tuổi không hợp lệ!");
    } else if (age < 15) {
        alert("Học sinh " + age + " tuổi không đủ điều kiện vào học lớp 10");
        console.log("Học sinh " + age + " tuổi không đủ điều kiện vào học lớp 10");
    } else {
        alert("Học sinh " + age + " tuổi đủ điều kiện vào học lớp 10");
        console.log("Học sinh " + age + " tuổi đủ điều kiện vào học lớp 10");
    }
}

function bai3() {
    let number = Number(prompt("Nhập một số nguyên bất kỳ:"));

    if (isNaN(number) || !Number.isInteger(number)) {
        alert("Vui lòng nhập một số nguyên!");
    } else if (number > 0) {
        alert(number + " lớn hơn 0");
    } else if (number < 0) {
        alert(number + " nhỏ hơn 0");
    } else {
        alert("Số vừa nhập bằng 0");
    }
}

function bai4() {
    let x = Number(prompt("Nhập số nguyên thứ nhất:"));
    let y = Number(prompt("Nhập số nguyên thứ hai:"));
    let z = Number(prompt("Nhập số nguyên thứ ba:"));

    if (isNaN(x) || isNaN(y) || isNaN(z)) {
        alert("Dữ liệu không hợp lệ!");
    } else {
        let max = x;

        if (y > max) {
            max = y;
        }

        if (z > max) {
            max = z;
        }

        alert("Giá trị lớn nhất của " + x + ", " + y + ", " + z + " là: " + max);
    }
}

function bai5() {
    let test = Number(prompt("Nhập điểm bài kiểm tra:"));
    let midterm = Number(prompt("Nhập điểm thi giữa kỳ:"));
    let final = Number(prompt("Nhập điểm thi cuối kỳ:"));

    if (
        isNaN(test) || isNaN(midterm) || isNaN(final) ||
        test < 0 || test > 10 ||
        midterm < 0 || midterm > 10 ||
        final < 0 || final > 10
    ) {
        alert("Điểm phải là số từ 0 đến 10!");
    } else {
        let average = (test + midterm * 2 + final * 3) / 6;
        let rank;

        if (average >= 9) {
            rank = "Xuất Sắc";
        } else if (average >= 8) {
            rank = "Giỏi";
        } else if (average >= 6.5) {
            rank = "Khá";
        } else if (average >= 5) {
            rank = "Trung Bình";
        } else {
            rank = "Yếu";
        }

        alert("Điểm trung bình: " + average.toFixed(2) + "\nHọc lực: " + rank);
    }
}
