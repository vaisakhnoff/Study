class Graph{
    constructor(){
        this.vertices = [];
        this.matrix = [];
    }
    addVertex(vertex){
        if(this.vertices.includes(vertex)) return;
        this.vertices.push(vertex);

        const newRow = new Array(this.vertices.length).fill(0);
        for(let i = 0;i<this.matrix.length;i++){
            this.matrix[i].push(0);
        }
        this.matrix.push(newRow);
    }
    addEdge(v1,v2){
        let i = this.vertices.indexOf(v1);
        let j = this.vertices.indexOf(v2);

        if(i === -1 || j === -1) return;

        this.matrix[i][j] = 1;
        this.matrix[j][i] = 1;
    }
    removeEdge(v1,v2){
        let i = this.vertices.indexOf(v1);
        let j = this.vertices.indexOf(v2);

        if(i === -1 || j=== -1) return;

        this.matrix[i][j] = 0;
        this.matrix[j][i] = 0;
    }
    removeVertex(vertex){
        let idx = this.vertices.indexOf(vertex);
        if(idx == -1) return;

        this.vertices.splice(idx,1);
        this.matrix.splice(idx,1)

        for(let row of this.matrix){
            row.splice(idx,1);
        }
    }
    hasEdge(v1,v2){
        let i = this.vertices.indexOf(v1);
        let j = this.vertices.indexOf(v2);

        if(i == -1|| j == -1) return false;
        return this.matrix[i][j] == 1;
    }
    display(){
        console.log(" ",this.vertices.join(" "));
        for(let i =0;i<this.matrix.length;i++){
            console.log(this.vertices[i],this.matrix[i].join(" "));
        }
    }
}

const graph = new Graph();

graph.addVertex("A");
graph.addVertex("B");
graph.addVertex("C");
graph.addVertex("D");

graph.addEdge("A","B");
graph.addEdge("A","D");
graph.addEdge("B","C");
graph.addEdge("D","C");

graph.display()

graph.removeEdge("A","D");
graph.display()

graph.removeVertex("D")
graph.display()

console.log(graph.hasEdge("A","B"))
console.log(graph.hasEdge("A","C"))