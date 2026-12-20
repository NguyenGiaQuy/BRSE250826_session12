let result = document.getElementById("result");

function bai1() {
    let output = "";

    for (let i = 1; i <= 100; i++) {
        output += i + " ";

        if (i === 99) {
            alert("Đã hoàn thành!");
        }
    }

    result.innerHTML = "<b>Bài 1:</b><br>" + output;
}

function bai2() {
    let temperature = Number(prompt("Nhập nhiệt độ hiện tại:"));

    while (isNaN(temperature) || temperature > 100 || temperature < 20) {
        if (isNaN(temperature)) {
            temperature = Number(prompt("Dữ liệu không hợp lệ. Vui lòng nhập lại nhiệt độ:"));
        } else if (temperature > 100) {
            temperature = Number(prompt("Nhiệt độ " + temperature + " quá cao. Vui lòng giảm nhiệt độ:"));
        } else {
            temperature = Number(prompt("Nhiệt độ " + temperature + " quá thấp. Vui lòng tăng nhiệt độ:"));
        }
    }

    result.innerHTML = "<b>Bài 2:</b><br>Nhiệt độ " + temperature + " đã phù hợp.";
}

function bai3() {
    let a = 0;
    let b = 1;
    let output = "";

    for (let i = 1; i <= 20; i++) {
        output += a + " ";
        let next = a + b;
        a = b;
        b = next;
    }

    result.innerHTML = "<b>Bài 3:</b><br>20 số Fibonacci đầu tiên: " + output;
}

function bai4() {
    let a = 1;
    let b = 1;

    while (a % 5 !== 0) {
        let next = a + b;
        a = b;
        b = next;
    }

    result.innerHTML = "<b>Bài 4:</b><br>Số đầu tiên (khác 0) trong dãy Fibonacci chia hết cho 5 là: " + a;
}

function bai5() {
    let a = 0;
    let b = 1;
    let sum = 0;

    for (let i = 1; i <= 20; i++) {
        sum += a;
        let next = a + b;
        a = b;
        b = next;
    }

    result.innerHTML = "<b>Bài 5:</b><br>Tổng 20 số Fibonacci đầu tiên là: " + sum;
}

function bai6() {
    let count = 0;
    let number = 1;
    let sum = 0;

    while (count < 30) {
        if (number % 7 === 0) {
            sum += number;
            count++;
        }
        number++;
    }

    result.innerHTML = "<b>Bài 6:</b><br>Tổng 30 số chia hết cho 7 đầu tiên là: " + sum;
}

function bai7() {
    let output = "";

    for (let i = 1; i <= 100; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            output += "FizzBuzz ";
        } else if (i % 3 === 0) {
            output += "Fizz ";
        } else if (i % 5 === 0) {
            output += "Buzz ";
        } else {
            output += i + " ";
        }
    }

    result.innerHTML = "<b>Bài 7:</b><br>" + output;
}
