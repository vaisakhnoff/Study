let map = new Map();
map.set('key1', 'value1');
map.set('key2', 'value2');

console.log(map.get('key1')); // 'value1'
map.delete('key1');
console.log(map.has('key1')); // false
