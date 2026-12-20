console.log("operators in js")

// 1.Arithmetic operators
// 2.camparison operators
// 3.Assignment operators
// 4.logical operators
// 5.unary operators



// 1.Arithmertic operators
//       +  Addition (5+2=7)
//       _ Suntraction(5-2=3)
//       * Multiplication(5*2=10)
//       /dividion(5/2=2.5)
//       //% modulo division(5%2=1)
//       //** exponential/power(5**2=25)


// 2.comparison operators
//       == comparison/double is equal to
//       ===strickly comparison/triple is equal to
//       != not equal to
//       !==strickly not equal to
//       >less than
//       <greater than
//       >=less than and is equal to
//       <=greater than is equal to

// a = 10
// b = 9

// // console.log(a==b)//a=10,b=10
// // console.log(a==b)//a=10,b=9
// // console.log(9%2==0)
// // console.log(9%3)
// console.log(5=='5')//only checks the value
// console.log(5==='5')//checks both value and types

// console.log(5!=='5')
// console.log(5>2)
// console.log(5<2)
// console.log(5<5)
// console.log(5<=5)



// 3.Assignment operators
//        = Assignment
//        +=Addition assignment
//         -=Sub assignment
//        /= dividion assignment
//           %= modulo assignment
//           *=multiplication assignment


//assignment means assigning any values to the variable
//or putting the right hand side value in the left hand side
//  let a = 10

// //  a = a+5
// //  a+=5
// a%=2
//  console.log(a)


// 4.logical operators
//     && logical AND(if both conditions are true then it returns true otherwise false)
//     || logical OR(if any of two conditions are true then it returns true otherwise false)
//     ! logical NOT(complement i.e true bacames false and vise-versa)

// let a = 10
// let b = 20
//  console.log(a==10 && b==20)//true
//   console.log(a==10 && b==2)//false
//   console.log(a==10 || b==20)
//   console.log(!true)
//   console.log(!!false)
//   console.log(!(a==10))


//   let isAdmin = false
//   let loggedIn = true

//   if(isAdmin && loggedIn){
//     console.log("Access granted")
//   }else{
//     console.log("Access Denied")
//   }

//    if(isAdmin || loggedIn){
//     console.log("Access granted")
//   }else{
//     console.log("Access Denied")
//   }


//   write a program to check whether the given number is divisible by 5 and 11 or not

// let num = 20

// console.log(num %5==0 && num %11==0 )


// 5.Unary operator
    // ++ increment
    // --decrement

    // a++ post increment
    // a-- post decrement
    // ++a pre increment
    // --a pre decrement
    // let a = 5
    // console.log(a)
    // console.log(++a)
    //++a->pre helps to increses the value by one before print.
    //a++ -> post increment print the first and then increses the value of a by 1
//        console.log(a++)//5
//        //a=5+1
//     console.log(a)

//     let b = 10
//     b++
//     console.log(b)

// let x = 5
// let y = x--
// console.log(x,y)