class Node {
    constructor(data) {
        this.data = data; // Car object
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    // Insert a car
    insert(data) {
        let newNode = new Node(data);
        if (this.root === null) {
            this.root = newNode;
        } else {
            this.insertNode(this.root, newNode);
        }
    }

    insertNode(node, newNode) {
        // Sort by price_per_day (handle potential string from DB)
        const newNodePrice = parseFloat(newNode.data.price_per_day);
        const nodePrice = parseFloat(node.data.price_per_day);

        if (newNodePrice < nodePrice) {
            if (node.left === null) {
                node.left = newNode;
            } else {
                this.insertNode(node.left, newNode);
            }
        } else {
            if (node.right === null) {
                node.right = newNode;
            } else {
                this.insertNode(node.right, newNode);
            }
        }
    }

    // Search for cars within a price range
    searchPriceRange(min, max) {
        let result = [];
        this.searchPriceRangeNode(this.root, parseFloat(min), parseFloat(max), result);
        return result;
    }

    searchPriceRangeNode(node, min, max, result) {
        if (node === null) {
            return;
        }

        const nodePrice = parseFloat(node.data.price_per_day);

        // If current node's price is greater than min, verify left subtree
        if (min < nodePrice) {
            this.searchPriceRangeNode(node.left, min, max, result);
        }

        // If current node's price is within range, add to result
        if (nodePrice >= min && nodePrice <= max) {
            result.push(node.data);
        }

        // If current node's price is less than max, verify right subtree
        if (max > nodePrice) {
            this.searchPriceRangeNode(node.right, min, max, result);
        }
    }

    // In-order traversal to get all cars sorted by price
    inOrderTraverse() {
        let result = [];
        this.inOrderTraverseNode(this.root, result);
        return result;
    }

    inOrderTraverseNode(node, result) {
        if (node !== null) {
            this.inOrderTraverseNode(node.left, result);
            result.push(node.data);
            this.inOrderTraverseNode(node.right, result);
        }
    }
}

module.exports = BinarySearchTree;
