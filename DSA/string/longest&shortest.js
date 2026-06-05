let str = "Good Morning";


function  long(str){
  let ele = str.trim().split(' ');
  
      let  longest = ele[0];
      let shortest  =ele[0];
      
      for(let word of ele){
          if(word.length > longest.length){
              longest = word
          }
          if(word.length< shortest.length){
              shortest = word
          }
      }
      return [longest,shortest]
}

console.log(long(str))