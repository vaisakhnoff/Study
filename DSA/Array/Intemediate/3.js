//nth largest element




let arr = [1,2,3,4,5,6,7];

function kth(arr,k){
    const pos = arr.length-k;

  function Quick(l,r){
    let pivot = arr[r];
    let p = l;

    for(let i =l; i<r;i++){
        if(arr[i]<pivot){
        [arr[i],arr[p]] = [arr[p],arr[i]];
        p++
        }
       
    }
     [arr[p],arr[r]] = [arr[r],arr[p]];
        if(p=pos) return arr[p];
        if(p<pos) return Quick(p+1,r);
          return Quick(l, p - 1);
  }

  return Quick(0, arr.length - 1);
}

console.log(kth(arr,2));
