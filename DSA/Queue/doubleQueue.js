class Queue{
    constructor() {
        this.items = [];
    }

    addFront(value){
        this.items.unshift(value);
    }

    addRear(value){
        this.items.push(value);
    }

    removeFront(){
        if(this.isEmpty()){
            console.log("Queue is empty");
            
        }else{
            let removed = this.items.shift();
            return removed
        }

    }

    removerear(){
        let removed  = this.items.pop();
        return removed
    }

    isEmpty(){
        return this.items.length ===0
    }

    peek(){
        return this.items[0];
    }
    
    display(){

        if(this.isEmpty()){
            console.log("Queue is empty");
            
        }else{
            console.log(this.items.join("<-"));

        }
        
    }
}

let queue = new Queue();

queue.display()
queue.addFront(10);

queue.addRear(100);

queue.display()
console.log(queue.removerear());


queue.display()
