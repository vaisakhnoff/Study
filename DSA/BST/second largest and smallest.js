class Node{
       constructor(value){
              this.value = value;
              this.right = null;
              this.left = null;

       }
}

class BST{
       constructor(){
              this.root = null
       }

       insert(value){
              let node = new Node(value)
              if(this.root==null){
                     this.root =  node
              }else{
                     this.insertNode(this.root,node)
              }
       }

       insertNode(root,node){
              if(!root) return 

              if(node.value < root.value){
                     if(!root.left) root.left = node;
                     else this.insertNode(root.left,node)
              }else{
                     if(!root.right) root.right = node;
                     else this.insertNode(root.right,node)
              }

       }

       

     secondLargest(node = this.root){
        if(!node) return null
        
        let curr = node;

        while(curr){
           
            //✅ Case 1: Largest node has NO children
            if(curr.right && !curr.right.right && !curr.right.left){
                return curr.value
            }

            if(!curr.right && curr.left){
                return this.findMax(curr.left)
            }

            curr = curr.right
        }
        
     }
// Case 2: current is largest and has left subtree
    findMax(node) { 
        while (node.right) { 
            node = node.right
         } 
    return node.value;
 }

      
}

let bst = new BST();

bst.insert(1)
bst.insert(5)
bst.insert(2)
bst.insert(4)
bst.insert(3)
bst.insert(6)
console.log(bst.secondLargest());

// bst.secondLargest()