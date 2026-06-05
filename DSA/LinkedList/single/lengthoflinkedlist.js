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

//either use retun this.size

      length(){
        return  this.size
      }

      //or 

      length2(){

        let curr = this.head
        let count =0
        while(curr){
            count++;
            curr = curr.next
        }
        return count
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
list.print()

console.log(list.length());
console.log(list.length2());




