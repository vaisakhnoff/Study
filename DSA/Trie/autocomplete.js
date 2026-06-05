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

    
    autocomplete(prefix){
        let node = this.root;
        
        for(let char of prefix){
            if(!node.children[char]) return [];
            node = node.children[char];
        }
        const result = [];

        const dfs = (currentNode,path) => {
            if(currentNode.isEndOfWord) result.push(prefix + path);
            for(let char in currentNode.children){
                dfs(currentNode.children[char],path + char)
            }
        }
        dfs(node,"");
        return result;
    }

        startWith(prefix){
        let node = this.root;
        for(let char of prefix){
            if(!node.children[char]) return false;
            node = node.children[char];
        }
        return true
    }

}


const trie = new Trie();


trie.insert("apple");
trie.insert("app");
trie.insert("apply");
trie.insert("apt");
trie.insert("banana");

console.log(trie.autocomplete("ap")); 
console.log(trie.autocomplete("ban")); 
console.log(trie.autocomplete("cat"));
console.log(trie.autocomplete("appl"));
console.log(trie.startWith("a"));