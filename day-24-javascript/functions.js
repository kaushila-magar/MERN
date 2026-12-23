// console.log("function in js")

// // function-> breaking down into small  modules to perform any specific tasks, 
// // reusable codes.

// // types of function:
// // 1.function statement
// // 2.function expression
// // 3.far arrow function/arrow function



// // function statement
// function add(a,b){
//     console.log("function statement")
// }
// add()

// // function expression
// let hello = function(){
//     console.log("function expression")
// }
// hello()

// // fat arrow function
// let fn = ()=>{
//     console.log("arrow function")
// }
// fn()

// // parameter and arguments

// // declaring a function
// let sum = (a,b=0)=>{  //(a,b)->parameters
//     console.log(a+b)
// }

// // calling the function
// sum(4,5)   //(4,5->arguments)


// let game = (user1,user2)=>{
//     if (user1===user2) return "draw";
//     else if (user1==="rock"&& user2==="scissor")return "user1 won";
//     else if (user1==="scissor"&& user2==="paper")return "user1 won";
//     else if (user1==="paper"&& user2==="rock")return "user1 won";
//     return "user2 won"
// };

// // calling the function
// let b = game("rock", "scissor");
// console.log(b);
// console.log(game("rock","scissor"));
// console.log(game("scissor","rock"));
// console.log(game("rock","scissor"));
// console.log(game("rock","scissor"));
// console.log(game("rock","scissor"));

//write a function to find out whether the given number is odd or even
// let oddEven = (a)=>{
//     console.log(a)
//     if(a%2===0) return  '${a} is even number'
//     return '${a} is odd number'
// }
// console.log(oddEven(41))


// rest and spread operators
// let data = (x, y,...a)=>{
//     console.log(x,y,a)
// }
// data(1,2,3,4,5,6,7,8,9,0)

// ...-> function rest operator
// ...-> array or object-> spread operator


// first class function
// higher order function
// pure and impure function
// closure
// lexical scoping
// IIFE(Immediately Invoked function Expression)

// let hello2 = (() => {
//     console.log("hello from fat arrow function")
// })()
// let data4 = (function () {
//     console.log("from hello3")
// })()
// let data5 = (function hello3() {
//     console.log("from hello3")
// })()

// // first order function-> yesto function jasma chai argument bata arko function pass hunxa
// let fn1 = (a) => {
//     console.log(a)
//     a()
// }
// fn1(() => {

//     console.log("i am first order function")
// })


//higher order function-> yesto function jasma chhai yeta function return gara yeta argument bata function pass garxa (either return a function or pass a function through argument)

// let fn1 = (a)=>{
//     return function hello(){
//         console.log("i am from higher order function")
//     }
// }
// fn1()()


// closure
// // main function vitra child function ra tyo child function le main function ko kunai variable access garxa vane tyoho closure
// let fn2= ()=>{
//     let a = 10
//   return function child(){
//         console.log(a)
//     }
    
// }
// fn2()()

// hosting in function
first ()
function first(){
    console.log("function statement")
}

// second()
// let second =function(){
//     console.log("function expression")
    
// }
third()
let third = ()=>{
    console.log("arrow function")
}
