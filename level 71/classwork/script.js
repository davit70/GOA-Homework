// 1) გააკეთეთ 3-3 ცალი მაგალითი ყველა შედარების ოპერატორზე (<,>,<=,>=,==,!==)
console.log(5 < 10)
console.log(3 < 7)
console.log(2 < 9)

console.log(10 > 5)
console.log(8 > 3)
console.log(15 > 9)

console.log(5 <= 5)
console.log(3 <= 7)
console.log(8 <= 10)

console.log(10 >= 5)
console.log(7 >= 7)
console.log(15 >= 9)

console.log(5 == 5)
console.log(10 == 10)
console.log("hello" == "hello")

console.log(5 !== 10)
console.log(7 !== 3)
console.log("hello" !== "world")


// 2) გააკეთეთ თითო მაგალითი ყველა სახის ლოგიკურ ოპერატორზე (and, or, not)
console.log(10 > 5 && 8 > 3)

console.log(10 < 5 || 8 > 3)

console.log(!false)


// 3) ცვლადში შეინახეთ თქვენთვის სასურველი ნებისმიერი რიცხვი. თქვენი დავალებაა დაწეროთ პირობა, თუ რიცხვი
//  იქნება მეტი 18-ზე, გამოიტანოთ console-ში "Adult!", სხვა შემთხვევაში კი "child".

let age = 20;

if (age > 18) {
    console.log("Adult!")
} else {
    console.log("child")
}


// 4:

let name = "dato"

name === "dato" ? console.log("correct!") : console.log("incorrect!")