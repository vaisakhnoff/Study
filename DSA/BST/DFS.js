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
        const node = new Node(value);

        if(!this.root){
            this.root = node
        }else{
            let curr = this.root;

            while(curr){
                if(value === curr.value) return;
                if(value < curr.value){
                    if(!curr.left){
                        curr.left = node;
                        return
                    }
                    curr = curr.left
                }else{
if(!curr.right){
    curr.right = node;
    return
}
                }
                curr = curr.right
            }
        }

    }

search(value){
    let curr = this.root;

    while(curr){
        if(value === curr.value)return true
           
        curr = value < curr.value ? curr.left : curr.right
        
    }
    return false
}

findMin( node = this.root){
    if(!node) return null

    while(node.left) node = node.left

    return node.left
}

  findMax(node = this.root) {
        if (!node) return null;
        while (node.right) node = node.right;
        return node.value;
    }

 inOrder(node = this.root) {
        if (!node) return;
        this.inOrder(node.left);
        console.log(node.value);
        this.inOrder(node.right);
    }

    // Pre-order Traversal (Root -> Left -> Right)
    preOrder(node = this.root) {
        if (!node) return;
        console.log(node.value);
        this.preOrder(node.left);
        this.preOrder(node.right);
    }

    // Post-order Traversal (Left -> Right -> Root)
    postOrder(node = this.root) {
        if (!node) return;
        this.postOrder(node.left);
        this.postOrder(node.right);
        console.log(node.value);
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

console.log("Pre-order Traversal:");
bst.preOrder(); // 50 30 20 40 70 60 80

console.log("Post-order Traversal:");
bst.postOrder(); // 20 40 30 60 80 70 50

console.log("Search 60:", bst.search(60)); // true
console.log("Search 90:", bst.search(90)); // false
console.log("Min value:", bst.findMin()); // 20
console.log("Max value:", bst.findMax()); // 80