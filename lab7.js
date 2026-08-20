//Lab7:Write an express js to develope REST API on student records to perform CRUD operation*//
let student=[
    {id:1,name:'laxmi',course:'BCA'},
    {id:2,name:'Teja',course:'BBA'}
]
const express=require("express")
const app=express()
app.use(express.json())
app.get("/student",(req,resp)=>{
    resp.json(student)
})
app.get("/student/:id",(req,resp)=>{
    let sid=req.params.id
    let s=student.find((s)=>{return s.id==sid})
    if(s){
        resp.json(s)
    }else{
        resp.status(404).json({"message":"Student record not found"})
    }
})
app.post("/student",(req,resp)=>{
    let id=req.body.id
    let name=req.body.name
    let course=req.body.course
    let s={id:id,name:name,course:course}
    student.push(s)
    resp.status(201).json({"message":"Student record is inserted","student":s})
})
app.put("/student/:id",(req,resp)=>{
    let sid=req.params.id
    let name=req.body.name
    let course=req.body.course
    let s={id:sid,name:name,course:course}
    let index=student.findIndex((s)=>{return s.id==sid})
    if(index!=-1){
        student[index]=s
        resp.json({"message":"Student record updated","student":s})
    }else{
        resp.status(404).json({"message":"Student record not found"})
    }
})
app.delete("/student/:id",(req,resp)=>{
    let sid=req.params.id
    let s=student.find((s)=>{return s.id==sid})
    if(s){
        student=student.filter((s)=>{return s.id!=sid})
        resp.json({"message":"Student record deleted"})
    }else{
        resp.status(404).json({"message":"Student record not found"})
    }
})
app.listen(3000,()=>{console.log("server has been started")})
