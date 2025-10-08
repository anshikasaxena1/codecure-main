import mongoose from "mongoose"
import { Conversation } from "./Conversation"
const UserSchema=new mongoose.Schema({
userId:{
        type:String,
        required:true,
        unique:true
},
 username:{
    type:String,
    required:true,
    unique:true
},
email:{
    type:String,
    required:true
},
password:{
    type:String,
    required:true,
    unique:true
},
createAt:{
    type: Date,
    default: Date.now
},

conversation:[
    {
        type:mongoose.Schema.Types.ObjectId,ref:"Conversation"
    }
]


})
export const User=mongoose.model("User",UserSchema)