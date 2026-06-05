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


 subTree(t1,t2){
        if(!t2) return true;
        if(!t1) return false;
        if(this.identical(t1,t2)) return true;
        return this.subTree(t1.left,t2) || this.subTree(t1.right,t2);
    }


    identical(n1,n2){
        if(!n1 && !n2) return true;
        if(!n1 || !n2) return false;
        return n1.value === n2.value &&
        this.identical(n1.left, n2.left)&&
        this.identical(n1.right,n2.right);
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

const bst2 = new BST();
bst2.insert(70);
bst2.insert(60);
bst2.insert(80)


console.log(bst.subTree(bst.root,bst2.root));

