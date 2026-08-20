//*Lab6:Write express js program to manage dept information*/
const express=require("express")
const app=express()
const path=require("path")
app.use(express.urlencoded({extends:false}))
app.get("/dept",(req,resp)=>{
    resp.sendFile(path.join(__dirname,'','dept.html'))
})
app.post("/dept",(req,resp)=>{
    resp.send("<h1>Your information is recevied")
    console.log(req.body)
})
app.listen(3000,()=>{console.log("Server has been started")})