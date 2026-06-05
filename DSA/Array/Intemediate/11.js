//frequency of array

let arr = [1,2,3,2,5,5,5,7,7,7,7,8,2,0,9];



function occurence(arr){
    let temp ={};

    for(let value of arr){
        temp[value] = (temp[value] || 0) +1;
    };

    return temp
}

console.log(occurence(arr))