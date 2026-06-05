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


insert(value,index){
    let node = new Node(value)
   if(index <0 || index > this.size){
    console.log("invalid index");
    
   }
   else if(index==0){
    this.appened(value)
   }
   else{
    let prev = this.head;

    for(let i=0;i<index-1;i++){
        prev = prev.next
    }
    node.next = prev.next;
    prev.next = node;
    this.size++
   }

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

   list.insert(15,1);

   list.print();