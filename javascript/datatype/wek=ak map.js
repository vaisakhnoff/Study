let weakMap = new WeakMap();
let obj = {};

weakMap.set(obj, 'Some value');
console.log(weakMap.get(obj)); // 'Some value'

// If obj is no longer referenced, it will be garbage collected
obj = null;
// Now weakMap no longer holds the key-value pair
