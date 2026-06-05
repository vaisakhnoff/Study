

const express = require('express');

const app = express();

app.use(express.json())

app.get('/products', async (req,res)=>{


    try {

        const data =  await fetch(`https://dummyjson.com/products/`)
        
         const file = await data.json();
       
            const titles = file.products.map(
            (product) => product.title
        )

        res.json(titles)
         
        }

        
         
          
     catch (error) {
        console.log(error);
        
    }


  
})


app.listen(3002,()=>{
    console.log("server running");
    
})