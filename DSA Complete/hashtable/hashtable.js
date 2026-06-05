

class hashTable{
    constructor(size) {
         this.table = new Array(size);
         this.size = size;
    }

    hash(key){
        let keystr = key.toString();
         let total = 0
        for(let char of keystr){
            total+= char.charCodeAt();
        }
        return total % this.size
    }


      set(value,key){
        let index = this.hash(key);

        this.table[index] = value;
      }

      get(key){


        let index = this.hash(key);
        
        return this.table[index];

      }

      remove(key){


        let index = this.hash(key);
        
         this.table[index] = undefined; ;

      }

      display(){
        for(let i = 0;i<this.size;i++){
            if(this.table[i]){
                console.log(i,this.table[i])
            }
        }
    }

}

const ht = new hashTable(10);
ht.set("names","Vaisakh")
ht.set("ages","22")
ht.set(2,"address")
ht.display()