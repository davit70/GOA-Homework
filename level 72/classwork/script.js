// 1)

function greet(name = "stranger") {
    console.log("Hello " + name);
}

greet("Dato")


// 2)

function double(number) {
    console.log(number * number);
}

double(5)


// 3)

function checkOdd(number) {
    if (number % 2 == 0) {
        console.log("ლუწი");
    } else {
        console.log("კენტი");
    }
}

checkOdd(5)

// 4)

function BMI(height, weight) {
    console.log(weight / (height * height));
}

BMI(1.75, 70)