class Node{
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BST{
    constructor() {
        this.root = null;
    }

    isEmpty(){
        return this.root == null;
    }

insert(value){
    const node = new Node(value);

    if(!this.root) this.root = node
    else this.insertNode(this.root,node)
}

    insertNode(root,node){
        if(node.value < root.value){
            if(!root.left) root.left = node
            else this.insertNode(root.left,node)
        }else{
            if(!root.right) root.right = node;
            else this.insertNode(root.right, node)
        }
    }   

    bfs(){
        if(!this.root) return 

        const queue = [this.root]
 
        while(queue.length){
            let curr = queue.shift()
            console.log(curr.value);
            
            if(curr.left) queue.push(curr.left)
                if(curr.right) queue.push(curr.right)
        }
    }
}
const tree = new BST();
tree.insert(10);
tree.insert(5);
tree.insert(15);
tree.insert(3);
tree.insert(7);
tree.insert(12);

console.log("BFS traversal:");
tree.bfs();