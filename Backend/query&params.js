const express = require('express');

const app = express();




app.get("/product/:id", (req, res) => {
    const id = req.params.id;

    res.send(`Product ID is ${id}`);
});

//http://localhost:3000/product/101

app.get("/products", (req, res) => {
    const category = req.query.category;
    const price = req.query.price;

    res.json({
        category,
        price
    });
});

//http://localhost:3000/products?category=flowers&price=500