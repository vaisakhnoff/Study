// let count = 0;
// const interval = setInterval(()=>{
//     console.log("hi all"+ count++);
//     if(count==5){
//         clearInterval(interval);
//     }
// },1000)



let flag = 1 ;


let inter = setInterval(()=>{
    console.log(flag);;

    flag++
    
if(flag==4){
    clearInterval(inter)
}

},flag*1500)