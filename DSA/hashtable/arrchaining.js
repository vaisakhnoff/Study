class Node{
    constructor(data){
        this.data = data;
        this.left = null;
        this.right = null;
    }
}
class bST{
    constructor(){
        this.root = null;
    }
    isEmpty(){
        return this.root == null
    }
    insert(data){
        const newNode = new Node(data);
        if(this.isEmpty()){
            this.root = newNode;
            return
        }else{
            this.insertNode(this.root,newNode);
        }
    }
    insertNode(root,newNode){
        if(newNode.data < root.data){
            if(root.left == null) root.left = newNode;
            else
            this.insertNode(root.left,newNode);
        }else{
            if(root.right == null){
                root.right = newNode;
            }else{
                this.insertNode(root.right,newNode);
            }
        }
    }
    search(root,data){
        if(!root) return false;
        else{
            if(root.data == data) return true;
            else if(data < root.data) return this.search(root.left,data);
            else return this.search(root.right,data)
        }
    }
}