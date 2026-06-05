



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
   


   removemiddle(){
    if(this.isEmpty()){
        console.log("List is empty");
        
    }



    else{

          // only one node
    if (this.head.next === null) {
        this.head = null;
        this.size--;
        return;
    }


        let fast = this.head;
        let slow = this.head;
        let prev = null

        while(fast && fast.next){
            prev = slow
            slow = slow.next;
            fast = fast.next.next
        }
            // 🔥 slow is middle (for even → right middle automatically)

        prev.next = slow.next
        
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
list.removemiddle()
list.print()
