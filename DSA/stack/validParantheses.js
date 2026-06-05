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


function validParantheses(str){

    let stack = new Stack();

    for(let value of str){
        if(value === "(" || value ==="[" || value === "{"){
            stack.push(value)
        }
        else if(value === ")" || value ==="]" || value === "}"){
           if(stack.isEmpty()) return false
            
           let top = stack.pop();

           if((value==")" && top!=="(") ||
              (value == "]" && top!=="[") ||
              (value == "}" && top!== "{" )){
return false
              }
            }

    }
    return stack.isEmpty()
}

console.log(validParantheses("([{}])"));
console.log(validParantheses("[]"))
console.log(validParantheses("({{[[[]]]}})"))
console.log(validParantheses("[{(}]"))
console.log(validParantheses("{([{(}]"))