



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
    };

    isEmpty(){
       return this.size===0
    }

    append(value){
        let node = new Node(value);

        if(this.isEmpty()){
            this.head = node;
        }else{
            let prev = this.head;

            while(prev.next){
                prev = prev.next
            }
            prev.next = node
        }
        this.size++
    }

    prepend(value){

        let node = new Node(value)

        if(this.isEmpty()){
            this.head = node;
        }else{
          
            node.next = this.head
            this.head = node
        }
        this.size++
    }

    deleteNode(index){
        if(this.isEmpty()){
            console.log("List is empty");
            
        }
        else if(index > this.size || index <0){
            console.log("Invalid index");

        }else if(index==0){
            let deletedNode = this.head;
            this.head = deletedNode.next
        }else{
             
            let prev = this.head;

            for(let i =0 ;i< index-1;i++){
                prev= prev.next
            }
            let deletedNode = prev.next;
            prev.next = deletedNode.next
        }
        this.size--
    }

    print(){
        if(this.isEmpty()){
            console.log("List is empty");
            
        }else{
            let curr = this.head;
              let listValues =""
            while(curr){
              listValues += curr.value + " -> ";
              curr =curr.next
            };
            console.log(listValues);
            
        }
    }
}

let list = new LinkedList();

list.append(19);
list.append(15);
list.append(13);
list.prepend(4)
list.print()

list.deleteNode(2);
list.print()