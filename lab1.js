//step1 create http module
const http=require("http");
//step2 create server using createServer function of http module
const server=http.createServer((req,resp)=>{
    //create response header
    resp.writeHead(200,{"content-type":"text/html"})
    //step5 write information of college using write() function
    resp.write(`<h1>BLDEA's Commerce BHS Arts & TGP Science College</h1>`);
    resp.write(`<h2>Started year 1963</h2>`);
    resp.write(`<h3>Located in Jamkhandi</h3>`);
    //step6 end the response using end() function
    resp.end();
})
//step3 listen the client request on port number 3000
server.listen(3000,()=>{console.log("server has been started")})