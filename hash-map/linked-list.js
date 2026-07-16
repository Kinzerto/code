export class Node {
  constructor(key, value, nextNode = null) {
    this.key = key;
    this.value = value;
    this.nextNode = nextNode;
  }
}

export class LinkedList {
  constructor() {
    this._head = null;
    this._lastVal = null;
    this._size = 0;
  }

  append(key, value) {
    if (!this._head) {
      let current = new Node(key, value);
      this._head = current;
      this._lastVal = current;
      this._size++;
      return;
    }

    this._lastVal = this._lastVal.nextNode = new Node(key, value);
    this._size++;
  }

  prepend(key, value) {
    this._head = new Node(value, this._head);
    this._size++;
  }

  size() {
    return this._size;
  }

  head() {
    if (!this._head) return;
    return this._head;
  }

  //get the last value
  tail() {
    if (!this._head) return;
    return this._lastVal;
  }

  at(key) {
    let current = this._head;

    while (current.nextNode) {
      if (current.key === key) {
        return current;
      }
      current = current.nextNode;
    }

    return null;
  }

  pop() {
    if (!this._head) return;
    if (this._lastVal === this._head) {
      this._lastVal = null;
    }
    this._size--;
    return (this._head = this._head.nextNode);
  }

  contains(value) {
    let current = this._head;
    while (current !== null) {
      if (value === current.key) {
        return true;
      }
      current = current.nextNode;
    }
    return false;
  }

  findIndex(value) {
    let current = this._head;
    let index = 0;
    while (current != null) {
      if (value === current.value) {
        return index;
      }
      index++;
      current = current.nextNode;
    }
    return -1;
  }

  toString() {
    if (!this._head) return "";
    let current = this._head;
    let val = "";
    while (current) {
      val += `(${current.value}) -> `;
      current = current.nextNode;
    }
    return `${val}null`;
  }

  insertAt(index, ...values) {
    if (index < 0) {
      throw new RangeError("Index must be greater than or equal to 0");
    }

    let prev = null;
    let current = this._head;

    for (let i = 0; i < index; i++) {
      if (current === null) {
        throw new RangeError("Index out of bounds");
      }
      prev = current;
      current = current.nextNode;
    }

    values.forEach((node) => {
      if (!prev) {
        this._head = new Node(node, this._head);
        prev = this._head;
      } else {
        prev.nextNode = new Node(node, current);
        prev = prev.nextNode;
      }
      this._size++;
    });
  }

  removeAt(key) {
    if (!this._head) return;
    let current = this._head;
    let prev = null;

    if (current === this._lastVal) {
      this._lastVal = null;
    }
    if (key === current.key) {
      this._head = this._head.nextNode;
      this._size--;
      return current;
    }

    while (current) {
      if (key === current.key) {
        prev.nextNode = current.nextNode;
        if (current === this._lastVal) {
          this._lastVal = prev;
        }
        this._size--;
        return current;
      }

      prev = current;
      current = current.nextNode;
    }
    if (current === null) return null;
  }
}

const list = new LinkedList();
list.append("waffle", "dog");
list.append("Gwyneth", "Althea");

// list.append("Gwyneth", "Althea");
// console.log(list.pop());
// list.append("Jod", "dd");
// list.removeAt("Jod");

// console.log(list.toString());
console.log(list._lastVal);
// console.log(list._lastVal);
