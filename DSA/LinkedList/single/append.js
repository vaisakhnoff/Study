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

     middle(){

        let fast = this.head;
        let slow = this.head;
        let prev = null

        while(fast && fast.next){
           prev = slow
            slow = slow.next ;
            fast = fast.next.next;
        }
        prev.next = slow.next        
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
list.middle()
list.print()
