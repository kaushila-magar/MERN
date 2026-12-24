console.log("array in js")

// collection of similar data types
//references data type

// let a = [1,2,3,4,5,6,7]
// console.log(a)

// //indexing
// console.log(a[2])
// console.log(a[3])

// //methods
// a.pop()//remove item from last of the array
// a.push()//add any value at the last of the array

// a.unshift(400)//add the value at the start of the array
// a.shift()//remove item from start
// a.splice(2,1)

// console.log(a.splice(2,1))

//make an array of the fruits items:
    //performs these operations
    //remove the banana from array
    //replace the kiwi with orange and watermelon
    //make a whole another copy of this array
    // let fruit = ["apple","kiwi","banana","mango","grapes"]
    //     fruit.splice(2,1)
    //     console.log(fruit)
        
    //     fruit.splice(1,1,"watermelon","orange")
    //          console.log(fruit)

    //          fruit.reverse()
    //          console.log(fruit)


            //  b [2,44,6,7,88]
            //  b.sort(
            //     (a,b)=>{
            //         return a-b

            //     }
            //  )
            //  console.log(b)


             //loops
             //1.forEach
             //2.for of

             //forEach
            //  let arr = [23,4,5,6,,7,8,90]
            //  arr.forEach((e)=>{
            //    console.log(e)
            //  })

            //  //for of
            //  for (const element of arr){
            //     console.log(element)
            //  }


             //map,filter,reduce
             //map->  
            //  let arr2 = [1,2,3,4,5]
            //  let double = arr2.map((e)=>{
            //     return e*2
            //  })
            //  console.log(double)

  //            let arr2 = [1,2,3,4,5]
  //            let double = arr2.map((e)=>{
  // //               return e**e
  //            })
  //            console.log(double)

  //           let filteredlist = arr2.filter((e)=>{
  //               return e>3
  //               console.log(filteredlist)
  //           })





  //           const foodItems = [
  // {
  //   category: "Pizza",
  //   name: "Margherita Pizza"
  // },
  // {
  //   category: "Pizza",
  //   name: "Pepperoni Pizza"
  // },
  // {
  //   category: "Burger",
  //   name: "Cheese Burger"
  // },
  // {
  //   category: "Burger",
  //   name: "Chicken Burger"
  // },
  // {
  //   category: "Pasta",
  //   name: "White Sauce Pasta"
  // },
  // {
  //   category: "Pasta",
  //   name: "Red Sauce Pasta"
  // },
  // {
  //   category: "Dessert",
  //   name: "Chocolate Cake"
  // },
  // {
  //   category: "Dessert",
  //   name: "Ice Cream"
  // },
  // {
  //   category: "Drinks",
  //   name: "Cold Coffee"
  // },
  // {
  //   category: "Drinks",
  //   name: "Lemonade"
  // },
  // {
  //   category: "Nepali Food",
  //   name: "Momo"
  // },
//   {
//     category: "Nepali Food",
//     name: "Dal Bhat"
//   }
// ];

// let food = foodItems.filter((e)=>{
//     // console.log(e.category)
//     return e.category==="Pasta"
// })

// console.log(food)

// //reduce-> single value dinxa
// let arr3 = [1,2,3,4,5,6,7,8,9]
// let sum = arr3.reduce((acc,e)=>{
// return acc*e
// },acc=1)
// console.log(sum)


//find
// let arr4 = [
//     {id:1, value:"hello"},
    
//     {id:2, value:"hi"},
//     {id:3, value:"good"},
    
//     {id:1, value:"nice"},
// ]
// let findOne = arr4.find((e)=>{
//     return e.id==1
// })
// console.log(findOne)


// //some
// //if any array elements satisfy the condition then the some returns the true otherwise false
// let arr5 = [1,2,45,666,7]
// let item = arr5.some((e)=>{
//     return e>600
    
// })
// console.log(item)


// //every

// //array->[]
// //string->{}
// //destructuring in array
// let arr6 = [1,2,45,666,7]
// let [a1,b1,c]=arr6
// console.log(a1,b1,c)


//spread operator...
// let a2 = 20
// let b2 = a2
// b2++
// console.log(a2,b2)
            
// let arr7 = [1,2,3,4,5,]
// let arr8 = arr7
// let arr8 = [...arr7]
// arr8.pop()
// console.log(arr7,arr8)

// let a3=[1,2,3]
// let b3=[4,5,6]

// let c3= console.log(...a3, ...b3)


//1. Create an array with three fruits and print the second fruit.
let fruits1 = ["Mango", "Apple", "Banana"];
console.log(fruits1[1]);

//2. Add "Apple" at the end and "Orange" at the beginning.
let fruits2 = ["Mango", "Banana"];
fruits.push("Apple");
fruits.unshift("Orange");
console.log(fruits2);

//3. Replace "Banana" with "Orange".
let fruits = ["Banana", "Mango"];
fruits[0] = "Orange";
console.log(fruits);

//4. Remove the last item using a method.
let arr1 = [1, 2, 3, 4, 5];
arr.pop();
console.log(arr1);

//5. Insert "Yellow" and "Blue" at index 1.
let colors = ["Green", "red"];
colors.splice(1, 0, "Yellow", "Blue");
console.log(colors);

//6. Extract only the middle 3 elements.
let items = [1, 2, 3, 4, 5, 6, 7];
let result1 = items.slice(2, 5);
console.log(result1);

//7. Sort this array alphabetically and then reverse it.
let items2 = [1, 23, 4, 55, 7, 8];
items2.sort((a, b) => a - b);
items2.reverse();
console.log(items2);

//8. Use map() to cube each number.
let arr9 = [1, 2, 3, 4, 5];
let result3 = arr.map(num => num ** 3);
console.log(result3);

//9. Use filter() to keep only numbers divisible by 5.
let arr2 = [5, 2, 6, 55, 60, 7];
let result8 = arr2.filter(num => num % 5 === 0);
console.log(result8);

//10. Use reduce() to find the total multiplication.
let arr = [10, 2, 4, 5];
let result6 = arr.reduce((total, num) => total * num, 1);
console.log(result6);

//11. Use find() to get the first number less than 10.
let num = [12, 34, 56, 7, 88, 9];
let result7 = num.find(n => n < 10);
console.log(result7);

//12. Use some() to check if any student scored below 40.
let marks = [45, 67, 89, 30];
let result4 = marks.some(mark => mark < 40);
console.log(result4);

//13. Use every() to check if all numbers are even.
let numbers = [2, 4, 6, 8, 12];
let result5 = numbers.every(num => num % 2 === 0);
console.log(result5);

//14. Destructure this array to get firstName and lastName.
let name = ["Kaushila", "Thapa", "Magar"];
let [x,y,z] = name;
console.log(firstName);
console.log(lastName);

//15. Merge two arrays using spread operator.
let a = [1, 2, 4];
let b = [3, 5, 6];
let result0 = [...a, ...b];
console.log(result);

//16. Add "Football" to the start using spread operator.
let sports = ["cricket", "basketball"];
let result = ["Football", ...sports];
console.log(result);

//17. Clone this array, not by reference.
let arr3 = [1, 2, 3];
let app = [...arr3];
console.log(app);

