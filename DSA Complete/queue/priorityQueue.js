class Queue{
    constructor(){
        this.queue = []
    };



    isempty(){
        return this.queue.length===0
    }
    enqueue(value,priority){

        const pqueue = {value,priority};
          let added = false;
        for(let i =0 ;i<this.queue.length ;i++){
            if(pqueue.priority < this.queue[i].priority){
                this.queue.splice(i,0,pqueue)
                added = true;
                break;

            }
        }

        if(!added){
            this.queue.push(pqueue);
        }
    };


    dequeue(){
        if(this.isempty()){
            console.log("que is empty");
            
        }else{
            this.queue.shift();
        }
    }

    print(){
        for(let items of this.queue){
            console.log(`${items.value} (priority:${items.priority})`)
        }
    }
}

let queue= new Queue();

queue.enqueue(1,1)
queue.enqueue(6,2)
queue.enqueue(3,4)
queue.enqueue(4,3)

queue.print()