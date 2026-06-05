function reverse(str){
    const dqueue = [];
    for(let char of str){
        dqueue.push(char);
    }
    while(dqueue.length > 1){
       if(dqueue.shift() !== dqueue.pop()) return false;
    }
    return true
}

console.log(reverse("Hello"))
console.log(reverse("madam"))