// ES5 : 
const express = require("express");
const mongoose = require("mongoose");

const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/demo").then(()=>{
    console.log("DB Connected Successfully");
}).catch(()=>{
    console.log("DB Connection Error");
});


const studentSchema = mongoose.Schema({
                        firstname : String,
                        lastname : String,
                        age : Number
                    });

const facultySchema = mongoose.Schema({
                        firstname : String,
                        lastname : String,
                        age : Number,
                        role : String
                    });

mongoose.model("student",studentSchema);
mongoose.model("faculty",facultySchema);

app.get("/",(request,response)=>{
    response.send("This our Home Page");
});

app.listen(3000);