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
        if(!this.root) this.root = newNode;
        else this.insertNode(this.root,newNode);
    }
    insertNode(root,newNode){
        if(newNode.value < root.value){
            if(!root.left) root.left = newNode;
            else this.insertNode(root.left,newNode);
        }else{
            if(!root.right) root.right = newNode;
            else this.insertNode(root.right,newNode);
        }
    }
    min(root = this.root){
        if(!root.left) return root.value;
        else{
            return this.min(root.left);
        }
    }
    max(root = this.root){
        if(!root.right) return root.value;
        else{
            return this.max(root.right)
        }
    }
}

const tree = new Tree();
tree.insert(10);
tree.insert(5);
tree.insert(15);
tree.insert(3);
tree.insert(7);
tree.insert(12);

console.log("max val:",tree.max())
console.log("Min val",tree.min())