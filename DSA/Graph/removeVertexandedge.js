class Graph {
    constructor() {
        this.adjList = {};
    }

    addVertex(vertex) {
        if (!this.adjList[vertex]) this.adjList[vertex] = [];
    }

    addEdge(v1, v2) {
        if (!this.adjList[v1]) this.addVertex(v1);
        if (!this.adjList[v2]) this.addVertex(v2);

        this.adjList[v1].push(v2);
        this.adjList[v2].push(v1); // Undirected
    }

    hasEdge(v1, v2) {
        return this.adjList[v1]?.includes(v2) && this.adjList[v2]?.includes(v1);
    }

    // ✅ Remove edge between v1 and v2
    removeEdge(v1, v2) {
        this.adjList[v1] = this.adjList[v1]?.filter(v => v !== v2);
        this.adjList[v2] = this.adjList[v2]?.filter(v => v !== v1);
    }

    // ✅ Remove a vertex and all edges connected to it
    removeVertex(vertex) {
        if (!this.adjList[vertex]) return;

        for (let neighbor of this.adjList[vertex]) {
            this.removeEdge(vertex, neighbor);
        }

        delete this.adjList[vertex];
    }

    display() {
        for (let vertex in this.adjList) {
            console.log(`${vertex} -> ${this.adjList[vertex].join(", ")}`);
        }
    }
}


const graph = new Graph();

graph.addVertex("A");
graph.addVertex("B");
graph.addVertex("C");

graph.addEdge("A", "C");
graph.addEdge("A", "B");

graph.display();


console.log("Has edge A–C:", graph.hasEdge("A", "C")); // true
console.log("Has edge B–C:", graph.hasEdge("B", "C")); // false

graph.removeEdge("A", "C");
console.log("\nAfter removing edge A–C:");
graph.display();

graph.removeVertex("A");
console.log("\nAfter removing vertex A:");
graph.display();
