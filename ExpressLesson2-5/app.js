const express = require("express");
const app = express();
const userRouter = require("./routes/users.route");

app.use("/api/user/", userRouter);

app.use("/register", (req, res) => {
    res.statusCode = 200;
    res.sendFile(__dirname+"/views/register.html");
    // res.status(200).json({
    //     message: "I am register page",
    //     statusCode: 200,
    // });
    // res.redirect("/login");
});
app.get("/login", (req, res) => {
    //  res.cookie("name", "Md Tarek Rahman");
    //  res.cookie("age", "20");
    res.clearCookie("name");
    res.append("id", "012335");
    res.end();
    // res.send("hi I am login page");
});

app.use("/", (req, res) =>{
    res.statusCode = 200;
    res.sendFile(__dirname+"/views/index.html");
});

app.use((req, res) => {
    res.send("<h1>404 ! Not a valid url</h1>");
});


// // create
// app.post("/", (req, res) =>{
//   res.send("I am post request at home route");
//   res.end();
// });
// //update
// app.put("/", (req, res) =>{
//   res.send("I am put request at home route");
//   res.end();
// });
// //delete
// app.delete("/", (req, res) =>{
//   res.send("I am delete request at home route");
//   res.end();
// });


module.exports = app;