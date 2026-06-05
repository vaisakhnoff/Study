//Using binary search, return:

// If the input time exists in the array → return that exact time

// If it does not exist → return the nearest future flight time

// If there is no future flight, return "No flights available"


const flights = ["06:30", "09:00", "11:00", "12:30", "14:45", "17:00", "21:10"];



function search(arr,time){
    
    let left = 0;
    let right = arr.length-1;
    let ans = null;

    while(left<=right){
        let middle = Math.floor((left+right)/2);

        if(time == arr[middle]){
            return  arr[middle]
        }
        if(arr[middle] > time){
            ans = arr[middle]
            right = middle-1
           
        }else{
            left = middle+1
        }
    }
    return  ans ? ans : "No flights";
}

console.log(search(flights,"11:00"));
console.log(search(flights,"10:00"));
console.log(search(flights,"21:00"));
console.log(search(flights,"21:30"));





