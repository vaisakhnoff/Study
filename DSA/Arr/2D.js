// create array

let row = 3;
let columns = 4;
let arr = []
let num =0 ;


for(let i = 0;i<row;i++){
     arr[i] = [];
for(let j = 0 ;j<columns;j++){
    arr[i][j]=num
    num++
}
}

console.log(arr);


//n × n array, 

function create2DArray(n) {
    let arr = [];
    let num = 1;
    for (let i = 0; i < n; i++) {
      arr[i] = [];
      for (let j = 0; j < n; j++) {
        arr[i][j] = num++;
      }
    }
    return arr;
  }
  
  console.log(create2DArray(3)); 
  