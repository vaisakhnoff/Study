const express = require('express');
const app = express();

// Define routes
// app.get('/', (req, res) => {
//   res.send('Home Page');
// });

// app.get('/about', (req, res) => {
//   res.send('About Page');
// });

// app.post('/submit', (req, res) => {
//   res.send('Form submitted');
// });

// // Start the server
// app.listen(3000, () => {
//   console.log('Server running on http://localhost:3001')
// });



//dynamic routing

app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`User ID: ${userId}`);
  });
  
 // Start the server
 app.listen(3000, () => {
  console.log('Server running on http://localhost:3001')
 });