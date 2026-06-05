function reverse(str){
    const dqueue = [];
    for(let char of str){
        dqueue.push(char);
    }
    let reverse = "";
    while(dqueue.length !== 0){
 let popped = queue.pop();
        reverse +=popped;    }
    return  reverse
}

console.log(reverse("Hello"))
console.log(reverse("madam"))