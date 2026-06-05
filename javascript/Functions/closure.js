function multiply(factor) {
    return function (num) {
        return num * factor;
    };
}

const double = multiply(2);
const triple = multiply(3);

console.log(double(4)); // Logs: 8
console.log(triple(4)); // Logs: 12


function multiplies (factor){
    return function (num){
        return factor*num
    }
}

const d = multiplies(2);

console.log(d(5));
