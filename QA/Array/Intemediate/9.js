//find duplicates values

let arr = [1,2,3,4,5,3,2,6];

function find(arr){
    let temp =[];
    seen =[]
    for(let i =0;i< arr.length-1;i++){
        for(let j=i+1 ;j < arr.length;j++){
            if(arr[i]==arr[j]  && !seen.includes(arr) ){
                temp.push(arr[j])
            }
        }
    }
     return temp;
    };
 
   console.log(find(arr));


     //--------------

   function find2(arr){
        let seen =[];
        let duplicates = [];

        for(let value of arr){
            if(seen.includes(value)){
                duplicates.push(value)
            }else{
                seen.push(value)
            }
        };
        return duplicates
   }
    console.log(find2(arr));
    
//------------------

function find3(arr){
    let temp = {};
    let result =[];
    for(let value of arr){
        temp[value] =(temp[value] || 0) +1
    };

    for(let key in temp){

        if(temp[key]>1){
            result.push(Number(key))
        }
    };
    return result
}

console.log(find3(arr));

//----------------


let result = arr.filter((value,index)=>{
   return  arr.indexOf(value) != index
})

console.log(result)