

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

    duplicates(){
        let seen = new Set();
        let duplicates = new Set();

        let curr = this.head;

        while(curr){
            if(!seen.has(curr.value)){
                seen.add(curr.value)
            }else{
                duplicates.add(curr.value)
            }
        curr = curr.next;
        };

        if(duplicates.size==0){
        console.log("No duplicates found")
        }
        else{
        console.log(duplicates)
        }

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

list.append(16);
list.append(12);
list.append(11);
list.prepend(4)

list.print()
list.duplicates()
