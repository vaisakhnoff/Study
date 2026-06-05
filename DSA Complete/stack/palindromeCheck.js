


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

    for(let value of str){
        stack.push(value);
       
    }
    let reversed ="";
    while(!stack.isEmpty()){
       let popped= stack.pop();
       reversed+=popped;
    }
   if(str === reversed) return true;
   else  return false;
}

console.log(check("malayalam"));
