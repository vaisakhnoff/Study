const arr = [2,2,4,5,6];


for(let i=0;i<arr.length;i++){
    if(arr[i]%2===0 ){
        
        arr.splice(i,1)
        i--

    }
}
console.log(arr);

