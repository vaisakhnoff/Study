

function reverse(str){
    const queue = [];

    for(let value of str){
        queue.push(value);

    }
  let reversed = "";
    while(queue.length!==0){
          let popped = queue.pop();
        reversed +=popped;
    }

    return reversed
}

console.log(reverse("MES"));
