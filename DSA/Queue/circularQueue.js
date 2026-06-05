class circular{
    constructor(capacity){
        this.items = new Array(capacity);
        this.capacity = capacity;
        this.length = 0;
        this.head = -1;
        this.tail = -1;
    }

        isFull(){
            return this.length === this.capacity;
        }

        isEmpty(){
            return this.length===0
        }

        enqueue(element){
            if(!this.isFull()){
this.tail = (this.tail+1)%this.capacity;
this.items[this.tail]= element;
 this.length+=1;
 if(this.head ===-1){
    this.head = this.tail;
 }
            }
        }


        dequeue(){
            if(this.isEmpty()){
                console.log("Queue is empty");
                
            }
            else{
                const item = this.items[this.head];

                this.items[this.head] = null;

                this.head+=1;

                this.length-=1;

                if(this.isEmpty()){
                    this.head= -1;
                    this.tail =-1
                }
                return item
            }
            
        }

        peek(){
            if(!this.isEmpty()){
                return this.items[this.head];
                
            }else{
                return null
            }
        }

        print(){
            if(this.isEmpty()){
                console.log("Queue is empty");
                
            }
            else{
                let i;
                let str = '';

                for(i = this.head ; i!==this.tail ; i=(i+1)%this.capacity){
                    str+=this.items[i]+" "
                };
                str+=this.items[i];
                console.log(str);
                
            }
        }

    }



    let queue = new circular(5);
    console.log(queue.isEmpty());

    queue.enqueue(10)
    queue.enqueue(11)
    queue.enqueue(12)
    queue.enqueue(13)
    queue.enqueue(14)
    queue.print()
    console.log( queue.isFull());
    console.log(queue.dequeue());
    queue.print()
    
    