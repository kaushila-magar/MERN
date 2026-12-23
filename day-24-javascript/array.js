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

             let arr2 = [1,2,3,4,5]
             let double = arr2.map((e)=>{
                return e**e
             })
             console.log(double)

            let filteredlist = arr2.filter((e)=>{
                return e>3
                console.log(filteredlist)
            })





            const foodItems = [
  {
    category: "Pizza",
    name: "Margherita Pizza"
  },
  {
    category: "Pizza",
    name: "Pepperoni Pizza"
  },
  {
    category: "Burger",
    name: "Cheese Burger"
  },
  {
    category: "Burger",
    name: "Chicken Burger"
  },
  {
    category: "Pasta",
    name: "White Sauce Pasta"
  },
  {
    category: "Pasta",
    name: "Red Sauce Pasta"
  },
  {
    category: "Dessert",
    name: "Chocolate Cake"
  },
  {
    category: "Dessert",
    name: "Ice Cream"
  },
  {
    category: "Drinks",
    name: "Cold Coffee"
  },
  {
    category: "Drinks",
    name: "Lemonade"
  },
  {
    category: "Nepali Food",
    name: "Momo"
  },
  {
    category: "Nepali Food",
    name: "Dal Bhat"
  }
];

let food = foodItems.filter((e)=>{
    // console.log(e.category)
    return e.category==="Pasta"
})

console.log(food)

//reduce-> single value dinxa
let arr3 = [1,2,3,4,5,6,7,8,9]
let sum = arr3.reduce((acc,e)=>{
return acc*e
},acc=1)
console.log(sum)


//find
let arr4 = [
    {id:1, value:"hello"},
    
    {id:2, value:"hi"},
    {id:3, value:"good"},
    
    {id:1, value:"nice"},
]
let findOne = arr4.find((e)=>{
    return e.id==1
})
console.log(findOne)


//some
//if any array elements satisfy the condition then the some returns the true otherwise false
let arr5 = [1,2,45,666,7]
let item = arr5.some((e)=>{
    return e>600
    
})
console.log(item)


//every
//destructing in array
//spread operator
            

