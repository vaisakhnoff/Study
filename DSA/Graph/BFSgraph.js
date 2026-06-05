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
  
      bfs(start){
        let visited = new Set();
        let queue = [start];
        
        while(queue.length){
            let vertex = queue.shift();
            if(!visited.has(vertex)){
                console.log(vertex);
                visited.add(vertex);
                queue.push(...this.adjList[vertex])
            }
        }
    }
     
}

const graph = new Graph();
graph.addVertex("A");
graph.addVertex("B");
graph.addVertex("C");

graph.addEdge("A","C");
graph.addEdge("A","B");

graph.bfs("A" )