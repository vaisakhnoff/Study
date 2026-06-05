function flattenObject(obj, parent = '', result = {}) {

    for (let key in obj) {

        let newKey = parent ? parent + '.' + key : key;

        if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
            flattenObject(obj[key], newKey, result);
        } else {
            result[newKey] = obj[key];
        }
    }

    return result;
}

// Test
let output = flattenObject(obj);
console.log(output);