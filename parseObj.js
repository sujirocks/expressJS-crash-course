
const express = require("express");

const app = express();

app.get('/users', (req, res) =>{
    res.send("Hello World");
});

app.get("/users", (req, res) =>{
    console.log(req.params);
    res.send("User Details");
});

app.listen(8000, () =>{
    console.log("Server started on PORT: 8000");
})