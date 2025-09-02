const express = require("express");
const app = express();
const PORT = 3001;
const bodyParser =require("body-parser");

app.use(bodyParser.urlencoded());
app.use(bodyParser.json());

app.get("/register", (req, res) =>{
   res.sendFile(__dirname + "/index.html");
});
 app.post("/register", (req, res) => {
    const fullName = req.body.fullName;
    const age = req.body.age;
   res.send(`<h2>Your are name is ${fullName} and age is ${age}</h2>`);
});

// app.post("/user", (req, res) => {
//     const name = req.body.name;
//     const age = req.body.age;
//     res.send(`welcome ${name}, you are ${age}.`)
// });

// app.get("/", (req, res) =>{
//     const id = req.header("id");
//     const name = req.header("name");
//     res.send(`<h1>Student id is : ${id}, age is : ${name}</h1>`);
// });

// app.get("/userId/:id/userAge/:age", (req, res) =>{
//     const id = req.params.id;
//     const age = req.params.age;
//     res.send(`<h1>Student id is : ${id}, age is : ${age}</h1>`);
// });

// app.get("/", (req, res) =>{
//     const id = req.query.id;
//     const name = req.query.name;
//     res.send(`<h1>Student name is : ${name}, id is : ${id}</h1>`);
// });

app.listen(PORT, () =>{
    console.log(`Server is running at http://localhost:${PORT}`);
});