
const express = require("express");

const app = express();

app.get('/courses', (req,res) =>{
    // res.status(500);
    // res.send("Courses....");
    // res.status(200).send("Success...");
    // const data = res.status(200).send({data});
    // console.log(data);
    res.sendStatus(500);
});

app.listen(2000, () =>{
    console.log("Server Started on 2000");
});