//third largest 


let arr = [1,2,3,4,5,6];


function find(arr){
    let largest =-Infinity;
    let second = -Infinity;
    let third = -Infinity;


    for(let value of arr){
        if(value > largest){
            third = second;
            second = largest;
            largest = value;
        }
        if(value > second && value !=largest){
            third =second
            second = value;
        }
        if(value > third && value !=largest && value != second){
            third = value;
        }
    };
    return third;
};

console.log(find(arr));
