function permutation(str,prefix="",result=[]){
    if(str.length === 0){
        result.push(prefix)
        return 
    }
    for(let i=0;i<str.length;i++){
        let newStr = str.slice(0,i) + str.slice(i+1);
        permutation(newStr,prefix+str[i],result);
    }
    return result;
}
console.log(permutation("abc"))
console.log(permutation("a"));
console.log(permutation(""));