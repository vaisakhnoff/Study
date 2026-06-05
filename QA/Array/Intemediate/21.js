//merge two sorted arrays (two-pointer)


let arr= [1,2,3,4,5,6,7];

let arr2 = [8,9,0,99];

function mergeSorted(arr,arr2){
    let i =0;
    let j=0;
  let result =[]
    while(i < arr.length && j < arr2.length){
        if(arr[i]<= arr2[j]){
            result.push(arr[i])
            i++
        }else{
            result.push(arr2[j]);
            j++
        }
    }

    while(i< arr.length ){
        result.push(arr[i]);
        i++
    }

    while(j < arr2.length){
        result.push(arr2[j]);
        j++
    };
    return result
};


console.log(mergeSorted(arr,arr2))