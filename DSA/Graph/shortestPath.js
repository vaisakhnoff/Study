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

    shortestPath(start,end){
        let queue = [[start]];
        let visited = new Set();

        while(queue.length){
            let path = queue.shift();
            let vertex = path[path.length - 1];
            if(vertex === end) return path;
        
            if(!visited.has(vertex)) visited.add(vertex);

            for(let neighbour of this.adjList[vertex]){
                let newPath = [...path,neighbour];
                queue.push(newPath)
            }
        }
        return null;
    }

    
}

const graph = new Graph();
graph.addVertex("A");
graph.addVertex("B");
graph.addVertex("C");

graph.addEdge("A","C");
graph.addEdge("A","B");

graph.display()

console.log(graph.hasEdge("A","C"))
console.log(graph.hasEdge("B","C"))