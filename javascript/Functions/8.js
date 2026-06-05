 //call

 const person = {name : "vaisakh"}

 function greet(){
    console.log(`hi ${this.name}`);
    
 }

 greet.call(person)


 //apply

 function wish(good,bad){
    console.log(`hi ${this.name} ${good}  ${bad}`);
    
 }

 wish.apply(person,["dev","food"])


 //bind 

let fun =  greet.bind(person)

fun()