class Node{
constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
}
}

class BST{
    constructor(){
        this.root = null;
    }

  insert(value){
        const newNode = new Node(value);
        if(!this.root) this.root = newNode;
        else this.insertNode(this.root,newNode); 
    }
    insertNode(root,newNode){
        if(newNode.value < root.value){
            if(!root.left) root.left = newNode;
            else this.insertNode(root.left,newNode)
        }else{
            if(!root.right) root.right = newNode;
            else this.insertNode(root.right,newNode);
        }
    }





 inOrder(node = this.root) {
        if (!node) return;
        this.inOrder(node.left);
        console.log(node.value);
        this.inOrder(node.right);
    }


  isValidBST(node = this.root, min = -Infinity, max = Infinity) {
    if (!node) return true;  // Empty tree is valid

    if (node.value <= min || node.value >= max) {
        return false; // Violates BST property
    }

    // Left subtree: max is current node value
    // Right subtree: min is current node value
    return this.isValidBST(node.left, min, node.value) &&
           this.isValidBST(node.right, node.value, max);
}

}

const bst = new BST();
bst.insert(50);
bst.insert(30);
bst.insert(70);
bst.insert(20);
bst.insert(40);
bst.insert(60);
bst.insert(80);

console.log("In-order Traversal:");
bst.inOrder(); // 20 30 40 50 60 70 80



console.log(bst.isValidBST());
