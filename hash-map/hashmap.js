import { LinkedList, Node } from "./linked-list.js";

class HashMap {
  constructor(capacity = 16) {
    this.capacity = capacity;
    this.load = 0.75;
    this.buckets = new Array(this.capacity);
    this.size = 0;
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

  resize() {
    const oldBucket = this.buckets;
    const calculateLoad = this.size / this.capacity;
    console.log(calculateLoad);
    if (calculateLoad < this.load) return;

    this.size = 0;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity);

    for (let data of oldBucket) {
      if (!data) continue;
      let current = data._head;

      while (current) {
        this.set(current.key, current.value);
        current = current.nextNode;
      }
    }
  }

  set(key, value = 0) {
    const property = this.hash(key);
    // console.log(property);
    //if the array index doesnt have a value create a linked list and append a value else if array has linked list just append the value
    if (!this.buckets[property]) {
      this.buckets[property] = new LinkedList();
      this.buckets[property].append(key, value);
    } else {
      this.buckets[property].append(key, value);
    }
    this.size++;
  }

  // get the value based on keys
  get(key) {
    const hashKey = this.hash(key);
    if (!this.buckets[hashKey]) return null;
    return this.buckets[hashKey].at(key);
  }

  has(key) {
    const hashKey = this.hash(key);
    if (!this.buckets[hashKey]) return false;
    return this.buckets[hashKey].contains(key);
  }

  remove(key) {
    const hashKey = this.hash(key);
    if (!this.buckets[hashKey]) return;

    const hasRemove = this.buckets[hashKey].removeAt(key);

    if (hasRemove) {
      this.size--;
      return hasRemove;
    }
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(16);
    this.size = 0;
  }

  keys() {
    let result = [];
    const buckets = this.buckets;
    for (const items of buckets) {
      if (!items) continue;
      let current = items._head;

      while (current) {
        result.push(current.key);
        current = current.nextNode;
      }
    }
    return result;
  }

  values() {
    let result = [];
    const buckets = this.buckets;
    for (const items of buckets) {
      if (!items) continue;
      let current = items._head;

      while (current) {
        result.push(current.value);
        current = current.nextNode;
      }
    }
    return result;
  }

  entries() {
    let result = [];
    const buckets = this.buckets;
    for (const items of buckets) {
      if (!items) continue;
      let current = items._head;

      while (current) {
        result.push([current.key, current.value]);
        current = current.nextNode;
      }
    }
    return result;
  }
}

const test = new HashMap();
test.set("Rama", "red");
test.set("Sita", "yellow");
test.set("Sitass", "black");
test.set("kinth", "white");
test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

console.log(test.resize());
console.log(test.size);
console.log(test.capacity);

console.log(test.buckets);
