class Node{
    constructor(value) {
        this.value = value;
        this.next = null;
        this.tail = null
    }

}

class LinkedList{
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0
    }

    isEmpty(){
        return this.size==0
    }

    prepand(value){
        let node = new Node(value);

if(this.isEmpty()){
    this.head = node;
    this.tail = node;
}
else{
    node.next = this.head;
   this.head.prev = node;
   this.head = node
}
this.size++
    }

    appened(value){
        let node = new Node(value);

        if(this.isEmpty()){
            this.head = node;
            this.tail = node;
        }
       else{
                this.tail.next = node
                node.prev = this.tail
                this.tail = node
       } 
     this.size++
    }


    reverse() {
        let curr = this.head;
        let temp = null;
    
        while (curr) {
            // Swap next and prev
            temp = curr.prev;
            curr.prev = curr.next;
            curr.next = temp;
    
            // Move to the next node (which is prev because we swapped)
            curr = curr.prev;
        }
    
        // Swap head and tail
        if (temp) {
            this.tail = this.head;
            this.head = temp.prev;
        }
    }

    print(){
        if(this.isEmpty()){
            console.log("List is empty");
            
        }
        else{
            let curr = this.head
            let listValues = '';
            while(curr){
                listValues+=`${curr.value} `
                curr = curr.next
            }
console.log(listValues);
        }

}

}


let list = new LinkedList()

list.appened(10);
list.prepand(60);
list.print()
list.reverse()
list.print() 