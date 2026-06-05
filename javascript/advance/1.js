//Implement a function takes any number of arguments, divides them into two halves,
//  and returns an array containing these two halves


function add(...numbers){
    const first = numbers.slice(0,numbers.length/2);
    const second = numbers.slice(numbers.length/2);
    let array = [first,second];
    return  array
}

console.log(add(1,2,3,4,5,6,7,7));
