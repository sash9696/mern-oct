// console.log(globalThis.process)

// console.log(process.platform)
// console.log(process.version)

// console.log(process.arch)

// console.log(process.cwd)

// console.log(process.pid)

// console.log('Process Id: ', process.pid)

// setInterval(() => {
//     console.log('Running')
// }, 2000)

// process.nectTick()
//node js provides additional scheduling mechanism

// console.log('Start')

// process.nextTick(() => {
//     console.log('Next tick')
// })

// console.log('End')

// console.log('Start')

// setTimeout(() => {
//     console.log('timeout')
// }, 0)

// Promise.resolve().then(() => {
//     console.log('Promise')
// })

// process.nextTick(() => {
//     console.log('Next tick')
// })

// console.log('End')

// setImmediate()

// console.log('Start')

// setTimeout(() => {
//     console.log('Timeout')
// }, 0)

// setImmediate(() => {
//     console.log('Immediate')
// })

// console.log('End')

// const fs = require("node:fs");

// fs.readFile("a.txt", (data) => {
//   setTimeout(() => {
//     console.log("Timeout");
//   }, 0);

//   setImmediate(() => {
//     console.log("Immediate");
//   });
// });

// Node js in built modules

// common js
// const os = require("node:os")

// ES modules
// import os from 'node:os'

//this can be skipped node:

// const os = require("node:os")

// console.log(os.platform())
// console.log(os.arch())

// console.log(os.type())

// console.log(os.release())

// console.log(os.hostname())

// console.log(os.cpus)

// console.log(os.totalmem())

// console.log(os.freemem())

// const path = require("node:path")

// console.log(__dirname)
// console.log(__filename)
// console.log(process.cwd())

// console.log(path.join("data", "users", "index.json"))

// fs

// 3 ways
// synchronous -> fs.readFileSync()
// Callback based -> fs.readFile()
//Promise based -> fs.promises.readFile()

// const fs = require("node:fs")
// const path = require("node:path")

// const filePath= path.join(__dirname, "a.txt");

// console.log("Start")

// const data = fs.readFileSync(filePath, "utf8")

// console.log(data)

// console.log("End")

// const fs = require("node:fs")
// const path = require("node:path")

// const filePath= path.join(__dirname, "a.txt");

// console.log("Start")

// fs.readFile(filePath, "utf8", (err, data) => {
//     if(err){
//         console.log(err)
//         return;
//     }
//     console.log(data)
// })

// console.log("End")

// const fs = require("node:fs/promises")
// const path = require("node:path")

// // const filePath= path.join(__dirname, "a.txt");

// console.log("Start")

// fs.readFile(filePath, "utf8")
//     .then(data => console.log(data))
//     .catch(err => console.log(err))

// async function readFileData(){

//     try {
//         const filePath= path.join(__dirname, "a.txt");
//         const data = await fs.readFile(filePath, 'utf8')

//         console.log(data)
//     } catch (error) {
//         console.log(error)
//     }
// }

// async function writeFileData(){

//     await fs.writeFile("output.txt", "Hello")
// }

// readFileData()

// writeFileData()

// console.log("End")

// http

// const http = require("node:http")

// const server = http.createServer((req, res) => {
//     console.log({req, res})
//     res.end("Hello World")
// })

// server.listen(3000, ()=> {
//     console.log('Server running on port 3000')
// })

const http = require("node:http");

const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Peter" },
];

const server = http.createServer((req, res) => {
//   res.statusCode = 200;

//   res.setHeader("Content-Type", "application/json");

//   res.end(JSON.stringify(users));

  if (req.url === "/users" && req.method === "GET") {
    res.end("Returning users");
  } else if (req.url === "/users" && req.method === "POST") {
    res.end("Creatign user");
  } else {
    res.statusCode = 404;
    res.end("Not found");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
