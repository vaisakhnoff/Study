let arr =[1,3,4,5,6,7,8,9,90,0];



result = Math.max(...arr) 
console.log(result);



let largest = [0];

let second = [0];

for(let i=0;i<arr.length;i++){
    if(arr[i]>largest){
        second=largest
        largest=arr[i]

    }

    if(arr[i]>second && arr[i]!=largest){
        second=arr[i]
    }
    
    }


console.log(second);
