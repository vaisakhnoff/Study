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

findduplicates(){
    let curr = this.head;
    const seen = new Set();
    const duplicates = new Set();

    while(curr){
        if(seen.has(curr.value)) {
            duplicates.add(curr.value)
        }
        else{
            seen.add(curr.value)
        }
        curr = curr.next
    }
    if(duplicates.size==0){
        console.log("No duplicates found");
        
    }
    else{
        console.log(Array.from(duplicates).join(', '));
        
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
   list.appened(18)
   list.print()
list.findduplicates()
 

