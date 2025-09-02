const http = require('http');
const port = 3900;
const hostname = '127.0.0.1'

const myServer = http.createServer((req, res) => {
    //  res.writeHead(202, {'content-type':'text/plain'});
    res.writeHead(202, {'content-type':'text/html'});
    res.write("<h1>Hello, I am your first server</h1>");
    res.write("<h1>Hello, I am your first server</h1>");
    res.end();
});

myServer.listen(port, hostname, ()=>{
    console.log(`server is running successfully at http://${hostname}:${port}`);

});