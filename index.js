let balance = Number(prompt("Balansınızı daxil edin:"));

let amount = Number(prompt("Çıxarmaq istədiyiniz məbləği daxil edin:"));

if (amount > balance) {

    console.log("Balans kifayət deyil");

} else if (amount % 10 === 0) {

    balance -= amount;

    console.log("Əməliyyat uğurludur");

    console.log("Qalan balans:", balance);

    if (balance < 20) {

        console.log("Xəbərdarlıq: Balans 20 AZN-dən azdır!");

    }

} else {

    console.log("Məbləğ 10-un qatında olmalıdır");

}


// task 2

let loan = 1200;

let months = 12;

let payment = loan / months;

let remaining = loan;

for (let month = 1; month <= months; month++) {

    remaining -= payment;

    console.log(

        month + "-ci ay: " + payment + " AZN — Qalıq: " + remaining + " AZN"

    );

}


// task 3 

let number = 584729;

let count = 0;

while (number > 0) {

    number = Math.floor(number / 10);

    count++;

}

console.log("Ədəd " + count + " rəqəmlidir.");



// task 4

let number2 = 5832;

let sum = 0;

while (number2 > 0) {

    sum += number2 % 10;

    number2 = Math.floor(number2 / 10);

}

console.log(sum);



// task 5

for (let i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {

        console.log("FizzBuzz");

    } else if (i % 3 === 0) {

        console.log("Fizz");

    } else if (i % 5 === 0) {

        console.log("Buzz");

    } else {

        console.log(i);

    }

}

