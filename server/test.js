const fs = require('fs');
console.log('Test script running');
fs.writeFileSync('test_node.log', 'Node is working correctly.\n');
