let arr = [1,23,5,6,7,8,5,3];


// to right 
function rotate(arr,k){
    k = k % arr.length ;



    for(let i=0 ; i<k ;i++){
        let element = arr.pop();
        

        arr.unshift(element);
    }
    return arr
}


console.log(rotate(arr,2));


//to left 

function rotateLeft(arr, k) {
    k = k % arr.length; // in case k > arr.length
    for (let i = 0; i < k; i++) {
        let firstElement = arr.shift();  // remove first element
        arr.push(firstElement);          // add it at the end
    }
    return arr;
}

