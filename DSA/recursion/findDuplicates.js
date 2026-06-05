function findDuplicates(arr,index=0,result =[],seen = new Set()) {
       if(arr.length == index) return result;
       
       let value = arr[index];
       
       if(seen.has(value)){
         result.push(value)
       }else{
         seen.add(value)
       }
             return findDuplicates(arr,index+1,result,seen);

}