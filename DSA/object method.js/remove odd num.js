 const obj = {
    a:1,
    b:2,
    c:4,
    d:5,
    e:8,

 }

 const keys = Object.keys(obj);

 for(let i=0;i<keys.length;i++){
    if(obj[keys[i]]%2==0){
        delete obj[keys[i]]
    }
 }
 console.log(obj);
 