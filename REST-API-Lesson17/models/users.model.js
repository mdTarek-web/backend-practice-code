const { v4: uuidv4 } = require("uuid");
const users = [
    {
        id: uuidv4(),
        username: "Md Tarek Rahman",
        email: "lalala@gmail.com",
    },
    {
        id: uuidv4(),
        username: "Md Riazul islam",
        email: "riazulislam@gmail.com",
    },
];
module.exports = users;