function remove(arr,index=0,result=[],seen = new Set()){
    if(index==arr.length) return result;

    if(!seen.has(arr[index])){
         seen.add(arr[index]);
         result.push(arr[index]);
    }

    return remove(arr,index+1,result,seen)
}

console.log(remove([1,2,3,4,5,6,3,25,5,9]));


