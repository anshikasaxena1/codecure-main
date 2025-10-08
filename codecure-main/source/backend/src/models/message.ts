import mongoose from "mongoose";
const MessageSchema=new mongoose.Schema({
    MessageId:{type:String,required:true,unique:true},
    content:{type:String},
    FileName:{type:String},
    folderPath:{Type:String},
    CreateAt:{
        type:Date,
        default:Date.now()
    },
    Role:{type:String,enum:['User','bot']},
    


})
export const Message=mongoose.model("Message",MessageSchema)