let str = 'am4l';

function extract(str){
    let ele  = str.split('');
    let result = []
    for(let value of ele){
        if(!isNaN(value)){
            result.push(Number(value))
        }
    }
    return result
}

console.log(extract(str))