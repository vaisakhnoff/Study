class hashTable{
    constructor(size){
        this.table = new Array(size);
        this.size = size;
    }
    hash(key){
        let total = 0;
        let strKey = key.toString();
        for(let char of strKey){
            total += char.charCodeAt(0);
        }
        return total % this.size;
    }
    set(key,value){
        let index = this.hash(key);
        if(!this.table[index]){
            this.table[index] = []
        }
        for(let pair of this.table[index]){
            if(pair[0] === key){
                pair[1] = value;
                
                return
            }
        }
        this.table[index].push([key,value]);
    }
    get(key){
        let index = this.hash(key);
        let bucket = this.table[index];
        if(bucket){
            for(let pair of bucket){
                if(pair[0] == key){
                    return pair[1]
                }
            }
        }
        return undefined;
    }
    remove(key){
        let index = this.hash(key);
        let bucket = this.table[index];
        if(bucket){
            for(let i =0;i<bucket.length;i++){
                if(bucket[i][0] == key){
                    bucket.splice(i,1);
                    return true;
                }
            }
        }
        return false;
    }
    display(){
        for(let i =0;i<this.size;i++){
            if(this.table[i]){
                console.log(i,this.table[i])
            }
        }
    }
}

const ht = new hashTable(10);
ht.set("name","Vaisakh");
ht.set("name","Vivek");
ht.set("mena","Vivek");
ht.set("age",22);
ht.display()
console.log(ht.get("mena"))
ht.remove("mena");
ht.display()