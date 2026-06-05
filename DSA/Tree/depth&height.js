class Node{
    constructor(value){
        this.value = value;
        this.children = [];

    }

    addChild(node){
        this.children.push(node)
    }

    degree(){
        return this.children.length;
    }

    
    height() {
        if (this.children.length === 0) {
            return 0;
        }

        let maxHeight = 0;

        for (let child of this.children) {
            maxHeight = Math.max(maxHeight, child.height());
        }

        return 1 + maxHeight;
    }


      depth(node,level =0){
        if(this === node ) return level;

        for(let value of this.children){
            const childDepth = value.depth(node,level+1);

            if(childDepth !== -1 ) return childDepth
        }

        return -1
      }

}

class Tree{
    constructor(rootvalue){
        this.root = new Node(rootvalue);
    }
}

const tree = new Tree("A");

const b = new Node("B");
const c = new Node("C");

tree.root.addChild(b);
tree.root.addChild(c);

const d = new Node("D");
const e = new Node("E");
const f = new Node("F");
const g = new Node("G");
const h = new Node("H");
const i = new Node("I");
const j = new Node("J");

b.addChild(d);
b.addChild(e)
b.addChild(j)

c.addChild(f)
c.addChild(g);

d.addChild(h);
g.addChild(i);

console.log(tree.root.degree())
console.log(b.degree());


console.log(tree.root.height())
console.log(b.height());

console.log(tree.root.depth(b))
console.log(tree.root.depth(i))