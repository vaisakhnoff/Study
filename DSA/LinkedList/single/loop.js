class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    append(value) {
        const node = new Node(value);
        if (!this.head) {
            this.head = node;
        } else {
            let curr = this.head;
            while (curr.next) {
                curr = curr.next;
            }
            curr.next = node;
        }
        this.size++;
    }


 print() {
    let curr = this.head;
    let listValues = '';
    let visitedNodes = new Set();

    while (curr) {
        if (visitedNodes.has(curr)) {
            listValues += `${curr.value} (loop starts here)`;
            break;
        }

        listValues += `${curr.value}`;
        if (curr.next) {
            listValues += ' -> ';
        }

        visitedNodes.add(curr);
        curr = curr.next;
    }

    console.log(listValues);
}

    

    // 🔁 Manually create a loop: connect the last node to the node at 'pos' (0-based index)
    createLoop(pos) {
        if (pos < 0 || pos >= this.size) return;

        let loopStart = this.head;
        for (let i = 0; i < pos; i++) {
            loopStart = loopStart.next;
        }

        let curr = this.head;
        while (curr.next) {
            curr = curr.next;
        }

        curr.next = loopStart; // Create loop
    }

    // 🧠 Detect loop using Floyd’s Cycle Detection
    hasLoop() {
        let slow = this.head;
        let fast = this.head;

        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;

            if (slow === fast) {
                return true; // Loop found
            }
        }

        return false;
    }
}

const list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.append(40);
list.append(50);
list.print()


list.createLoop(1);

console.log("Has loop?", list.hasLoop());  
