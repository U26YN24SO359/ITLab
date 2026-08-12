//2 write a node js program to demonstarte http get request and post request of student data/
//step1 import http module
const http=require("http");
//step2 create server using createServer() function of http
const server=http.createServer((req,resp)=>{
    if(req.method=="GET"){
        resp.writeHead(200,{"content-type":"text/html"})
        resp.write(`<form method="post">`)
        resp.write(`Rollno<input type="text" name="rno"/><br/>`)
        resp.write(`Name<input type="text" name="name"/><br/>`)
        resp.write(`<button type="submit">Save</button>`)
        resp.write(`</form>`)
        resp.end()
    }
    else if(req.method=='POST'){
        //on date event
        let body=``;
        req.on("data",(chunks)=>{
            body=body+chunks
        })
        //on end event
        req.on("end",()=>{
            let data=new URLSearchParams(body);
            console.log(`Rollno=${data.get("rno")}`)
            console.log(`Name=${data.get("name")}`)
        })
        resp.writeHead(200,{"content-type":"text/html"})
        resp.write(`<h1>Your information has been received</h1>`)
        resp.end();
    }
})
//step3 listen client request on port number 3000
server.listen(3000,()=>{console.log("Server has benn started")})