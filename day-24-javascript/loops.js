// loops
// for loops->normal one
// while
// do while
// for in
// for of

// for loop->(when to stop) kaha samma gayera rokine
// starting; ending; increment/decrement

// for (let i = 1; i < 100; i++) {
//     // console.log(i)  
//     console.log(i,"hello")
// }

// calculate the sum of all numbers from 1 to 100
// let sum = 0
// for (let i = 1; i <= 100; i++) {
//     // sum +=i
//     sum = sum+1
//     console.log(sum)  
//     // console.log(i,"hello")
// }

// // print all even numbers between 1 and 50.
// for (let i = 1; i <= 50; i++) 
//             if (i % 2 == 0) {
//                 console.log(i);
//             }





// while loop-> kaile samma loop chalaune
// while(condition){
//     statement
// }

// // infinite loop
// while(true){
//     console.log("hello")

// }

// let i = 1
// // 11!==10
// while(i!==10){
//     console.log(i)
//     i++
// }

// let i = 1
// // 11!==10
// while(i<=10){
//     console.log(i)
//     i++
// }


let sum = 0
let mod 
let num = 121
let i = 1
let copy = num

while(num!==0){
    mod = num%10
    sum = (sum*10)+mod
    num = Math.floor(num/10)
    // console.log("divide wala num",num)
    
}
console.log(sum)
// console.log(num)
if(sum==copy){
    console.log("the number is palindrone")
}else{
    console.log("number is not palindrone")
}