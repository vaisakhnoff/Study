class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  remove(value) {
    if (!this.head) return null;

    let curr = this.head;

    while (curr) {
      if (curr.value === value) {

        // 🔹 Case 1: Only one node
        if (this.head === this.tail) {
          this.head = null;
          this.tail = null;
        }

        // 🔹 Case 2: Removing head
        else if (curr === this.head) {
          this.head = this.head.next;
          this.head.prev = null;
        }

        // 🔹 Case 3: Removing tail
        else if (curr === this.tail) {
          this.tail = this.tail.prev;
          this.tail.next = null;
        }

        // 🔹 Case 4: Middle node
        else {
          curr.prev.next = curr.next;
          curr.next.prev = curr.prev;
        }

        this.size--;
        return curr.value;
      }

      curr = curr.next;
    }

    return null; // value not found
  }
}