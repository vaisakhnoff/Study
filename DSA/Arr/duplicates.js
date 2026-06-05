


//find duplicates 


let arr = [1,2,3,4,5,2,3,2];

    function duplicate(arr){
        let result = []
        for(let i=0 ; i< arr.length ; i++){
            for(let j =i+1 ; j< arr.length; j++){
                if(arr[i]==arr[j]){
               result.push(arr[i]);
                }
            }
        }
        return  [... new Set(result)]


    }

    console.log(duplicate(arr));
    


    //remove duplicates 


     let res = arr.filter((value,index)=>arr.indexOf(value)==index);

     console.log(res);


     // another way 

function sorted(arr){

    let sort = arr.sort((a,b)=>a-b);



    let index = 1;

    for(let i=1 ; i< arr.length ; i++){
     if(arr[i]!==arr[i-1]){
        arr[index]=arr[i]
        index++
     }
    }
arr.length = index;

return arr
}
   
console.log(sorted(arr));

      

