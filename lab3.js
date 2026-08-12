//*3.Write a Nodejs program to demonstarte http request using json for contact detailed
const http=require("http")
const server=http.createServer((req,resp)=>{
    if(req.method=="POST"){
        let body=``
        req.on("data",(chunk)=>{
            body=body+chunk
        })
        req.on("end",()=>{
            let data=JSON.parse(body)
            console.log(data)
            resp.writeHead(200,{"content-type":"text/html"})
            resp.write(`<h1>Your information has been recevied</h1>`)
            resp.end()
        })
    }
})
server.listen(3000,()=>{console.log("server has been started")})