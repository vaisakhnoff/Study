class LinearQueue {
    constructor(size) {
      this.queue = new Array(size);
      this.front = 0;
      this.rear = -1;
      this.size = size;
      this.count = 0;
    }
  
    enqueue(value) {
      if (this.count === this.size) {
        console.log("Queue is full");
        return;
      }
      this.rear++;
      this.queue[this.rear] = value;
      this.count++;
    }
  
    dequeue() {
      if (this.isEmpty()) {
        console.log("Queue is empty");
        return;
      }
      const removed = this.queue[this.front];
      this.front++;
      this.count--;
      return removed;
    }
  
    isEmpty() {
      return this.count === 0;
    }
  
    display() {
      let result = "";
      for (let i = this.front; i <= this.rear; i++) {
        result += this.queue[i] + " ";
      }
      console.log(result.trim());
    }
    
  }
  