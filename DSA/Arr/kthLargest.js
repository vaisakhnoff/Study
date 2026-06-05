
let arr = [1,2,3,4,5,6,7,4,3,6,9];


// class MinHeap {
//   constructor() {
//     this.heap = [];
//   }

//   push(val) {
//     this.heap.push(val);
//     this.heap.sort((a, b) => a - b); // Simplified heap for JS
//   }

//   pop() {
//     return this.heap.shift();
//   }

//   top() {
//     return this.heap[0];
//   }

//   size() {
//     return this.heap.length;
//   }
// }

// function findKthLargest(nums, k) {
//   const heap = new MinHeap();

//   for (let num of nums) {
//     heap.push(num);
//     if (heap.size() > k) heap.pop();
//   }

//   return heap.top();
// }

// console.log(findKthLargest(arr,2)
// );

// /////////////
 

function findKth(arr,k){

  for(let i =0 ;i< arr.length;i++){
    for(let j =i+1;j< arr.length;j++){
      if(arr[i] < arr[j]){
        let temp = 0;
        temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }

  return arr[k-1]
}

console.log(findKth(arr,2));
