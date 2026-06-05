

class Stack{
    constructor(){
        this.item = [];
    };

    isEmpty(){
        return this.item.length===0;
    }

    push(value){
        this.item.push(value);
    };

    pop(value){
        if(this.isEmpty()) console.log("Stack empty");
        
       else return this.item.pop()
    } 

    print(){

        if(this.isEmpty()) console.log("Stack empty");

        else console.log(this.item.slice());
        

    }
}

function check(str){
    let stack = new Stack();

      for(let char of str){
        if( char ==="(" || char === "{" || char === "[" ){
            stack.push(char);
        }
        else if( char === "]" || char === "}" || char === ")"){
            if(stack.isEmpty())  return false

               const top  = stack.pop();

      if((char ===")" && top != "(" )||  
        (char ==="]" && top !="[" )  ||
        (char ==="}" && top != "{")) {
             return false
      }
        }

   
      };

        return stack.isEmpty();
}


console.log(check("{}"));
