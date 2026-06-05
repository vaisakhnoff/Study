class Node{
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null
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
    this.head = node;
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
        this.tail.next = node;
        node.prev = this.tail;
        this.tail = node;


        
       } 
       this.size++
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
list.prepand(77)
list.print()