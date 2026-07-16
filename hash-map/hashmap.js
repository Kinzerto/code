import { LinkedList, Node } from "./linked-list.js";

class HashMap {
  #capacity;
  #load;
  #buckets;
  #size;
  constructor(capacity = 16) {
    this.#capacity = capacity;
    this.#load = 0.75;
    this.#buckets = new Array(this.#capacity);
    this.#size = 0;
  }
  // Hash the returned key argument of each letters to number and add them all together and calculate and return to which array index will it go
  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
    }

    return hashCode % this.#capacity;
  }

  // Calculate if the load exceeds if it does double the buckets size and rehash every value
  resize() {
    const oldBucket = this.#buckets;
    const calculateLoad = this.#size / this.#capacity;
    // console.log(calculateLoad);
    if (calculateLoad < this.#load) return;

    this.#size = 0;
    this.#capacity *= 2;
    this.#buckets = new Array(this.#capacity);

    for (let data of oldBucket) {
      if (!data) continue;
      let current = data._head;

      while (current) {
        this.set(current.key, current.value);
        current = current.nextNode;
      }
    }
  }

  //adds key value pair to bucket
  set(key, value = 0) {
    this.resize();
    const property = this.hash(key);

    if (!this.#buckets[property]) {
      this.#buckets[property] = new LinkedList();
      this.#buckets[property].append(key, value);
    } else {
      this.#buckets[property].append(key, value);
    }
    this.#size++;
  }

  // get the value based on keys
  get(key) {
    const hashKey = this.hash(key);
    if (!this.#buckets[hashKey]) return null;
    return this.#buckets[hashKey].at(key);
  }

  //returns true if it the bucket has the key otherwise returns false
  has(key) {
    const hashKey = this.hash(key);
    if (!this.#buckets[hashKey]) return false;
    return this.#buckets[hashKey].contains(key);
  }

  //remove the the node based on key
  remove(key) {
    const hashKey = this.hash(key);
    if (!this.#buckets[hashKey]) return;

    const hasRemove = this.#buckets[hashKey].removeAt(key);

    if (hasRemove) {
      this.#size--;
      return hasRemove;
    }
  }
  //return the total size of values in every bucket
  length() {
    return this.#size;
  }

  //clears the bucket and set size to 0
  clear() {
    this.#buckets = new Array(16);
    this.#size = 0;
  }

  // returns array of keys
  keys() {
    let result = [];
    const buckets = this.#buckets;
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
  // returns array of values
  values() {
    let result = [];
    const buckets = this.#buckets;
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
  // returns array of key value pairs
  entries() {
    let result = [];
    const buckets = this.#buckets;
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
const test = new HashMap(); // or HashMap() if using a factory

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
test.set("kinth", "enirique");

console.log(test.length());
