class Node{
    constructor(value){
        this.value = value;
        this.left = null;
        this.right = null;
    }
}
class Tree{
    constructor(){
        this.root = null
    }
    isEmpty(){
        return this.root == null;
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
    inorder(root = this.root){
        if(!root) return;
        this.inorder(root.left);
        console.log(root.value);
        this.inorder(root.right);
    }
   


    findClosestValue(target) {
    let current = this.root;
    let closest = current ? current.value : null;

    while (current) {
        if (Math.abs(target - current.value) < Math.abs(target - closest)) {
            closest = current.value;
        }

        // Move left or right in BST
        current = target < current.value ? current.left : current.right;
    }

    return closest;
}

kthLargest(k) {
    let rank = 0;
    let value = null;

    const traverse = (node) => {
        if (!node || value !== null) return;  // Base case: stop if null or already found

        traverse(node.right);                 // Step 1: Go to right (larger values first)

        rank++;                               // Step 2: Count this node as visited
        if (rank === k) {                     // Step 3: Check if it's the k-th largest
            value = node.value;
            return;                           // Found the answer, stop further traversal
        }

        traverse(node.left);                  // Step 4: Then go left (smaller values)
    };

    traverse(this.root);                      // Start from root
    return value;                             // Return the found value
}




}

const bst = new Tree();

bst.insert(10);
bst.insert(5);
bst.insert(1);
bst.insert(4);
bst.insert(25);
bst.insert(15);
bst.insert(16);
bst.insert(18);

bst.inorder()


console.log("3rd largest:", bst.kthLargest(2)); // Output: 12



console.log(bst.findClosestValue(17));

