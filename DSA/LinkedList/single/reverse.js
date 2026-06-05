class Node{
    constructor(value){
        this.value = value;
        this.next = null
    }
}

class Linkedlist{
    constructor(){
        this.head = null ;
        this.size= 0
    }  




    isEmpty(){
        return this.size===0
    }


    prepend(value){
        let node = new Node(value);
  if(this.isEmpty()){
    
    this.head = node
  }
  else{
    node.next = this.head
    this.head= node
  }
 this.size++

    }

     reverse() {
    let prev = null;
    let curr = this.head;

    while (curr) {
        let next = curr.next;   // store next
        curr.next = prev;       // reverse pointer
        prev = curr;            // move prev forward
        curr = next;            // move curr forward
    }

    this.head = prev;           // new head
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

let list = new Linkedlist();

list.prepend(10);

list.prepend(20);
list.prepend(30);
list.print()
list.reverse()
list.print()