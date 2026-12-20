let result = document.getElementById("result");

function bai1() {
    let n = Number(prompt("Nhập số lượng số Fibonacci muốn in:"));

    if (isNaN(n) || n <= 0 || !Number.isInteger(n)) {
        alert("Vui lòng nhập số nguyên dương!");
        return;
    }

    let a = 0;
    let b = 1;
    let output = "";

    for (let i = 1; i <= n; i++) {
        output += a + " ";
        let next = a + b;
        a = b;
        b = next;
    }

    result.textContent = "Bài 1: " + n + " số Fibonacci đầu tiên:\n" + output;
}

function bai2() {
    let n;

    do {
        n = Number(prompt("Nhập một số nguyên dương:"));
    } while (isNaN(n) || n <= 0 || !Number.isInteger(n));

    let factorial = 1;
    let i = 1;

    while (i <= n) {
        factorial *= i;
        i++;
    }

    result.textContent = "Bài 2: " + n + "! = " + factorial;
}

function bai3() {
    let n = 5;
    let output = "Bài 3:\n\n";

    output += "Góc vuông ở dưới bên trái:\n";
    for (let i = 1; i <= n; i++) {
        let line = "";
        for (let j = 1; j <= i; j++) {
            line += "*";
        }
        output += line + "\n";
    }

    output += "\nGóc vuông ở trên bên trái:\n";
    for (let i = n; i >= 1; i--) {
        let line = "";
        for (let j = 1; j <= i; j++) {
            line += "*";
        }
        output += line + "\n";
    }

    output += "\nGóc vuông ở dưới bên phải:\n";
    for (let i = 1; i <= n; i++) {
        let line = "";
        for (let j = 1; j <= n - i; j++) {
            line += " ";
        }
        for (let j = 1; j <= i; j++) {
            line += "*";
        }
        output += line + "\n";
    }

    output += "\nGóc vuông ở trên bên phải:\n";
    for (let i = n; i >= 1; i--) {
        let line = "";
        for (let j = 1; j <= n - i; j++) {
            line += " ";
        }
        for (let j = 1; j <= i; j++) {
            line += "*";
        }
        output += line + "\n";
    }

    result.textContent = output;
}

function bai4() {
    let width = 20;
    let height = 7;
    let output = "Bài 4:\n\n";

    for (let i = 1; i <= height; i++) {
        let line = "";
        for (let j = 1; j <= width; j++) {
            if (i === 1 || i === height || j === 1 || j === width) {
                line += "*";
            } else {
                line += " ";
            }
        }
        output += line + "\n";
    }

    result.textContent = output;
}

function bai5() {
    let money = Number(prompt("Nhập số tiền ban đầu (VNĐ):"));
    let months = Number(prompt("Nhập số tháng cho vay:"));
    let rate = Number(prompt("Nhập lãi suất hàng tháng (%):"));

    if (isNaN(money) || isNaN(months) || isNaN(rate) || money <= 0 || months <= 0 || rate < 0) {
        alert("Dữ liệu không hợp lệ!");
        return;
    }

    let total = money;
    let output = "Bài 5:\n\n";

    for (let i = 1; i <= months; i++) {
        total = total + total * rate / 100;
        output += "Tháng " + i + ": " + Math.round(total).toLocaleString("vi-VN") + " VNĐ\n";
    }

    let interest = total - money;
    output += "\nSố tiền ban đầu: " + money.toLocaleString("vi-VN") + " VNĐ";
    output += "\nTổng tiền lãi: " + Math.round(interest).toLocaleString("vi-VN") + " VNĐ";
    output += "\nTổng tiền nhận được: " + Math.round(total).toLocaleString("vi-VN") + " VNĐ";

    result.textContent = output;
}
