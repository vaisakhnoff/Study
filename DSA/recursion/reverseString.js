

let str = 'vaisakh';

function reverse(str){
    if(str.length<=1){
        return str
    }
    return reverse(str.slice(1))+str[0]
}

console.log(reverse(str));


//////

function  reversestr(str,first=0,last=str.length-1) {
     if (typeof str === "string") {
    str = str.split("");
  }
  
  if(first>=last) return str.join('');
      
              [str[first],str[last]] = [str[last],str[first]];
              
        return reversestr(str,first+1,last-1)
}

console.log(reversestr("vais"))