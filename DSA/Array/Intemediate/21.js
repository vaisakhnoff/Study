// //merge two sorted arrays (two-pointer)


[2]

// function mergeSorted(arr,arr2){
//     let i =0;
//     let j=0;
//   let result =[]
//     while(i < arr.length && j < arr2.length){
//         if(arr[i]<= arr2[j]){
//             result.push(arr[i])
//             i++
//         }else{
//             result.push(arr2[j]);
//             j++
//         }
//     }

//     while(i< arr.length ){
//         result.push(arr[i]);
//         i++
//     }

//     while(j < arr2.length){
//         result.push(arr2[j]);
//         j++
//     };
//     return result
// };


// console.log(mergeSorted(arr,arr2))



function mergeSortede(arr,arr2){
    temp =[]
    for(let i=0 ;i< arr.length;i++){
        if(!temp.includes(arr[i])){
            temp.push(arr[i])
        }
    }

for(let j=0 ;j< arr2.length;j++){
        if(!temp.includes(arr2[j])){
            temp.push(arr2[j])
        }
    };

    return temp
}

console.log(mergeSortede(arr,arr2));
