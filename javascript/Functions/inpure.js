let counter = 0;

function increment() {
    counter++; // Modifies external state
    return counter;
}

console.log(increment()); // Output depends on external `counter`
console.log(increment()); // Output changes because `counter` changes
