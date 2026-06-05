//# **6. Merge overlapping intervals, return total covered minutes

let arr = [{start: 10, end: 20}, {start: 15, end: 30}]


function overlap(arr){
    
if(arr.length===0) return { merged: [], total: 0 };

arr.sort((a,b)=>a.time - b.time)

let merged =[];

let current = arr[0];

for(let i =1;i<arr.length;i++){
    const next = arr[i];

    if(next.start <= current.end){
       current.end = Math.max(current.end,next.end)
    }else{
        merged.push(current);
        current = next
    }
}

  merged.push(current); 


  let total =0;

  for(let m of merged){
    total+=m.end-m.start
  }
  return {merged,total}
}

console.log(overlap(arr))