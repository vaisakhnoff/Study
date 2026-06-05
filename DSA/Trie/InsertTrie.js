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

    // Optional: Check if a word exists in the Trie  
    search(word) {
        let current = this.root;
        for (let char of word) {
            if (!current.children[char]) {
                return false;
            }
            current = current.children[char];
        }
        return current.isEndOfWord;
    }


     getAllWords(){
        let node = this.root;
        const words = [];
        const dfs = (node,path) => {
            if(node.isEndOfWord) words.push(path);
            for(let char in node.children){
                dfs(node.children[char],path+char)
            }
        }
        dfs(node,"")
        return words
    }

}

// Usage
const trie = new Trie();
trie.insert("apple");
trie.insert("app");

console.log(trie.search("apple")); // true
console.log(trie.search("app"));   // true
console.log(trie.search("ap"));    // false


console.log(trie.getAllWords());
