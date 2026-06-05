let arr =  [1,3,4,5,7,8,5,3,2,90,66];


function remove(arr){



    for(let i=0;i<arr.length;i++){
        for(let j=i+1; j < arr.length;j++){
            if(arr[i]==arr[j]){
                arr.splice(j,1)
           j--
            }
           
        }
    }
    return arr
}


console.log(arr);



