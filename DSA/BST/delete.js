class Node{
    constructor(value){
        this.value = value;
        this.left = null;
        this.right = null;
    }
}
class Tree{
    constructor(){
        this.root = null;
    }
    isEmpty(){
        return this.root == null;
    }
    insert(value){
        const newNode = new Node(value);
        if(this.isEmpty()) this.root = newNode;
        else this.insertNode(this.root,newNode);
    }
    insertNode(root,newNode){
        if(newNode.value < root.value){
            if(root.left == null) root.left = newNode;
            else this.insertNode(root.left,newNode);
        }else{
            if(root.right == null) root.right = newNode;
            else this.insertNode(root.right,newNode);
        }
    }
   delete(value) {
    this.root = this.deleteNode(this.root, value);
}

deleteNode(root, value) {
    if (!root) return null;

    if (value < root.value) {
        root.left = this.deleteNode(root.left, value);
    } else if (value > root.value) {
        root.right = this.deleteNode(root.right, value);
    } else {
        // Node found
        // Case 1: No child
        if (!root.left && !root.right) {
            return null;
        }

        // Case 2: One child
        if (!root.left) return root.right;
        if (!root.right) return root.left;

        // Case 3: Two children
        let minValue = this.findMin(root.right);
        root.value = minValue;
        root.right = this.deleteNode(root.right, minValue);
    }

    return root;
}

findMin(node) {
    while (node.left) {
        node = node.left;
    }
    return node.value;
}



    inOrder(root = this.root) {
        if (root) {
            this.inOrder(root.left);
            console.log(root.value);
            this.inOrder(root.right);
        }
    }
    
}

const tree = new Tree();

tree.insert(50);
tree.insert(30);
tree.insert(70);
tree.insert(20);
tree.insert(40);
tree.insert(60);
tree.insert(80);

console.log("Inorder before deletion:");
tree.inOrder();  // Should print 20 30 40 50 60 70 80

tree.delete(50); // Delete root node which has two children

console.log("Inorder after deletion:");
tree.inOrder();  