import mongoose, { Schema }  from "mongoose";
import {Message} from "./message"
const ConversationSchema=new mongoose.Schema({
    Conversation_id:{
        type:String,
        required:true,
        unique:true
    },

    Title:{
        type:String
    },
    CreateAt:{
        type:Date,
        default:Date.now},

    UpdatedAt:{
        type:Date,
        default:Date.now
    },

    message:[{
        type: Schema.Types.ObjectId, ref:"Message"
    }]
})
export const Conversation=mongoose.model("Conversation",ConversationSchema)
