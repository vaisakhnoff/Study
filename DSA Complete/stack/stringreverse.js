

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

function reverse(char){
    let stack = new Stack();
    for(let chars of char){
       stack.push(chars)
    }

    let reversed ="";
    
    while(!stack.isEmpty()){
        reversed+=stack.pop();

    }
    return reversed;

}

console.log(reverse("vaisakh"));


