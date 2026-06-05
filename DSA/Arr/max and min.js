let arr = [1,2,3,4,5,6,7,8,78,7  ];

function maxmin(arr){
    let max = arr[0];
    let min = arr[0];

    for(let i=0;i<arr.length;i++){
        if(arr[i]<min){
            min = arr[i]
        }
        if(arr[i]>max){
            max = arr[i]
        }
    }
    return [min,max]
}
 
console.log(maxmin(arr));

// /---------------------------


let arr = [1,2,3,4,5,6,7,8];

function minMax(arr){
    let min = Infinity
    let max = -Infinity;

    for(let value of arr){
        if(value < min){
            min = value;
        };
        if( value > max){
            max = value;
        }
    }

  return {min : min , max : max}
};

console.log(minMax(arr))