class Node{
constructor(value){
    this.value = value;
    this.next =null;
}
}

class LinkedList{
    constructor(){
        this.head = null;
        this.size = 0;
    }

    isEmpty(){
        return this.size ==0
    }

    append(value){
        let node = new Node(value) 
        if(this.isEmpty()){
            this.head = node
        }
        else{
            let prev = this.head;
            while(prev.next){
                prev = prev.next
            }
            prev.next = node
        }
        this.size++

    }


     linktoArry(arr){
for(let i=0;i<arr.length;i++){
    this.append(arr[i])
}
     }

    print(){
        if(this.isEmpty()){
            console.log("List empty");
            
        }
        else{
            let curr = this.head;

            let listValues = '';

            while(curr){
                listValues+=`${curr.value} `;
                curr = curr.next
            }
            console.log(listValues);
            
        }
    }

}



    let list = new LinkedList();

    let arr = [1,2,4,5,6,8,9,0];
    list.linktoArry(arr);

    list.print()