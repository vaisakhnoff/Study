//Reverse array inplace.

let arr = ["vaisakh","Vivek","Pranav"];



function reverse(arr){
    for(let i =0 ;i< arr.length;i++){
         let char = arr[i].split('');
             
         let left = 0;
         let right = char.length-1

         while(left < right){
            [char[left],char[right]] = [char[right],char[left]];
            left++;
            right--
         };
         arr[i]= char.join('')
        };
        return arr;
}

console.log(reverse(arr));
