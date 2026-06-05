class MinHeap {
    constructor() {
        this.heap = [];
    }

    insert(value) {
        this.heap.push(value);
        this.bubbleUp();
    }

    bubbleUp() {
        let index = this.heap.length - 1;
        const current = this.heap[index];
        while (index > 0) {
            let parentIndex = Math.floor((index - 1) / 2);
            let parent = this.heap[parentIndex];
            if (current >= parent) break;
            this.heap[index] = parent;
            this.heap[parentIndex] = current;
            index = parentIndex;
        }
    }




    display() {
        console.log(this.heap);
    }
}



let heap = new MinHeap();
heap.insert(50)
heap.insert(10)
heap.insert(20)
heap.insert(30)
heap.insert(40)


heap.display()