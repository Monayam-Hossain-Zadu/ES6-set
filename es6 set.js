var mySet = new Set();

mySet.add('key1');
mySet.add('key2');
mySet.add('key3');
mySet.add("key4");
mySet.add("key5");
mySet.add("key6");

console.log(mySet);

console.log(mySet.has('key2'));

console.log(mySet.size);

mySet.delete('key3');
console.log(mySet);

console.log(mySet.keys());
console.log(mySet.values());
console.log(mySet.entries());

console.log("Loop Through Set");

for (let key of mySet) {
    console.log(key);
}

mySet.clear();
console.log(mySet);