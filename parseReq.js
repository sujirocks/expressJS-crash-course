const express = require('express');
const app = express();

// 1. Middleware MUST come before routes
app.use(express.text());
app.use(express.raw());
app.use(express.json());

// 2. Routes come after
app.post('/contact', (req, res) => {
  let data = req.body; // Safe once middleware is registered
 console.log(JSON.stringify(data));
 res.send("This is contact example")
});

app.listen(4000, () => {
    console.log("Server Started....")
});