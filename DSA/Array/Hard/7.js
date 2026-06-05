//Compute total marks for each student

//Find the highest-scoring student

//Return an array of students who have "cricket" in their activities

const students = [
  {
    name: "Akhil",
    scores: { math: 90, science: 85, english: 88 },
    activities: ["cricket", "music"]
  },
  {
    name: "Binu",
    scores: { math: 70, science: 75, english: 65 },
    activities: ["football", "drawing"]
  },
  {
    name: "Chandran",
    scores: { math: 95, science: 80, english: 92 },
    activities: ["cricket", "reading"]
  }
];

 //Compute total marks for each student

 let result2 ={};

 for(let s of students){
   let total =  Object.values(s.scores).reduce((acc,curr)=>acc+curr);
   result2[s.name] = total 
 }
console.log(result2);
 

//Find the highest-scoring student


let name = null;
let topscore = -Infinity;

  for(let s of students){{
    let total =  Object.values(s.scores).reduce((acc,curr)=>acc+curr);

    if(total > topscore){
      topscore = total;
      name = s.name;
    }
  }}
 ;

 console.log(`name : ${name} , score :${topscore}`)




//Return an array of students who have "cricket" in their activities
let result = [];

for(let value of students){

if(value.activities.includes("cricket")){
        result.push(value.name)
    }
}

console.log(result)


///

let result3 = students.filter((value)=> value.activities.includes("cricket")).map((value)=>value.name);

console.log(result3)