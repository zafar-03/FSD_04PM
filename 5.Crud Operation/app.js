const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/demo").then(() => {
    console.log("DB Connected Successfully");
}).catch(() => {
    console.log("DB Connection Error");
});

const studentSchema = mongoose.Schema({
    firstname: String,
    lastname: String,
    age: Number
});


const student = mongoose.model("student", studentSchema);

// How to Retirive  Home Page
// http://localhost:3000/home   : API 
app.get("/home",(request,response)=>{
    // response.send("Home Page");

    response.json({
        msg : "This is Our First Home Page."
    });
});


// 1. Read Data (GET)
// ========================================================================
//a. How to Retirive all Students Data
// http://localhost:3000/students-info
app.get("/students-info", async (request, response) => {
    const students = await student.find();
    response.json({
        msg: "Students Info",
        data: students
    });
});
//b. How to Retirive specific Student Data
// http://localhost:3000/single-student-info
app.get("/single-student-info", async (request, response) => {
    const studentinfo = await student.findOne({ firstname: request.body.firstname });

    if (!studentinfo) {
        return response.json({
            msg: "Student Doesn't Exist"
        });
    }

    response.json({
        msg: "Student Info",
        student: studentinfo
    });
})
// ========================================================================

// 2. Create/add New Data (POST):
// http://localhost:3000/add-student
app.post("/add-student",async (request,response)=>{
    const studentdata = await student.create(request.body);
    response.json({
        msg: "Student Added Successfully",
        student: studentdata
    });
});
// =========================================================================
// 3. Update Data : (PUT)
// http://localhost:3000/update-student
app.put("/update-student",async (request,response)=>{
    const updatestudent = await student.findByIdAndUpdate(request.body.id,request.body.newdata);
    response.json({
        msg: "Student Updated Successfully",
        student: updatestudent
    });
});


// =========================================================================
// // 4. Delete Data : (DELETE)
// http://localhost:3000/remove-student
app.delete("/remove-student",async (request,response)=>{
    const deletestudent = await student.findByIdAndDelete(request.body.id);
    response.json({
        msg: "Student Deleted Successfully",
        student: deletestudent
    });
});



app.listen(3000);