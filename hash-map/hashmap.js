import { LinkedList } from "./linked-list.js";

export class HashMap {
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
  #resizeIfNeeded() {
    const oldBucket = this.#buckets;
    const calculateLoad = this.#size / this.#capacity;
    // console.log(calculateLoad);
    if (calculateLoad < this.#load) return;

    this.#size = 0;
    this.#capacity *= 2;
    this.#buckets = new Array(this.#capacity);

    for (let data of oldBucket) {
      if (!data) continue;
      let current = data.head();

      while (current) {
        this.set(current.key, current.value);
        current = current.nextNode;
      }
    }
  }

  //adds key value pair to bucket
  set(key, value = 0) {
    this.#resizeIfNeeded();

    const index = this.hash(key);

    if (!this.#buckets[index]) {
      this.#buckets[index] = new LinkedList();
      this.#buckets[index].append(key, value);
      this.#size++;
      return;
    }

    let current = this.#buckets[index].head();
    while (current) {
      if (current.key === key) {
        current.value = value; // overwrite
        return;
      }
      current = current.nextNode;
    }
    this.#buckets[index].append(key, value);
    this.#size++;
  }

  // get the value based on keys
  get(key) {
    const hashKey = this.hash(key);
    if (!this.#buckets[hashKey]) return null;
    const node = this.#buckets[hashKey].at(key);
    return node ? node.value : null;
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
    this.#capacity = 16;
    this.#buckets = new Array(this.#capacity);
    this.#size = 0;
  }
  // returns array of keys
  keys() {
    let result = [];
    const buckets = this.#buckets;
    for (const items of buckets) {
      if (!items) continue;
      let current = items.head();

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
      let current = items.head();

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
      let current = items.head();

      while (current) {
        result.push([current.key, current.value]);
        current = current.nextNode;
      }
    }
    return result;
  }
}
