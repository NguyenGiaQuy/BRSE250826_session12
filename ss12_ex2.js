function chonBai(so) {
    switch (so) {
        case 1:
            bai1();
            break;
        case 2:
            bai2();
            break;
        case 3:
            bai3();
            break;
        case 4:
            bai4();
            break;
        case 5:
            bai5();
            break;
        case 6:
            bai6();
            break;
        case 7:
            bai7();
            break;
        case 8:
            bai8();
            break;
        default:
            alert("Bài không tồn tại!");
    }
}

function bai1() {
    let c = Number(prompt("Nhập nhiệt độ C:"));

    if (isNaN(c)) {
        alert("Dữ liệu không hợp lệ!");
    } else {
        let f = c * 9 / 5 + 32;
        alert(c + " độ C = " + f + " độ F");
    }
}

function bai2() {
    let meter = Number(prompt("Nhập số mét:"));

    if (isNaN(meter) || meter < 0) {
        alert("Dữ liệu không hợp lệ!");
    } else {
        let feet = meter * 3.28084;
        alert(meter + " mét = " + feet.toFixed(2) + " feet");
    }
}

function bai3() {
    let a = Number(prompt("Nhập cạnh a của hình vuông:"));

    if (isNaN(a) || a <= 0) {
        alert("Cạnh phải là số lớn hơn 0!");
    } else {
        alert("Diện tích hình vuông là: " + a * a);
    }
}

function bai4() {
    let a = Number(prompt("Nhập cạnh a của hình chữ nhật:"));
    let b = Number(prompt("Nhập cạnh b của hình chữ nhật:"));

    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        alert("Các cạnh phải là số lớn hơn 0!");
    } else {
        alert("Diện tích hình chữ nhật là: " + a * b);
    }
}

function bai5() {
    let a = Number(prompt("Nhập cạnh góc vuông a:"));
    let b = Number(prompt("Nhập cạnh góc vuông b:"));

    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        alert("Các cạnh phải là số lớn hơn 0!");
    } else {
        alert("Diện tích tam giác vuông là: " + (a * b) / 2);
    }
}

function bai6() {
    alert("Phương trình bậc 1 có dạng: ax + b = 0");
    let a = Number(prompt("Nhập hệ số a:"));
    let b = Number(prompt("Nhập hệ số b:"));

    if (isNaN(a) || isNaN(b)) {
        alert("Dữ liệu không hợp lệ!");
    } else if (a === 0) {
        if (b === 0) {
            alert("Phương trình có vô số nghiệm");
        } else {
            alert("Phương trình vô nghiệm");
        }
    } else {
        let x = -b / a;
        alert("Phương trình có nghiệm x = " + x);
    }
}

function bai7() {
    alert("Phương trình bậc 2 có dạng: ax² + bx + c = 0");
    let a = Number(prompt("Nhập hệ số a:"));
    let b = Number(prompt("Nhập hệ số b:"));
    let c = Number(prompt("Nhập hệ số c:"));

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        alert("Dữ liệu không hợp lệ!");
    } else if (a === 0) {
        if (b === 0) {
            if (c === 0) {
                alert("Phương trình có vô số nghiệm");
            } else {
                alert("Phương trình vô nghiệm");
            }
        } else {
            alert("a = 0, phương trình trở thành bậc 1 và có nghiệm x = " + (-c / b));
        }
    } else {
        let delta = b * b - 4 * a * c;

        if (delta < 0) {
            alert("Delta = " + delta + " < 0, phương trình vô nghiệm");
        } else if (delta === 0) {
            let x = -b / (2 * a);
            alert("Delta = 0, phương trình có nghiệm kép x1 = x2 = " + x);
        } else {
            let x1 = (-b + Math.sqrt(delta)) / (2 * a);
            let x2 = (-b - Math.sqrt(delta)) / (2 * a);
            alert(
                "Delta = " + delta + " > 0, phương trình có 2 nghiệm phân biệt:\n" +
                "x1 = " + x1.toFixed(2) + "\n" +
                "x2 = " + x2.toFixed(2)
            );
        }
    }
}

function bai8() {
    let age = Number(prompt("Nhập một số:"));

    if (isNaN(age)) {
        alert("Dữ liệu không hợp lệ!");
    } else if (Number.isInteger(age) && age > 0 && age < 120) {
        alert(age + " có thể là tuổi của một người");
    } else {
        alert(age + " không phải là tuổi của một người");
    }
}
