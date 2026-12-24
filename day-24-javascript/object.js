// console.log("object in js")

// //key and value    ->key:value

// //jason
// // let obj = {
// //    "name":"kaushila",
// //     age:20,
// //     "address":"kathmandu"
// // }



// let obj = {
//     name:"kaushila",
//     age:20,
//     address:"kathmandu",
//     subject:"computer",
//     college:"xyz"
// };

// obj["name"]="kaushila"
// //forin loop
// for (const key in obj) {
//     const element = obj[key];
//     console.log(key,element)   
// }
// console.log(obj["name"], obj["age"])
// console.log(obj.name, obj.age)

// //convert into the array
// console.log(Object.entries(obj))
// obj.name="hello"
// console.log(obj)


// //destructuring in object
// let{name,address}=obj
// console.log(name,address)

// //nested object
// let obj2 = {
//     country:"nepal",
//     city:"kathmandu",
//     location:{
//         lat:20.3,
//         lon:33.3,
//         long:{
//             name:"hello"
//         }
//     },
//     temperature:18
// }
// console.log(obj2.location.lat)

// //access lat and lon through destructing the object
// let{lat, lon}=obj2.location
// console.log(lat, lon)

// //optional chaining?
// console.log(obj2.location?.lat)

//cloning any object
//spread operator
// let obj3={
// name:"kaushila",
//     age:20,
//     address:"kathmandu",
//     subject:"computer",
//     college:"xyz"
// };
// let obj4={...obj3,age3:11,subject:"Psycology",address:"gorkha",age:11}
// // // obj4.name="kausi"
// // console.log(obj4,obj3)
// console.log(obj4,)

// let obj5 = {
//     name:"kaushila",
//     science:10
// };
// let obj6={...obj5,science:20, english:5,nepali:8,math:9}
// console.log(obj6)
//inn this obj5 update the marks of the science and also add three new subject including the marks. and print the result


//deep clone
// object->String
//string->object

let obj1 = {
    name:"xyz",
    age:32,
    address:"kathmandu"
}
let string = JSON.stringify(obj1)//object lai string ma convert garna
let object = JSON.parse(string)//string lai feri object ma convert garna
let one = JSON.parse(JSON.stringify(obj1))
object.name="kaushila"
console.log(obj1,object)


