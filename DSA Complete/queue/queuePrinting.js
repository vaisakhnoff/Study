class printQueue{
    constructor(){
        this.queue = [];
    }
    addQ(doc){
        this.queue.push(doc)
        console.log(`${doc} added to printing`)
    }
    print(){
        if(this.queue.length === 0){
            console.log("No items to print");
            return
        }
        console.log("Printing...")
        return this.queue.shift()
    }
    display(){
        if(this.queue.length === 0){
            console.log("No pending jobs");
            return
        }
        console.log("Pending jobs..");
        console.log(this.queue)
    }
}

const pq = new printQueue();
pq.addQ("doc1.pdf")
pq.addQ("doc2.pdf")
pq.addQ("doc3.pdf")
pq.addQ("doc4.pdf")
pq.display()
console.log(pq.print())
pq.display()