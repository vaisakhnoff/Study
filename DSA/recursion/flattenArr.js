//
function flattenArray(arr,index=0,result=[]){
  if(index==arr.length)return result;
  
   let item = arr[index];
   
   if(Array.isArray(item)){
         flattenArray(item,index,result)
      }
   else{
        result.push(item)
      }
   
   return flattenArray(arr,index+1,result)
}

console.log(flattenArray([1,23,[3,4,56],6,5]))


//////////