

class  Queue{
    constructor() {
        this.items = []
    };

    enqueue(value){
        this.items.push(value);
    }

    dequeue(){
        if(this.items.length===0){
            console.log("Queue is empty");
            
        }else{
            this.items.shift()
        }
    }

    peek(){
        if(this.items.length===0) console.log("Queue is empty");
        
       else return this.items[0]
    }

    // print(){

    //   if(this.items.length===0) console.log("Queue is empty");



    // }
    
      print(){
        console.log(this.items.toString())
        //or
        console.log(this.items.join('<-'))
    }
}

const queue  = new Queue();

    queue.enqueue(5)
    queue.enqueue(6)
    queue.enqueue(7)
    queue.enqueue(8);


    console.log(queue.peek());
    

    queue.print()
