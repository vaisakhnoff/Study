
//using array

class Queue {
    constructor(){
        this.items = [];

    }

    enqueue(element){
        this.items.push(element)
    }


    dequeue(){
     return this.items.shift()
    }

    isEmpty(){
        return this.items.length==0
    }

    peek(){
        if(!this.isEmpty()){
            return this.items[0]
        }
    }

    size(){
        return this.items.length
    }

    print(){
        console.log(this.items.join('<-'));
        
    }


}

const queue = new Queue();

console.log(queue.isEmpty());

queue.enqueue(10)
queue.enqueue(40)
queue.enqueue(80)
queue.enqueue(50)

console.log(queue.size());
queue.print();

queue.peek()
queue.dequeue()
queue.print();


//both enqueue and dequeue big o = o(1)  