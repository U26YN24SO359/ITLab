//Lab7:Write an express js to develope REST API on employee records to perform CRUD operation*//
let employee=[
    {id:1,name:'laxmi','dept':'cs','salary':45000},
    {id:2,name:'Teja','dept':'account','salary':34000},
    {id:3,name:'Megha','dept':'business','salary':56000},
]
const express=require("express")
const app=express()
app.use(express.json())
app.get("/employee",(req,resp)=>{
    resp.json(employee)
})
app.get("/employee/:id",(req,resp)=>{
    let eid=req.params.id
    let e=employee.find((e)=>{return e.id==eid})
    if(e){
        resp.json(e)
    }else{
        resp.status(404).json({"message":"employee record not found"})
    }
})
app.post("/employee",(req,resp)=>{
    let id=req.body.id
    let name=req.body.name
    let dept=req.body.dept
    let salary=req.body.salary
    let e={id:id,name:name,dept:dept,salary:salary}
    employee.push(e)
    resp.status(201).json({"message":"employee record is inserted","student":e})
})
app.put("/employee/:id",(req,resp)=>{
    let sid=req.params.id
    let name=req.body.name
    let dept=req.body.dept
    let salary=req.body.salary
    let e={id:sid,name:name,dept:dept,salary:salary}
    let index=employee.findIndex((e)=>{return e.id==eid})
    if(index!=-1){
        employee[index]=e
        resp.json({"message":"employee record updated","employee":e})
    }else{
        resp.status(404).json({"message":"employee record not found"})
    }
})
app.delete("/employee/:id",(req,resp)=>{
    let eid=req.params.id
    let e=employee.find((e)=>{return e.id==eid})
    if(e){
        employee=employee.filter((e)=>{return e.id!=eid})
        resp.json({"message":"employee record deleted"})
    }else{
        resp.status(404).json({"message":"employee record not found"})
    }
})
app.listen(3000,()=>{console.log("server has been started")})
