class Queue{
    constructor() {
         this.item = [];
    }
   

    enqueue(data,priority){
            this.item.push({data,priority});
    }

    dequeue(){


        if(this.item.length==0){
            console.log("Queue is empty");
            
        }else{


         let highest = 0;

        for(let i =1;i<this.item.length;i++){
            if(this.item[i].priority > this.item[highest].priority ){
                highest = i;

               
            }
        }
 return this.item.splice(highest,1)[0];
        }
    
       
    }


       peek(){


      if(this.item.length===0){


        console.log("Queue is empty");
        
      }
      else{

        let highest =0;
      for(let i =0;i< this.item.length;i++){
        if(this.item[i].priority > this.item[highest].priority){
            highest = i
        }
      }
         return this.item[highest].data
      }
     

       }

           isEmpty() {
        return this.queue.length === 0;
    }



    print(){


        for(let item of this.item){
             console.log(`Data: ${item.data}, Priority: ${item.priority}`);
        }
    }
}

const queue = new Queue();


queue.enqueue("A",1);
queue.enqueue("b",5);
queue.enqueue("c",3);
queue.enqueue("d",4);
queue.enqueue("e",2);



console.log(queue.dequeue());

queue.dequeue()

queue.print()