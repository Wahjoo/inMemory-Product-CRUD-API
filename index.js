//import express from 'express'; //node module are in commonjs format but we are using es6 module so we have to use import statement instead of require statement
const express = require('express'); //importing the express module using require statement

const app = express(); //create an instance of express/ server installation
app.use(express.json()); //middleware to parse the incoming request body in json format and make it available in req.body

let products = [];

//Get all products
app.get('/', (req, res) => {
  res.send('Welcome to the Product API');
});

app.post('/products', (req, res) => {
const { name, price, size } = req.body;

if (!name || !price || !size) {
  return res.status(400).send("All fields are required");}

const product = {name, price, size};

products.push(product);

res.status(201).send("Product Created Successfully");

});

app.get('/all_products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const product = products.find(s => s.id === id);
  if (!product) {
    return res.status(404).json({ message: "Product not found"});
  }
  res.json(product);
});

app.put('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const product = products.find(s => s.id === id);

  if (!product) {
    return res.status(404).json({message: "Product not found"})
  }

  const { name, price, size } = req.body;
  if (name) product.name = name;
  if (price) product.price = price;
  if (size) product.size = size;

  res.json({
    message: "Product updated",
    data: product
  });
});

app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const index = products.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({message: "Product not found"})
  }

  const deletedProduct = products.splice(index, 1);

  res.json({
    message: "Product deleted",
    data: deletedProduct
  })
});

app.listen(8080, () => {
  console.log('Server is running properly')
})