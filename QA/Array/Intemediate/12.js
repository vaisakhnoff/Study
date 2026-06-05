//find unique values / 


let arr = [1,2,3,4,3,25,6,5,3,8,9];


function findUnique(arr) {
    const count = {};

    for (let v of arr) {
        count[v] = (count[v] || 0) + 1;
    }

    return Object.keys(count)
        .filter(key => count[key] === 1)
        .map(Number);
}

console.log(findUnique([1,2,3,4,5,3,2,6])); 


////

function findUnique(arr) {
    return arr.filter((item, index) =>
        arr.indexOf(item) === index && arr.lastIndexOf(item) === index
    );
}

console.log(findUnique([1,2,3,4,5,3,2,6]));
// [1, 4, 5, 6]


//////
function findUnique(arr) {
    const map = new Map();

    for (let v of arr) {
        map.set(v, (map.get(v) || 0) + 1);
    }

    const result = [];
    for (let [key, value] of map) {
        if (value === 1) result.push(key);
    }

    return result;
}

console.log(findUnique([1,2,3,4,5,3,2,6]));
// [1, 4, 5, 6]
