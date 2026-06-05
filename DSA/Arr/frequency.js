let arr = [1,2,3,4,3,1,1,1,8,9,0];

function frequency(arr){
    let element = {};

  for(let value of arr){
    element[value] = (element[value] || 0)+1;

  }
  return element
}

console.log(frequency(arr));
