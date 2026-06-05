class Stack{
    constructor(){
        this.stack = []
    }

    isEmpty(){
        return this.stack.length ===0
    }

    push(element){
        this.stack.push(element)
        this.stack.sort((a,b)=>b-a)
    }

    pop(){
        if(this.isEmpty()){
            console.log("Stack empty");
            
        }else{
            let popped = this.stack.pop();
            return popped
        }
    }

    peek(){
        return this.stack[this.stack.length-1];
    }

    
}

function reverse(str){
    let rev = '';
let stack = new Stack()
    for(let value of str){
        stack.push(value)
    }

    while(!stack.isEmpty()){
        let popped = stack.pop();

        rev+=popped
    }

    return rev
}
console.log(reverse("vaisakh"));
