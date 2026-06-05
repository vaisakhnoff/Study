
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
   


    removeduplicates(){
        let temp = null;
        let curr = this.head;

         let seen = new Set();

         while(curr){
            if(seen.has(curr.value)){
                temp.next = curr.next;
                this.size--
            }
            else{
                seen.add(curr.value);
                temp = curr
            }
            curr = curr.next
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
list.prepend(78);
list.prepend(78);
list.print()
list.removeduplicates();
list.print()