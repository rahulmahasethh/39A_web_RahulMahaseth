import express from "express";

const app = express();
const PORT = 8000;


app.get("/", (req, res) => {
  res.send("backend says hello");
});

const students = [
    {id: 1, name: "Rahul",course: "Computing"},
    {id: 1, name: "Rohan",course: "Computing"},
    {id: 1, name: "Alina",course: "Computing"},
    {id: 1, name: "Roohi",course: "Computing"},
];
app.get("/api/students",(req,res)=>{
    res.json(students);
});



app.get("/api/health",(req,res)=>{
    res.json({
        status:"ok",
        message:"Server is healthy"
    });
});

app.get("/api/about",(req,res)=>{  
    res.json({
        project:"class",
        varsion:"v1.1.0"
    })  
})

app.listen((PORT),()=>{
    console.log(`server started on port ${PORT}`);
});