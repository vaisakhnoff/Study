//Multiples of 3 using generator function down 100

function* generator(){
    for(let i =100;i>0;i--){
        if(i%3==0){
            yield i;
            
        }
    }
}

const gen = generator();

for(value of gen){
    console.log(value);
    
}