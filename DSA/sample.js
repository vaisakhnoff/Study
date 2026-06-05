
class Node {
       constructor(value){
              this.value = value;
              this.next = null
       }
}

class LinkedList{
       constructor(){
              this.head =null;
              this.size = 0
       }

       isEmpty(){
              return this.size ===0
       }

       prepand(value){
              let node = new Node(value);

              if(this.isEmpty()){
                     this.head = node;
              }else{
                     node.next = this.head;
                     this.head = node;    
       
              }
              this.size++
       }


       appened(value){

              let node = new Node(value);

              if(this.isEmpty()){
                     this.head= node;
              }else{
                     let curr = this.head;

                     while(curr.next){
                            curr = curr.next;
                     }
                     curr.next = node;
              }
              this.size++
       }

       middle(){

              if(this.head.next ===null){
                     this.head = null;
                     this.size--
                     return;
              }

              let slow =this.head;
              let fast = this.head;
              let temp =null
              while(fast && fast.next){
                     temp = slow
                     slow = slow.next;
                     fast =fast.next.next;

              }
              temp.next = slow.next
              
       }


       insertAt(value,index){

              if(index ==0){
                     this.prepand(value)
              }else{
                                   let node = new Node(value);

                     let curr = this.head;       

                     for(let i= 0;i<index-1;i++){ 
                            curr = curr.next
                     }
                     node.next = curr.next;
                     curr.next = node;
                     this.size++
              }
       }

       print(){
              let curr = this.head ;
              let listValues = ""
              while(curr){
                     listValues+=`${curr.value} `
                     curr = curr.next
              }

              console.log(listValues);
              
       }

}

let list = new LinkedList();

list.appened(10);
list.appened(11);
list.appened(12);
list.appened(13);
list.print()
list.prepand(9);
list.prepand(8);
list.insertAt(55,3)
list.print()
list.middle()