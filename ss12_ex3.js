let count = 0;
let number = 2;

document.write("<h2>20 số nguyên tố đầu tiên</h2>");

while (count < 20) {
    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        count++;
        document.write(number + " ");
    }

    number++;
}
