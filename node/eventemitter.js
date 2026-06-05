
const emitter = require('events');
const myemiter = new emitter();


myemiter.on('greet',()=>{
    console.log("hi all");
    
})

myemiter.emit('greet')


