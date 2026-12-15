// console.log("this is the first day of javascript")
// console.log("1+1")
// console.log(1+1)
// // comment
// alert("this is a alert message")

// datatypes in javascript
// number,string,boolean.object,null,undefined

// console.log(123)
// console.log(123)//number
// console.log(typeof(123))//kun type of hernulai

// console.log("this is string")//string
// console.log(typeof( "this is string"))

// console.log(true)//boolean
// console.log(typeof(true))
// console.log(false)//boolean

// console.log({
//     "name":"Kaushila",
//     "age":20,
// })
// console.log(typeof({
//     "name":"Kaushila",
//     "age":20,
// }))//object

// repl
// r-read
// e-evaluate
// p-print
// l-loop

// variable
// it is like a container that holds the value or data in it.
// variable is the chunks ofthe memory location that stores the data or valae
// let a="hello this is the first js day"
// let b=10
// console.log(b)
// console.log(b)

// console.log(a)

// rules for naming variable names:
// 1.variable name should not start with any number
// eg:1hello,3b

// 2.variable name should not contain any special charater
// @,#,$,% etc

//3. variable name can start with alphabet or underscore.
// eg:hello,_hi,_box

// 4.white spaces are not valid while declaring variable
// eg:first name, last name

// (let,var,const)=variable banauna help garne eg:let a = "hello".

//declaration and initialization
// let,var,const differences
// var a =8
// let b=20
// const c=30//const doesnot allow to change data

// a=20//value update
// b=30//value update
// c=40 const value update garnu mildaina, 
// let and  var ma matra value update garna milxa

// console.log("var-> :",a)
// // console.log("var-> :"+a)=+diyovani chai space dinna
// console.log("let-> :",b)
// console.log("const->:",c)

// var a=200//re-declare is allowed in var
// let b=//re-declare isnot allowed in let
// console.log(a)


// declaration and initialization
// let hello //declaration
// hello=10//initialization-kunai value add garovani

//functional and block scope

//var-function scope
//let,const-block scope{}
// let num=200
// {
//     let num=100
//     console.log(num)
// }
// console.log(num)

function sum(){
    {

    var sum1=10
    console.log("inside block:",sum1)
}
console.log("outside block:",sum1)

}
sum()
console.log("outside function:",sum1)


//hoisting
console.log(good)
var good = 300//declaration

console.log(good1)
let good1=500

// var,let,const difference

//var-1.re-declare is allowed in var
// 2.functiuonal scope
//3.hoisted

// let 1.re-declare is not allowed
//2.block scope
//3.not hoisted


// const-1.it doesnot allow hto change data or value
//2.block scope
//3.not hoisted





