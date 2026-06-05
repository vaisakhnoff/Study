function reverse(str){

str = str.split('')

  let left = 0;
  let right = str.length-1;

  while(left <right){
  [str[right],str[left]] = [str[left],str[right]]
  left++;
  right--
}
return str.join('')
}

let str = "vaisakh";

console.log(reverse(str));
