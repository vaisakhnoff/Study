let str = "I am learning JavaScript programming";

let words = str.split(' ');

// remove duplicates (optional but good practice)
words = [...new Set(words)];

let first = '';
let second = '';

for (let word of words) {
    if (word.length > first.length) {
        second = first;
        first = word;
    } else if (word.length > second.length && word !== first) {
        second = word;
    }
}

console.log(second); // JavaScript