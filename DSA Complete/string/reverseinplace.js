let str = "How are you ?";

let result = str.split(' ').map((value)=> value.split('').reverse().join('')).join(' ');

console.log(result);







function reverse(str){

    let arr = str.split(' ');

for(let i =0 ;i < arr.length;i++){

    let char = arr[i].split('');

    let start = 0;

    let end = char.length;

    while(start < end ){

        [char[start],char[end]] = [char[end],[char[start]]];

      arr[i] = char.join('')

      start++
        end--
    }

}
return arr.join(' ')

};

console.log(reverse(str));


