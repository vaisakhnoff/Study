   let i =10;
const interval = setInterval(() => {

        console.log(i);

    i--

      if(i<0){
      clearInterval(interval)
    }
  
}, 1000);

 