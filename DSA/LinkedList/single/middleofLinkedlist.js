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
        return this.size==0
    }

    prepend(value){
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
   


   middle(){
    if(this.isEmpty()){
        console.log("List is empty");
        
    }
    else{
        let fast = this.head;
        let slow = this.head;

        while(fast && fast.next){
            slow = slow.next;
            fast = fast.next.next
        }
        console.log("Middle value",slow.value);
        
    }
   }

    print(){
        if(this.isEmpty()){
            console.log("List is empty");
            
        }
        else{
            let curr = this.head;
               let listValues =''
            while(curr){
                listValues+=`${curr.value} `
                curr = curr.next
            }
            console.log(listValues);
            
        }
    }
}

let list  = new  LinkedList();

list.print();
list.prepend(50)
list.prepend(78);
list.prepend(98);
list.prepend(78);
list.prepend(68);
list.print()
list.middle()
