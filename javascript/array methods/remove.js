
let arr = [1,2,3,4,5,6,7,8,9,4,2,1];

let temp = [];

for(let i  =0 ; i< arr.length; i++){
    if(temp.includes(arr[i])){
        arr.splice(i,1);
        i--
    }else{
        temp.push(arr[i])
    }
}
console.log(arr)