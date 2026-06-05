function bubbleSort(arr){
    let swapped = false;

  do {
    swapped = false;

    for(let i =0;i<arr.length;i++){
        if(arr[i+1]<arr[i]){
            let temp =0;
            temp = arr[i+1];
            arr[i+1] = arr[i];
            arr[i] = temp 
          swapped = true

        }
    }
  } 
  while (swapped);

  return arr
}
let arr = [4,6,2,34,7,9,4,2,57,99,8]

console.log(bubbleSort(arr));

//big o = o(n^2)  two loops 



