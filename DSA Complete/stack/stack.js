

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

let stack = new Stack();

stack.push(5)
stack.push(6)
stack.push(7)
stack.push(8)
stack.push(9);
stack.print();
stack.pop()
stack.print();