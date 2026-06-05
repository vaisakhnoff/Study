
class Node{
    constructor(value){
        this.value = value;
        this.left = null
        this.right = null
    }
}


class Tree {
    constructor(){
        this.root = null;
        this.size = 0
    }

    isEmpty(){
        return this.size ==0
    }

    insert(value){

        const node = new Node(value);

        if(this.isEmpty()){
            this.root = node
            this.size++
            return
        }

            let queue = [this.root];

            while(queue.length){
                let curr = queue.shift()

                if(!curr.left){
                    curr.left = node;
                    this.size++
                    return
                }else{
                    queue.push(curr.left)
                }

                if(!curr.right){
                    curr.right= node;
                    this.size++
                    return
                }else{
                    queue.push(curr.right)
                }
            }
        
    }

    inorder(root = this.root) {
    if (root) {
        this.inorder(root.left);
        console.log(root.value);
        this.inorder(root.right);
    }

    
}

postorder(root = this.root) {
    if (root) {
        this.postorder(root.left);
        this.postorder(root.right);
        console.log(root.value);
    }
}

height(node = this.root) {
    if (!node) return -1; // for edge-based height

    let leftHeight = this.height(node.left);
    let rightHeight = this.height(node.right);

    return 1 + Math.max(leftHeight, rightHeight);
}

}

const bt = new Tree();

bt.insert(1)
bt.insert(2)
bt.insert(3)
bt.insert(4)
bt.inorder()