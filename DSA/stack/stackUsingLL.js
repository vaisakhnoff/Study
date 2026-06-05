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
    }

    push(value){
        let node = new Node(value);

        if(this.isEmpty()){
            this.head = node
        }
        else{
            node.next = this.head;
            this.head = node;
        }
        this.size++
    }

    pop(){
        if(this.isEmpty()){
            console.log("Stack is empty");
            
        }
        else{
             let popped = this.head.value;
             this.head = this.head.next
             this.size--
             return popped
        }

    }

    peek(){
        if(this.isEmpty()){
            console.log("Stack is empty");
            
        }
        else{
           return this.head
        }
    }

    display(){
        if(this.isEmpty()){
            console.log("Stack is empty");
            
        }
        else{
            let curr = this.head;
            let values = '';

            while(curr){

                values+=`${curr.value} `;
                curr = curr.next
        }
        console.log(values);
        
    }
}
 }

 let stack = new Stack();

 stack.push(1);
 stack.push(2);
 stack.push(3);
 stack.push(4);
 stack.push(5);

console.log(stack.isEmpty());

 stack.pop();

 stack.display()