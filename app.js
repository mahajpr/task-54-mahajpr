const express  = require("express");

const mongoose = require("mongoose");

const Student = require("./student");

const app = express();

const PORT = 3000;

app.use(express.json());

mongoose

.connect("mongodb://127.0.0.1:27107/studentschema")

.then(()=>{
    console.log("mongoDb is connected");
})

.catch((err)=>{
    console.log(err);
});


app.post("/student" , async (request , response)=>{

    try{
        const student = new Student(request.body);

        await student.save();

        response.status(201).json(student);
    }

    catch(err){
        response.status(500).json({
           
            message:err.message
        });
      
    }
});

app.listen(PORT , ()=>{
    console.log(`server is running on http://localhost:${PORT}`);
});