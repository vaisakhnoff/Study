class Node{
    constructor(value){
        this.value = value;
        this.next = null;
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



prepand(value){
    let node = new Node(value);

    if(this.isEmpty()){
        this.head = node
    }
    else{
        node.next = this.head;
        this.head = node
    }
    this.size++
}

delete(index){
    if(index < 0 || index > this.size){
        console.log("Invalid index");
        
    }
  else if(index==0){
  let removedValue = this.head;
 this.head = removedValue.next

}
    else{
        let prev = this.head
     for(let i =0;i<index-1;i++){
         prev =prev.next
     }
                
             let removedValue =  prev.next ;
             prev.next = removedValue.next
    }
    this.size--
}


print(){

    if(this.isEmpty()){

        console.log("empty list");
        
    }else{
        let curr = this.head ;
        let listValues = '';
        while(curr){
            listValues +=`${curr.value} `;
            curr = curr.next
        }
        console.log(listValues);
        
    }
}
}


let list = new LinkedList();
list.print()
list.prepand(1);
list.print()
list.prepand(2);
list.prepand(3);
list.prepand(4);
list.prepand(5);
list.print()
list.delete(0)
list.delete(2)
list.print()
