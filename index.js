class Node {
    constructor (value) {
        this.value = value;
        this.right = null;
        this.left = null;
    }
}

class Tree {
    constructor (array) {
        this.root = buildTree(array);
    }

    insert(value) {
      if (!this.root) {
        this.root = new Node(value);
        return this.root;
      }

      this.root = this._recursiveInsert(this.root, value);
      return this.root;
    }

    _recursiveInsert(node, value) {
      if (node === null) {
        return new Node(value);
      }

      if (value === node.value) {
        return node;
      }

      if (value < node.value) {
        node.left = this._recursiveInsert(node.left, value);
      } else {
        node.right = this._recursiveInsert(node.right, value);
      }

      return node;
    }

    deleteItem(value) {
      const remove = (node, value) => {
        if (!node) return null;

        if (value < node.value) {
          node.left = remove(node.left, value);
          return node;
        } else if (value > node.value) {
          node.right = remove(node.right, value);
          return node;
        }

        if (!node.left && !node.right) return null;
        if (!node.left) return node.right;
        if (!node.right) return node.left;

        let successor = node.right;

        while(successor.left) {
          successor = successor.left;
        }

        node.value = successor.value;
        node.right = remove(node.right, successor.value);
        return node;
      }

      this.root = remove(this.root, value);
    }

    find(value) {
      let current = this.root; 

      while (current) {
        if (value === current.value)
          return current;
        else if (value < current.value) 
          current = current.left;
        else
          current = current.right;
        
      }
      
      return null;
    }

    levelOrderForEach(callback) {
      if (!this.root) return;

      const queue = [this.root];

      while (queue.length > 0) {
        const node = queue.shift();
        callback(node.value);

        if(node.left) 
          queue.push(node.left);
        if (node.right)
          queue.push(node.right);
      }
    }

    inOrderForEach(callback) {
      const traverse = (node) => {
        if (!node) return;

        traverse(node.left);
        callback(node.value);
        traverse(node.right);
      };
      traverse(this.root);
    }

    preOrderForEach(callback) {
      const traverse = (node) => {
        if (!node) return;

        callback(node.value);
        traverse(node.left);
        traverse(node.right);
      };
      traverse(this.root);
    }

    postOrderForEach(callback) {
      const traverse = (node) => {
        if (!node) return;

        traverse(node.left);
        traverse(node.right);
        callback(node.value);
      };
      traverse(this.root);
    }

    height(value) {
      const node = this.find(value);
      if (!node) return null;

      const computeHeight = (node) => {
        if (!node) return -1;

        const leftHeight = computeHeight(node.left);
        const rightHeight = computeHeight(node.right);

        return Math.max(leftHeight, rightHeight) + 1;
      }

      return computeHeight(node);
    }
    

    depth(value) {
      let current = this.root;
      let depth = 0;

      while (current) {
        if (value === current.value) {
          return depth;
        } else if (value < current.value) {
          current = current.left;
        } else {
          current = current.right;
        }
        depth++;
      }

      return null;
    }

    isBalanced() {
      let balanced = true;

      const checkHeight = (node) => {
        if (!node) return 0;

        const leftHeight = checkHeight(node.left);
        const rightHeight = checkHeight(node.right);

        if (Math.abs(leftHeight - rightHeight) > 1) {
          balanced = false;
        }

        return Math.max(leftHeight, rightHeight) + 1;
      }

      checkHeight(this.root);
      return balanced;
    }
    

    rebalance() {
      const values = [];

      this.inOrderForEach((value) => {
        values.push(value);
        this.root = buildTree(values);
      });
    }
}

function buildTree(array) {
    if (array.length === 0) return null;

    const uniqueArray = array.filter((value, index) => {
        return array.indexOf(value) === index;
    });
    const sortedArray = uniqueArray.sort((a, b) => a - b);

    const middle = Math.floor(sortedArray.length / 2);

    const root = new Node(sortedArray[middle]);
    const left = buildTree(sortedArray.slice(0, middle));
    const right = buildTree(sortedArray.slice(middle + 1, sortedArray.length));

    root.left = left;
    root.right = right;

    return root;
    
} 


function print(value) {
  console.log(value);
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

