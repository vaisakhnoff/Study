function reverse(str, start = 0, end = str.length - 1) {
    let res = str.split('');

    function helper(res, start, end) {
        if (start >= end) return res;
        [res[start], res[end]] = [res[end], res[start]];
        return helper(res, start + 1, end - 1);
    }

    return helper(res, start, end).join('');
}

console.log(reverse("mala")); // Output: "alam"





let str = 'vaisakh';

function reverses(str){
    if(str.length<=1){
        return str
    }
    return reverses(str.slice(1))+str[0]
}

console.log(reverses(str));
