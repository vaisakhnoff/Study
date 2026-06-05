   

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

    arrTolist(arr){
        for(let value of arr){
            this.append(value)
        };

    }
}

let list = new LinkedList();

let arr =[1,2,3,4,5,6,7];

list.arrTolist(arr)

list.print()