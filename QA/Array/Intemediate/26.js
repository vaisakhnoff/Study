//find second smallest even number using reduce


let arr = [1,2,3,4,5];
   

function find(arr){
    let result =  arr.reduce((acc,curr)=>{
        let {smallest,second} = acc;

        if(acc < smallest){
            second = smallest;
            smallest = curr
        }
        if(curr < second && curr !=smallest){
            second = curr
        }
        return {smallest,second}
    },{smallest:Infinity,second:Infinity})

    return result[2]
}

console.log(find(arr))