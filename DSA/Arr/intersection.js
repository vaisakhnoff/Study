let arr1 = [2,4,4,3,7,8,3,2,6];

let arr2 = [2,4,5,6,0,9,88,77,6,55];

function intersection (arr1,arr2){
    let result = []
    for(let i=0 ; i<arr1.length;i++){
        for(let j=0; j< arr2.length;j++){
            if(arr1[i]==arr2[j]){
              result.push(arr1[i])
        }
    }
}
return [...new Set(result)]
}

console.log(intersection(arr1,arr2));
