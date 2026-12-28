// 1)

let dayNumber = 3

switch (dayNumber) {
    case 1:
        console.log("ორშაბათი")
        break;
    case 2:
        console.log("სამშაბათი")
        break;
    case 3:
        console.log("ოთხშაბათი")
        break;
    case 4:
        console.log("ხუთშაბათი")
        break;
    case 5:
        console.log("პარასკევი")
        break;
    case 6:
        console.log("შაბათი")
        break;
    case 7:
        console.log("კვირა")
        break;
    default:
        console.log("არასწორი რიცხვი")
}


// 2)

let score = 85

if (score > 90) {
    console.log("perfect")
} else if (score > 60 && score < 90) {
    console.log("decent")
} else {
    console.log("fired😡😡😡")
}



// 4)

let number = 8

if (number == 0) {
    console.log("0")
} else if (number > 0 && number % 2 == 0) {
    console.log("დადებითი ლუწი")
} else if (number > 0 && number % 2 != 0) {
    console.log("დადებითი კენტი")
} else {
    console.log("უარყოფითი რიცხვი")
}


// 5) 

let a = 10
let b = 20
let c = 30

if (a == b && b == c) {
    console.log("ყველა რიცხვი თანაბარია")
} else if (a >= b && a >= c) {
    console.log("ყველაზე დიდია a:", a)
} else if (b >= a && b >= c) {
    console.log("ყველაზე დიდია b:", b)
} else {
    console.log("ყველაზე დიდია c:", c)
}
