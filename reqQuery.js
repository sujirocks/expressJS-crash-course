
const express = require("express");

const app = express();

app.get('/orders', (req , res) => {
    console.log(req.query);
    res.send("Order Details");
});

app.listen(5000, () => {
    console.log("Server Started: 5000....");
});