
const express = require("express");

const app = express();

const mw1 = (req,res,next) =>{
    throw new Error("XYZ not found");
    console.log(XYZ);
}

app.use(mw1);

const errMw1 = (error, req, res, next) =>{
    console.log(`Custom Error handling: ${error.message}`);
    res.status(404).send("Error 404 found");
    // next(error.stack); // It's very much imp for act as middleware for custom and built in error further process otherwise we may not get error and proces hang in between req and res
}

app.use(errMw1);

app.get('/matches', (req,res,next) => {
    console.log("You surpassed from middleware 1");
    res.status(200).send("You surpassed compleley.")
});

app.listen(4200, () =>{
    console.log("Server Started on 4200");
}); 