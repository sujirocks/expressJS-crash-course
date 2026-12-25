const express = require("express");

const app = express();

app.get('/', (req,res) =>{
    res.send('this is new home page with nodemon');
});

app.get('/example', (req,res,next) =>{
    res.send('this is new example page with GET Method.');
});

app.post('/example', (req,res,next) =>{
    res.send('this is new example page with POST Method.');
});

app.put('/example', (req,res,next) =>{
    res.send('this is new example page with PUT Method.');
});

app.patch('/example', (req,res,next) =>{
    res.send('this is new example page with PATCH Method.');
});

app.delete('/example', (req,res,next) =>{
    res.send('this is new example page with DELETE Method.');
});

app.listen(3000, () =>{
    console.log("Server running on port 3000")
})