import express from "express"
import multer from "multer"
import {connect} from "./db/config"
import { setup } from "./middleware/cors"
import User from "./routes/User"
const app=express()
app.use(express.json())
app.use(setup)
app.get("/",(req,res)=>{
    res.send("hello world")

})

app.use("/api",User)
// configuration for file storage 

// api for storing file
app.post("/file",(req,res)=>{
    res.send("file uploads here")

})
// api for uploading the folders
app.post("/folder",(req,res)=>{
    res.send("upload the folder here")
})


// api for uploading the code snippet 

app.post("/upload-code",(req,res)=>{
    res.send("upload the code here")
})
// for listening
app.listen(9000,()=>{
    console.log("server is running")
    connect()
})
