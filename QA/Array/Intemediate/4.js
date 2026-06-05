//largest and smallest element

let arr = [1,2,3,4,5];

let largest= Math.max(...arr);
let smallest = Math.min(...arr);

console.log(`largest value : ${largest} and smallest value :${smallest}`);


   function find(arr){
    let largest = -Infinity;
     
    let smallest = Infinity;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
        if (arr[i] < smallest) {
            smallest = arr[i];
        }
    }

    return { largest, smallest };
   }

   console.log(find(arr));
   