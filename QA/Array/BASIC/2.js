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

