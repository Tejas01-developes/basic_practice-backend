import mongoose from "mongoose";

const formschema=new mongoose.Schema({
formid:{
    type:String,
    required:true,
    unique:true
},
phoneno:{
    type:Number,
    required:true,
    unique:true,
},
linkedinid:{
    type:String,
    required:true,
    unique:true
},
instaid:{
    type:String,
    required:true,
    unique:true
},
salary:{
    type:String,
    required:true
}
})

export const formcollection=mongoose.model("formdata",formschema)