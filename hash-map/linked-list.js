export class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

export class LinkedList {
  constructor() {
    this._head = null;
  }

  append(value) {
    if (!this._head) {
      this._head = new Node(value);
      return;
    } else {
      let current = this._head;
      while (current.nextNode !== null) current = current.nextNode;
      current.nextNode = new Node(value);
    }
  }

  prepend(value) {
    this._head = new Node(value, this._head);
  }

  size() {
    let total = 0;
    let current = this._head;
    while (current) {
      total++;
      current = current.nextNode;
    }
    return total;
  }

  head() {
    if (!this._head) return;
    return this._head.value;
  }

  //get the last value
  tail() {
    if (!this._head) return;
    let current = this._head;

    while (current.nextNode !== null) {
      current = current.nextNode;
    }
    return current.value;
  }

  at(index) {
    if (index < 0) return;

    let current = this._head;

    for (let i = 0; i < index; i++) {
      if (!current) {
        return;
      }
      current = current.nextNode;
    }
    return current ? current.value : undefined;
  }

  pop() {
    if (!this._head) return;

    const value = this._head.value;
    this._head = this._head.nextNode;

    return value;
  }

  contains(value) {
    let current = this._head;
    while (current !== null) {
      if (value === current.value) {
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
    });
  }

  removeAt(index) {
    if (index < 0) {
      throw new RangeError("Index must be greater than or equal to 0");
    }

    if (index === 0) {
      this.pop();
      return;
    }

    let current = this._head;
    let prev = null;

    for (let i = 0; i < index; i++) {
      prev = current;
      current = current.nextNode;
    }
    if (current === null) throw new Error("cannot delete");

    //delete cur node
    prev.nextNode = current.nextNode;
  }
}
