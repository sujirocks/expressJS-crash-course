const express = require("express");

const app = express();

const admin = express.Router();
const student = express.Router();

app.use('/admin', admin);
app.use('/student', student);

admin.get('/home', (req, res) => {
    console.log('-----Admin Details-----');
    console.log(req.baseUrl);
    console.log(req.path);
    console.log(req.originalUrl);
    res.send("Admin HOME Route...");
});

student.get('/home', (req, res) => {
        console.log('-----Student Details-----');
    console.log(req.baseUrl);
    console.log(req.path);
    console.log(req.originalUrl);
    res.send("studemt HOME Route...");
});

app.get('/home', (req,res)=>{
    console.log('-----HOME Details-----');
    console.log(req.baseUrl);
    console.log(req.path);
    console.log(req.originalUrl);
    res.send("Home Route...");
})


app.listen(1500, () => {
    console.log("Server Started at 1500");
})