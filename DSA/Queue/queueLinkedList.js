class Node{
constructor(value){
    this.value = value;
    this.next =null
}
}

class Queue{
    constructor(){
        this.head = null;
        this.tail = null;
        this.size =0
        
    }



    enqueue(value){
        let node = new Node(value)

       if(!this.head){
        this.head =  node;
        this.tail = node;

       }else{
        this.tail.next = node;
        this.tail = node
       }
       this.size++
    }

    dequeue(){
        if(!this.head){
            console.log("Queue is empty");
            
        }
        else{
            let removed = this.head.value;

            this.head = this.head.next;

            if(!this.head) this.tail = null;
 this.size--
            return removed

        }
    }

    isEmpty(){
       return this.size ===0
    }

       print(){
        if(this.isEmpty()){
        console.log("Queue is empty");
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

let queue = new Queue();


queue.enqueue(11);

queue.enqueue(12);

queue.enqueue(13);

queue.enqueue(14);

queue.print()

queue.dequeue(); 


queue.print()