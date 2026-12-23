// console.log("conditional statements in js")
// if
// if else
    // if else if
// return statement/early return
// ternary operator?
// switch
// break

// let age = 3
// syntax
// if(condition){
// statement(if condition is true)
// }else{
//     // statment (if condition is false)
// }

// }
// if(age>=18){
//     console.log("you can vote because your age is",age)
// }else{
//     console.log("yo cannot vote because your age is",age)
// }

// let num = 20
// 20%5==0
// 20%11==0
// if true->20 can divisible by 5 and 11
// if false->num cannot divisible by 5 and 11
// if(num%5==0){
//     console.log(`${num} can divisible by 5`)

// }else{
//     console.log(`${num} cannot divisible by 5`)
// }


// let marks = 30
// if(marks>=90){
//     console.log("A+")
// }else if(marks>=80){
//     console.log("A")
// }else if(marks>=70){
//     console.log("B")
// }else if(marks>=60){
//     console.log("C")

// }else{
//     console.log("F")
// }

// let age = 3;
// if (age >= 18) return console.log("you can vote")
//     return console.log("you cannot vote")

// let marks = 30
// if(marks>=90)return console.log("A+")
// else if(marks>=80)return console.log("A")
// else if(marks>=70)return console.log("B")
// else if(marks>=60)return console.log("C")

// return console.log("F")

// ternary operator
// let age = 20
// let result =(age>=18)?"you can vote":"you cannot vote"
// return console.log(result)
// return-> return statements return the code but didnot execute further code
// prompt->string ma dinxa
// integer ma convert garxa -> parseInt
// alert("hello")


// let age = parseInt(prompt("enter any number"))
// console.log(typeof(age))

// let result =(age===18)?`${age} you can vote`: `${age} you cannot  vote`
// console.log(result)
// // '18'===18


// switch and break statement
// let day = 2
// switch(day){
//     case 1:
// console.log("sunday")
// break
// case 2:
// console.log("monday")
// break
// case 3:
// console.log("tuesday")
// break
// case 4:
// console.log("wednesday")
// break
// default:
//     ("invalid option")
// }


// make a calculator
// num1
// op-?+-*/
// num2

// let num1 = parseInt(prompt("enter num1:"))//int
//  let op = prompt("enter any operator like + - / = *:")//string
//  let num2 = parseInt(prompt("enter num2:"))//number/integer

// let num1 = 30
// let op ='+'
// let num2 = 10

// switch(op){
// case '+':
//     let sum = num1+num2
//     console.log(sum)
//     break;

//     case'-':
//     let sub = num1-num2
//     console.log(sub)
//     break;

//     case'*':
//     let sut = num1*num2
//     console.log(sut)
// break;

// case'%':
// let sus =num1%num2
// console.log(sus)
// break;
// }


// rock>scissor, scissor>paper, paper>rock

let user1='rock'
let user2='rock'


if(user1===user2){
    console.log("draw")
}else if(user1==='rock' && user2==='scissor'){
    console.log("user1")
}else if(user1==='scissor' && user2==='paper'){
    console.log("user1")
}
else if(user1==='paper' && user2==='rock'){
    console.log("user1")
}else{
    console.log("user2")
}



