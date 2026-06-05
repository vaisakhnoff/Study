//push all zeros to the beginning.

let arr= [0,2,30,4,0,50,6,0,5];

function back(arr){
    
    for(let i=0;i< arr.length;i++){
        if(arr[i]==0){
            arr.splice(i,1);
            arr.push(0)
        }
    };
    return arr
};

console.log(back(arr));




let insertPos = arr.length - 1;

// Move non-zero elements to the end
for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] !== 0) {
        arr[insertPos] = arr[i];
        insertPos--;
    }
}

// Fill remaining positions with 0
for (let i = insertPos; i >= 0; i--) {
    arr[i] = 0;
}

console.log(arr);