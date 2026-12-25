// Types of middleware:
// 1) App Level
// 2) Route Level
// 3) Error Handling
// 4) Built-in
// 5) Third-party

// In Express.js, middleware is a function that runs in the middle—after the server receives a request and before it sends back a response.

const express = require("express");

const app = express();
// app.use(express.json()); //built-in middleware

const mw1 = (req,res,next) => {
    console.log(`${req.method} ${req.path}`)
    next(); //it's imp to go further next step otherwise it will hang in between server request after and before res back to server
}

const mw2 = (req, res, next) => {
    throw new Error("Error Occured in Middleware 2");
}

app.use(mw1);
app.use(mw2);

// route level middleware can add mw1 instead of (req,res) inside app.get

app.get('/practicals', (req,res) =>{
    res.send("You Passed the middleware 1");
});

app.listen(4500, () =>{
    console.log("Server Started on 4500");
});

const errorMw2 = (err, req, res, next) =>{
    console.log(`Error occurred ${err}`);
    res.status(500).send("Error in Middleware 2 established");
}

app.use(errorMw2);

// If you forget next() and don't send a response (res.send(...)), the request will hang and time out.