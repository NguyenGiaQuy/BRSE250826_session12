let userName = "";
let userAge = "";
let choice;

let menu =
    "===== MENU =====\n" +
    "1. Nhập tên của người dùng\n" +
    "2. Nhập tuổi của người dùng\n" +
    "3. In tên và tuổi của người dùng\n" +
    "4. In bảng cửu chương của một số\n" +
    "5. Kiểm tra số chẵn hay lẻ\n" +
    "6. Tính tổng các số từ 1 đến N\n" +
    "7. In các số trong một dãy\n" +
    "8. Kiểm tra số nguyên tố\n" +
    "9. In chuỗi đảo ngược\n" +
    "10. Thoát khỏi chương trình\n" +
    "================\n" +
    "Mời bạn nhập lựa chọn:";

do {
    let input = prompt(menu);

    if (input === null) {
        choice = 10;
    } else {
        choice = Number(input);
    }

    switch (choice) {
        case 1: {
            let name = prompt("Nhập tên của bạn:");
            if (name === null || name.trim() === "") {
                alert("Tên không được để trống!");
            } else {
                userName = name.trim();
                alert("Đã lưu tên: " + userName);
            }
            break;
        }

        case 2: {
            let age = Number(prompt("Nhập tuổi của bạn:"));
            if (isNaN(age) || !Number.isInteger(age) || age <= 0 || age >= 120) {
                alert("Tuổi không hợp lệ!");
            } else {
                userAge = age;
                alert("Đã lưu tuổi: " + userAge);
            }
            break;
        }

        case 3:
            if (userName === "" || userAge === "") {
                alert("Bạn chưa nhập đủ tên và tuổi. Hãy chọn 1 và 2 trước!");
            } else {
                alert("Tên: " + userName + "\nTuổi: " + userAge);
            }
            break;

        case 4: {
            let number = Number(prompt("Nhập một số để in bảng cửu chương:"));
            if (isNaN(number)) {
                alert("Dữ liệu không hợp lệ!");
            } else {
                let table = "Bảng cửu chương " + number + ":\n";
                for (let i = 1; i <= 10; i++) {
                    table += number + " x " + i + " = " + number * i + "\n";
                }
                alert(table);
            }
            break;
        }

        case 5: {
            let number = Number(prompt("Nhập một số nguyên:"));
            if (isNaN(number) || !Number.isInteger(number)) {
                alert("Vui lòng nhập một số nguyên!");
            } else if (number % 2 === 0) {
                alert(number + " là số chẵn");
            } else {
                alert(number + " là số lẻ");
            }
            break;
        }

        case 6: {
            let n = Number(prompt("Nhập số N:"));
            if (isNaN(n) || !Number.isInteger(n) || n < 1) {
                alert("N phải là số nguyên lớn hơn hoặc bằng 1!");
            } else {
                let sum = 0;
                for (let i = 1; i <= n; i++) {
                    sum += i;
                }
                alert("Tổng các số từ 1 đến " + n + " là: " + sum);
            }
            break;
        }

        case 7: {
            let text = prompt("Nhập dãy số, cách nhau bởi dấu phẩy (ví dụ: 1,2,3,4):");
            if (text === null || text.trim() === "") {
                alert("Dãy số không được để trống!");
            } else {
                let parts = text.split(",");
                let output = "Các số trong dãy:\n";
                let valid = true;

                for (let i = 0; i < parts.length; i++) {
                    let value = Number(parts[i].trim());
                    if (parts[i].trim() === "" || isNaN(value)) {
                        valid = false;
                        break;
                    }
                    output += "Số thứ " + (i + 1) + ": " + value + "\n";
                }

                if (valid) {
                    alert(output);
                } else {
                    alert("Dãy số có phần tử không hợp lệ!");
                }
            }
            break;
        }

        case 8: {
            let number = Number(prompt("Nhập một số nguyên:"));
            if (isNaN(number) || !Number.isInteger(number)) {
                alert("Vui lòng nhập một số nguyên!");
            } else {
                let isPrime = number >= 2;
                for (let i = 2; i <= Math.sqrt(number); i++) {
                    if (number % i === 0) {
                        isPrime = false;
                        break;
                    }
                }

                if (isPrime) {
                    alert(number + " là số nguyên tố");
                } else {
                    alert(number + " không phải là số nguyên tố");
                }
            }
            break;
        }

        case 9: {
            let text = prompt("Nhập một chuỗi:");
            if (text === null || text === "") {
                alert("Chuỗi không được để trống!");
            } else {
                let reversed = "";
                for (let i = text.length - 1; i >= 0; i--) {
                    reversed += text[i];
                }
                alert("Chuỗi đảo ngược: " + reversed);
            }
            break;
        }

        case 10:
            alert("Tạm biệt! Chương trình đã kết thúc.");
            break;

        default:
            alert("Lựa chọn không hợp lệ! Vui lòng nhập số từ 1 đến 10.");
    }
} while (choice !== 10);
