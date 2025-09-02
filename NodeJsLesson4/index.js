const fs = require('fs');

// fs module-managing files

fs.exists('demo2.txt', (result) => {
    if(result){
      console.log("found");
    }else{
        console.log("not found");
    }
});

// fs.unlink('demo2.txt', (err) => {
//     if(err){
//       console.log(err);
//     }else{
//         console.log("successful");
//     }
// });

// fs.rename('demo1.txt', 'demo2.txt', (err) => {
//     if(err){
//       console.log(err);
//     }else{
//         console.log("successful");
//     }
// });

// fs.readFile('demo1.txt', 'utf-8', (err, data) => {
//     if(err){
//       console.log(err);
//     }else{
//         console.log(data);
//     }
// })

// fs.writeFile('demo1.txt', "This is simple text", (err) => {
//     if(err){
//       console.log(err);
//     }else{
//         console.log("successful");
//     }
// })

// fs.appendFile('demo1.txt', " My name is Anisul Islam , I am 30 year old", (err) => {
//     if(err){
//       console.log(err);
//     }else{
//         console.log("successful");
//     }
// })

