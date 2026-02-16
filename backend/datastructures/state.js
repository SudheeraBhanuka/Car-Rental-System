const Queue = require('./Queue');
const Stack = require('./Stack');
const BinarySearchTree = require('./BST');

// In-memory Data Structures
const carMap = new Map();
const customerMap = new Map();
const waitingQueue = new Queue();
const rentalHistoryStack = new Stack();
const bst = new BinarySearchTree();

module.exports = {
    carMap,
    customerMap,
    waitingQueue,
    rentalHistoryStack,
    bst
};
