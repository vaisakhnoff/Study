class Node{
    constructor(value){
       this.value = value;
       this.next = null
    }
   }
   
   class LinkedList{
       constructor(){
           this.head = null;
           this.size = 0
       }
   
       isEmpty(){
           return this.size ==0
       }
   
       appened(value){
           let node = new Node(value);
           
           if(this.isEmpty()){
               this.head = node
           }
           else{
               let prev = this.head
               while(prev.next){
                   prev = prev.next
               }
               prev.next = node
           }
           this.size++
       }



       search(value){

        let index =0;

        if(this.isEmpty()){
            console.log("empty ");
            
        }

      let curr = this.head;

           while (curr){
                if(curr.value == value){
                    console.log(index);
                    
                }
                curr = curr.next
                index++
           }
           return -1
           
       }
   
       print(){
           if(this.isEmpty()){
               console.log("List empty");
               
           }
           else{
               let curr = this.head
               let listValues = "";
               while(curr){
                   listValues +=`${curr.value} `
                   curr = curr.next
               }
   console.log(listValues);
   
           }
   
       }
   }
   
   let list = new LinkedList();
   
   list.print();
   
   list.appened(10)
   list.appened(17)
   list.appened(18)
   list.print()
   list.search(10)
