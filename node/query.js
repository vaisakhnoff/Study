//program to save the current date time into a file using fs

const path = require('path');

const fs = require('fs');


const filePath = path.join(__dirname,"today.txt")


   const date = Date.now().toString()

   fs.writeFile(filePath,date,(err)=>{
    if(err){
        console.log(err);
        
    }
   })


 
// let arr = [1,2,3,4,5,6,7,8];

// write a query to find employees who don't belong to the departments listed as "HR" or "Finance"

// db.employees.find({department:{$ne:["HR","Finance"]}})


//Write a recursive function to find the sum of digits of a positive integer n
// Eg: 53124
// sum = 15

// let value = 53124;
 

// function add(value,index=0){
    
    
//      let str = value.toString()
//     let arr = str.split('')

// if(arr.length==index) return 0;

// return Number(arr[index])+add(value,index+1)
    
// }

// console.log(add(value))