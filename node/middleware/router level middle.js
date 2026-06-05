// const express = require('express');

// const app = express();

// const router = express.Router();


// function middle(req,res,next){
//     console.log(`req.method`);
//     next()
// }

// app.get('/',middle,(req,res)=>{
//     res.send("router chaining")
// })

// app.use('/',router);

// app.listen(3500,()=>{
//     console.log("server");
    

    
// })

const express = require('express');
const app = express();
const router = express.Router();


 function logRequestDetails  (req, res, next) {
    console.log(`Request Method: ${req.method}, Request URL: ${req.url}`);
    next(); // Pass control to the next middleware or route handler
};


router.get('/user', logRequestDetails, (req, res) => {
    res.send('User route with logging');
});

app.use('/', router);

app.listen(3001, () => {
    console.log('Server running on http://localhost:3001');
});

