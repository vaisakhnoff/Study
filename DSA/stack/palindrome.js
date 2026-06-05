 class Stack{
    constructor(){
        this.stack = []
    }

    isEmpty(){
        return this.stack.length ===0
    }

    push(value){
        this.stack.push(value);
    }

    pop(){

        if(this.isEmpty()){
            console.log("stack empty");
            
        }
        else{
            let popped = this.stack.pop();

            return popped
        }
        
    }

    peek(){
      if(this.isEmpty()){
        console.log("stack is empty ");
        
      }

      else{
        return this.stack[this.stack.length-1];


      }
    }

    length(){
      return this.stack.length
    }
 }

 function palindrome(str){

    let stack = new Stack();

    let reversed = "";
  for( let value of str){
    stack.push(value)
  }
    while(!stack.isEmpty()){
        reversed+= stack.pop()
    }
    return str === reversed 
  
 }

 console.log(palindrome("maam"));
 