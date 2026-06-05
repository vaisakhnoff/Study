//search element linear ;

let arr = [8,6,54,0,8,23,55,1];



function linearSearch(arr,value){

    for(let i =0;i< arr.length;i++){
        if(arr[i] == value){
            return i+1
        }
    }
};
console.log(linearSearch(arr,23))