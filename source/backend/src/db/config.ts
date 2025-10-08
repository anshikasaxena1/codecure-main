import mongoose from "mongoose";
const url = 'mongodb://localhost:27017/CodeCure';
export async function connect(){
    try{
    const conn=await mongoose.connect(url)
    if(!conn){
        return console.log("something went wrong")
    }

    console.log("connection successful")
}
catch(err){
    console.log(err)
}
}
