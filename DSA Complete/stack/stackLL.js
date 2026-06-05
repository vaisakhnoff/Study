

class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}


class Stack{
    constructor(){
        this.head = null;
        this.size =0
    }

    isEmpty(){
        return this.size ===0
    };

    push(value){
        let node = new Node(value);
        
        node.next = this.head;
        this.head = node;
        this.size++
    };
    pop(){
        if(this.isEmpty()) console.log("stack is empty");

        
         else{
             let popped = this.head.value;
          this.head = this.head.next 
            this.size--
          return popped;
         
         }
        
    }

    print(){
        if(this.isEmpty()) console.log("Stack empty");
        
        else{
           let curr = this.head;

           let stackValues = []

           while(curr){
            stackValues.push(curr.value);
            curr = curr.next;
           }
           console.log(stackValues);
           
        }
    }

};

let stack = new Stack();

stack.push(2)
stack.push(3)
stack.push(4)
stack.push(5)
stack.push(6);

stack.print()

stack.pop()
stack.print()