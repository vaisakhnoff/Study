let arr = [1,2,3,4,5,6,7,8,9];

function linearSearch(arr,value){

    for(let i = 0 ;i< arr.length;i++){
            if(arr[i] == value){
                console.log(`Position of value : ${i}`);
                
            }
    }
};

linearSearch(arr,3);


// Complexity = o(n);

