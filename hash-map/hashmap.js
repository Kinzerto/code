import { LinkedList, Node } from "./linked-list.js";

class HashMap {
  constructor(load = 0.75, capacity = 16) {
    this.load = load;
    this.capacity = capacity;
    this.buckets = new Array(16);
  }
  // hash each letters to number and add them all together
  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
    }

    return hashCode % this.capacity;
  }

  set(key, value) {
    const property = this.hash(key);

    //if the array index doesnt have a value create a linked list and append a value else if array has linked list just append the value
    if (!this.buckets[property]) {
      this.buckets[property] = new LinkedList();
      this.buckets[property].append(value);
    } else {
      this.buckets[property].append(value);
    }
  }
}

const first = new HashMap();
first.set("Rama ", 45);
first.set("Sita ", 1);
console.log(first.buckets[13]);
