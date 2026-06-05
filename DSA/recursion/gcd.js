function gcd(a,b){
    if(b == 0) return a;
    return gcd(b, a%b);
}

console.log(gcd(48,12));
console.log(gcd(18,48));

//The GCD of two numbers is the largest number
//  that divides both numbers without leaving a remainder.