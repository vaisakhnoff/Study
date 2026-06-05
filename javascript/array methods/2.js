// push all zero to the begining


const arr = [1,2,0,4,5,0,5,0,7,0];

for(let i=0;i<arr.length;i++){
    if(arr[i]==0){
        arr.splice(i,1)
        arr.unshift(0)
    }
}
console.log(arr);
