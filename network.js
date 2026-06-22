const http = require('node:http')
const server = http.createServer((req,res)=>{
    // res.writeHead(200, {'content-type': 'text/plain'})
    // res.end('hello, node.js How are you doing!\n')
    console.log('method:', req.method)
    console.log("url", req.url)
    console.log('headers:', req.headers)
    res.writeHead(200, {'content-type' : 'application/json'})
    res.end(
        JSON.stringify({
            method : req.method,
            url: req.url,
            userAgent: req.headers['user-agent'],
        })
    )
})
server.listen(3000,'127.0.0.1',()=>{
    console.log("Listening to this port")
})