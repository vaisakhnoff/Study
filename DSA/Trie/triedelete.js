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
    
    
delete(word) {
    const deleteHelper = (node, word, depth) => {
        if (!node) return false;

        if (depth === word.length) {
            if (!node.endofWord) return false;  // Word doesn't exist
            node.endofWord = false;

            // If node has no children, we can delete this node
            return Object.keys(node.children).length === 0;
        }

        const char = word[depth];
        const shouldDeleteChild = deleteHelper(node.children[char], word, depth + 1);

        if (shouldDeleteChild) {
            delete node.children[char];

            // If current node is not end of another word and has no other children, delete it too
            return !node.endofWord && Object.keys(node.children).length === 0;
        }

        return false;
    };

    deleteHelper(this.root, word, 0);
}

    

}


const trie = new Trie();


trie.insert("app");
trie.insert("apple");
trie.insert("april");
