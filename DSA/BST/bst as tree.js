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

       

     

         printTree() {
    if (!this.root) return;

    let queue = [this.root];

    while (queue.length) {
        let size = queue.length;
        let level = [];

        for (let i = 0; i < size; i++) {
            let curr = queue.shift();
            level.push(curr.value);

            if (curr.left) queue.push(curr.left);
            if (curr.right) queue.push(curr.right);
        }

        console.log(level.join(" "));
    }
}
}

let bst = new BST();

bst.insert(1)
bst.insert(5)
bst.insert(2)
bst.insert(4)
bst.insert(3)


bst.printTree()