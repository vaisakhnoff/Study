//remove duplicates from arr

let arr=[1,2,3,3,4,5,6,5];

function remove(arr){
    for(let i =0 ;i< arr.length;i++){
        for(let j=i+1;j< arr.length;j++){
            if(arr[i]===arr[j]){
                arr.splice(j,1)
                j--
            }
        }
    }
    return arr
}
console.log(remove(arr))

//

let result = arr.filter
