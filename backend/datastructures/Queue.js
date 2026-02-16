class Queue {
    constructor() {
        this.items = [];
    }

    // Add element to the queue
    enqueue(element) {
        this.items.push(element);
    }

    // Remove element from the queue
    dequeue() {
        if (this.isEmpty()) {
            return "Underflow";
        }
        return this.items.shift();
    }

    // View the first element
    front() {
        if (this.isEmpty()) {
            return "No elements in Queue";
        }
        return this.items[0];
    }

    // Check if empty
    isEmpty() {
        return this.items.length === 0;
    }

    // View all elements
    printQueue() {
        return this.items; // Return array for easy JSON serialization
    }
}

module.exports = Queue;
