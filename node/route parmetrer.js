const express = require('express');
const app = express();





//    //dynamic routing
// app.get('/:id/:id2',(req,res)=>{
//    const id = req.params.id;
//    const id2 = req.params.id2;

//    res.send(`id is ${id} and id2 is ${id2}`)
// })
//  // Start the server
//  app.listen(3000, () => {
//   console.log('Server running on http://localhost:3000')
//  });





app.get('/user/:id',(req,res)=>{
  const id = req.params.id;

  app.send(~)
}).listen(3000,()=>{
   console.log("server");
   
})