function duplicates(arr,index=0,result = [], seen = new Set()){

    if(index==arr.length) return result ;

    let item = arr[index];

    if(!seen.has(item)){
        seen.add(item);
        result.push(item);
    }

    return duplicates(arr,index+1,result,seen);


}

console.log(duplicates([1,2,3,4,5,6,4,3,2]));
