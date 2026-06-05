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

       

    height(node) {
    if (!node) return -1; 

      let left = this.height(node.left);
    let right = this.height(node.right);

    return 1 + Math.max(left, right);
}

findNode(root, value) {
    if (!root) return null;

    if (value === root.value) return root;

    if (value < root.value) {
        return this.findNode(root.left, value);
    } else {
        return this.findNode(root.right, value);
    }
}
      
}

let bst = new BST();

bst.insert(1)
bst.insert(5)
bst.insert(2)
bst.insert(4)
bst.insert(3)


let node = bst.findNode(bst.root, 3);
console.log("Height of node:", bst.height(node));