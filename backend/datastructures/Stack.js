class Stack {
    constructor() {
        this.items = [];
    }

    // Add element to the stack
    push(element) {
        this.items.push(element);
    }

    // Remove element from the stack
    pop() {
        if (this.items.length == 0) {
            return "Underflow";
        }
        return this.items.pop();
    }

    // View the last element
    peek() {
        return this.items[this.items.length - 1];
    }

    // Check if empty
    isEmpty() {
        return this.items.length == 0;
    }

    // View all elements
    printStack() {
        return this.items; // Return array for easy JSON serialization
    }
}

module.exports = Stack;
