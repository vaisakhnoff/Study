 class TrieNode {
    constructor() {
        this.children = {};     // Holds next character nodes
        this.isEndOfWord = false;  // True if word ends here
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word) {
        let current = this.root;
        for (let char of word) {
            if (!current.children[char]) {
                current.children[char] = new TrieNode();
            }
            current = current.children[char];
        }
        current.isEndOfWord = true;
    }

    

longestPrefix(word) {
        let current = this.root;
        let prefix = "";

        for (let char of word) {
            if (current.children[char]) {
                prefix += char;
                current = current.children[char];
            } else {
                break; // stop when the character is not found
            }
        }

        return prefix;
    }
    

}


const trie = new Trie();


trie.insert("app");
trie.insert("apple");
trie.insert("april");

console.log(trie.longestPrefix("application")); // 👉 "app"
console.log(trie.longestPrefix("apricot"));     // 👉 "apri"
console.log(trie.longestPrefix("banana"));      // 👉 ""