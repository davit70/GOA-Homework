// 1)
let number = Number(prompt("Enter a number"))

if (number > 50) {
    console.log("big")
} else if (number < 50 && number > 25) {
    console.log("medium")
} else {
    console.log("small")
}


// 1.2)

let number2 = Number(prompt("Enter a number"))

number2 > 50 ? console.log("big") : number2 > 25 && number2 < 50 ? console.log("medium") : console.log("small")


// 2)

// if else გამოიყენება პირობების შესამოწმებლად.
// შეგვიძლია რამდენიმე პირობის დაწერა.

// Ternary operator არის if else-ის მოკლე ფორმა.
// გამოიყენება მარტივი პირობების შესამოწმებლად.

// switch case გამოიყენება ერთი მნიშვნელობის
// სხვადასხვა შესაძლო მნიშვნელობასთან შესადარებლად.

// break აჩერებს switch-ის მუშაობას.

// 3)

let hasTicket = true
let isVip = false

if (hasTicket || isVip) {
    console.log("შესვლა ნებადართულია")
} else {
    console.log("შესვლა აკრძალულია")
}


// 4)


let isLoggedIn = true

isLoggedIn ? console.log("welcome back") : console.log("please log-in")


// 5)

// ფუნქცია არის კოდის ნაწილი რომელსაც შეგვიძლია
// რამდენჯერმე გამოვიძახოთ

// ფუნქციებს ვიყენებთ იმისთვის რომ კოდი არ გავიმეოროთ
// და პროგრამა უფრო მოწესრიგებული გავხადოთ

// ფუნქციის შექმნის ეტაპები

// 1. ვწერთ function-ს.
// 2. ვარქმევთ ფუნქციას სახელს
// 3. ფრჩხილებში ვწერთ პარამეტრებს
// 4. ვწერთ { } და მასში შეგვაქვს კოდს
// 5. ფუნქციას ვიძახებთ მისი სახელით და ()-ით

// პარამეტრები არის ცვლადები რომლებიც ფუნქციის
// შექმნის დროს იწერება ფრჩხილებში

// არგუმენტები არის მნიშვნელობები რომლებსაც
// ფუნქციის გამოძახების დროს გადავცემთ

// მაგალითად

function greet(name) {
    console.log("Hello " + name)
}

greet("Dato")

// name არის პარამეტრი.
// "Dato" არის არგუმენტი.


// 6)

function sum(a, b) {
    return a + b
}

console.log(sum(5, 10))