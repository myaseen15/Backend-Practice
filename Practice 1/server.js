// const http = require('http');

// const server = http.createServer((req, res)=>{
//   res.end("I am server")
//   })


// server.listen('3000', ()=>{
//   console.log("server is running on port 3000");
// })


const express = require('express');

const app = express();

app.use(express.json())

const port = 3000;

app.get('/', (req, res)=>{
  res.send("this is a server")
})

app.post('/create', (req, res )=>{
  let body = req.body
  // res.send("user created succesfully")
  res.send(body)
  console.log(body);

})

app.listen(port, ()=>{
  console.log(`server is running on port ${port}`);
} )