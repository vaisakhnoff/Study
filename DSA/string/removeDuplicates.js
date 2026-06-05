let str = "programming";

let result = '';
let seen = new Set();

for (let ch of str) {
    if (!seen.has(ch)) {
        seen.add(ch);
        result += ch;
    }
}

console.log(result); // progamin