import mongoose from "mongoose";

const users=new mongoose.Schema({
    userid:{
        type:String,
        unique:true,
        required:true
    },

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        unique:true,
        required:true
    },

    password:{
        type:String,
        required:true
    },
    formCompleted:{
        type:Boolean,
        default:false
    }
})
export const usercollection=mongoose.model("users",users)


