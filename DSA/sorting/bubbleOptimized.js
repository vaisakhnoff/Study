function bubble(arr){
  let n = arr.length



for(let i =0;i< n-1;i++){
      let swapped = false

      for(let j =0 ; j<n-i;j++){
        if(arr[j]>arr[j+1]){
            let temp =0;
            temp = arr[j+1];
            arr[j+1] = arr[j];
            arr[j] = temp
        }
      }
if(!swapped){
    break;
}
}
return arr

}

let arr = [4,6,2,34,7,9,4,2,57,99,8]

console.log(bubble(arr));