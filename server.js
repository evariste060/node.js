const express = require('express')
const fs = require('fs')
const app = express()
app.use(express.json())
function getStudents(){
    const data = fs.readFileSync("students.json", "utf-8");
    return JSON.parse(data)
}
function saveStudents(students){
    fs.writeFileSync(
        "students.json", JSON.stringify(students, null, 2)
    )
}
const id = 0
app.get('/', (req,res)=>{
    res.send('<h1>Hello, Express!</h1>');
})
//Get all students
app.get('/student', (req,res)=>{
    const students = getStudents();
    res.json(students)
})
//get Students by Id
app.get('/student/:id', (req, res)=>{
    const students = getStudents();
    const student = students.find(s=> s.id === Number(req.params.id))
    if(!student) {
        return res.status(404).json({message: "Student not found"})
    }
    res.json(student)
})
app.post("/student", (req, res)=>{
    const students = getStudents()
    const newStudent = {id: students.length>0? students[students.length-1].id +1 : 1,
         name: req.body.name}
    students.push(newStudent)
    saveStudents(students)
    res.status(201).json(newStudent)
})
app.put("/student/:id", (req,res)=>{
    const students = getStudents()
    const student = students.find(s => s.id=== Number(req.params.id))
    if(!student){
        return res.status(404).json({message:"Student not found"})
    }
    student.name = req.body.name
    saveStudents(students)
    res.json(student)
})
app.delete("/student/:id", (req,res)=>{
    const students = getStudents()
    const studenExists = students.find(s=>s.id === Number(req.params.id))
    if(!studenExists){
        return res.status(404).json({message:"Student does not exist"})
    }
    const filteredStudents = students.filter(s=> s.id !== Number(req.params.id))
    saveStudents(filteredStudents)
    res.json({message:"student deleted"})

})
app.listen(3000, ()=>{
    console.log('listen on http://localhost: 3000')
})