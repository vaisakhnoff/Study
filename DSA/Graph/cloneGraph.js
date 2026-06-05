var cloneGraph = function(node) {
    if (!node) return null;
   const visited = new Map();
   const dfs = (n) => {
       if (visited.has(n)) {
           return visited.get(n);
       }
       const cloneNode = new _Node(n.val);
       visited.set(n, cloneNode);
       for (let neighbor of n.neighbors) {
           cloneNode.neighbors.push(dfs(neighbor));
       }
       return cloneNode;
   };
   return dfs(node);
};



class Graph{
    constructor(){
        this.adjList = {}
    }
    addVertex(vertex){
        if(!this.adjList[vertex]) this.adjList[vertex] = [];
    }
    addEdge(v1,v2){
        if(!this.adjList[v1]) this.addVertex(v1);
        if(!this.adjList[v2]) this.addVertex(v2);

        this.adjList[v1].push(v2);
        this.adjList[v2].push(v1);
    }
    hasEdge(v1,v2){
        return this.adjList[v1].includes(v2) && this.adjList[v2].includes(v1)
    }
    
     display(){
        for(let value in this.adjList){
           console.log(`${value}  -> ${this.adjList[value]}`);
           
            
        }
    }


     clone() {
        const newGraph = new Graph();
        // Step 1: Clone all vertices
        for (let vertex in this.adjList) {
            newGraph.addVertex(vertex);
        }
        // Step 2: Clone all edges
        for (let vertex in this.adjList) {
            for (let neighbor of this.adjList[vertex]) {
                if (!newGraph.hasEdge(vertex, neighbor)) {
                    newGraph.addEdge(vertex, neighbor);
                }
            }
        }
        return newGraph;
    }
}

const graph = new Graph();
graph.addVertex("A");
graph.addVertex("B");
graph.addVertex("C");

graph.addEdge("A","C");
graph.addEdge("A","B");

graph.display()


const clonedGraph = graph.clone();

console.log("Cloned Graph:");
clonedGraph.display();