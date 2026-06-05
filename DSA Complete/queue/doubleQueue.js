class dQueue{
    constructor(){
        this.queue = [];
    }
    isEmpty(){
        return this.queue.length === 0
    }
    addFront(item){
        this.queue.unshift(item);
    }
    addRear(item){
        this.queue.push(item);
    }
    removeFront(){
        if(this.isEmpty()){
            console.log("Queue is empty");
            return
        }
        return this.queue.shift()
    }
    removeRear(){
        if(this.isEmpty()){
            console.log("Queue is empty")
            return
        }
        return this.queue.pop()
    }
    peek(){
        if(this.isEmpty()){
            console.log("Queue is empty")
            return
        }
        return this.queue[0];
    }
    size(){
        return this.queue.length
    }
    display(){
        console.log(this.queue.join("<-"))
    }
}

const dq = new dQueue();
dq.addRear(10);
dq.display(); 
dq.addFront(20)
dq.display()
dq.addRear(30);
dq.addRear(40);
dq.display();
dq.removeRear();
dq.display();
dq.removeFront()
dq.display()