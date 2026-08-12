const http=require("http");
const fs=require("fs");
const server=http.createServer((req,resp)=>{
    if(req.method=="GET" && req.url=="/"){
        fs.readFile("index.html",(err,data)=>{
            if(err){
                resp.write("Error in file");
            }
            else{
                resp.writeHead(200,{"content-type":"text/html"});
                resp.write(data);
                resp.end();
            }
        })
    }
    
    if(req.method=="GET" && req.url=="/about"){
        fs.readFile("about.html",(err,data)=>{
            if(err){
                resp.write("Error in file");
            }
            else{
                resp.writeHead(200,{"content-type":"text/html"});
                resp.write(data);
                resp.end();
            }
        })
    }
    
    if(req.method=="GET" && req.url=="/course"){
        fs.readFile("course.html",(err,data)=>{
            if(err){    
            resp.write("Error in file");
            }
            else{
                resp.writeHead(200,{"content-type":"text/html"});
                resp.write(data);
                resp.end();
            }
        }
        
    )}
    if(req.method=="GET" && req.url=="/contect"){
        fs.readFile("contect.html",(err,data)=>{
            if(err){
                resp.write("Error in file");
            }
            else{
                resp.writeHead(200,{"content-type":"text/html"});
                resp.write(data);
                resp.end();
            }
        })
    }
})
server.listen(3000,()=>{console.log("Server is started")})