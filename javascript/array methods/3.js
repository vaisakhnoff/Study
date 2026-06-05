//remove multiples of 3 from array

const arr = [1,2,3,4,5,5,6,78,9076,7]

const result = arr.filter((value)=> value%3!=0);
console.log(result);


for(let i=0;i<arr.length;i++){
    if(arr[i]%3==0){
        arr.splice(i,1)
    }
}
console.log(arr);
