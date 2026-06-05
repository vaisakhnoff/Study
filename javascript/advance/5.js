


function getdata(a,b){
    return new Promise((resolve,reject)=>{
        
        if(typeof(a)=='number' && typeof(b)=='number'){
            resolve(a+b)
        }
        else{
            reject("failed")
        }
    })
}

async function handle() {
    try{
        const result = await getdata(2,3);
        console.log(result);
        
    }
    catch(Error){
console.log(Error);

    }
}
handle();