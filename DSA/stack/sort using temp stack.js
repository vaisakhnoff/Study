 class Stack{
    constructor(){
        this.stack = [];
    }

    isEmpty(){
         return this.stack.length===0;
    }

    push(element){
        this.stack.push(element);
    }

    pop(){
        if(this.isEmpty()){
            console.log("Stack is empty");
            
        }else{
            let popped = this.stack.pop();
            return popped;
        }
    }

    peek(){
        if(this.isEmpty()){
            console.log("Stack is empty");
    }
    else{
      return this.stack[this.stack.length-1]
    }
}


}


function sortStack(stack){

    let tempstack = [];


    while(stack.length > 0){
        let temp = stack.pop();

        while(tempstack.length > 0 && tempstack[tempstack.length-1] >  temp){
              stack.push(tempstack.pop())
        }
    }

  
}