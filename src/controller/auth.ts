import { Request, Response } from "express";
import bcrypt from 'bcrypt'
import crypto from 'crypto'
import { usercollection } from "../schemas/userschema";
import { access, refresh } from "../tokens/generatetoken";
import { tokencollection } from "../schemas/tokenschema";

interface restype{
    userid:string,
    name:string,
    email:string,
    password:string
}


export const registeruser=async(req:Request,resp:Response)=>{
const {name,email,password}=req.body as {
    name:string,
    email:string,
    password:string
}

if(!name || !email || !password){
    return resp.status(400).json({success:false,message:"no fields recived"})
}
const id=crypto.randomInt(10,100)
const userid=name + "_" + id
const hash=await bcrypt.hash(password,11)
try{
await  usercollection.create({userid,name,email,password:hash})
return resp.status(200).json({success:true,message:"User registered"})
}catch(err){
    return resp.status(200).json({success:false,message:"registration failed"})
}
}


export const loginuser=async(req:Request,resp:Response)=>{
    const {email,password}=req.body as {
        email:string,
        password:string
    }

    if(!email || !password){
        return resp.status(400).json({success:false,message:"no fields recived"})
    }
    const res=await usercollection.findOne<restype>({email:email})
    if(!res){
        return resp.status(400).json({success:false,message:"email is not registered"})
    }
    const compare=await bcrypt.compare(password,res.password)
    if(!compare){
        return resp.status(400).json({success:false,message:"Incorrect password"})
    }
    const id=res.userid
  let acctoken:string=access(id)
  let refreshtoken:string | undefined
try{
  const tokres=await tokencollection.findOne({userid:id})
  if(!tokres){
    refreshtoken=refresh(id)
    const tokenid=crypto.randomUUID()
    await tokencollection.create({token_id:tokenid,userid:id,token:refreshtoken,added_at:Date.now(),expired_at:new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 )})
}
const now=Date.now()
const expireddate=tokres?.expired_at
console.log(expireddate)

if(!expireddate || now > expireddate.getTime()){
refreshtoken=refresh(id)
await tokencollection.updateOne({userid:id},{$set:{token:refreshtoken,added_at:Date.now(),expired_at:new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)}})
}else{
refreshtoken=tokres?.token
}
 resp.cookie("refresh",refreshtoken,{
    httpOnly:true,
    sameSite:"lax",
    secure:true,
    path:"/"
 })
 return resp.status(200).json({success:true,message:"Login success",access:acctoken})
}catch(err){
    resp.status(400).json({success:false,message:"login failed"})
}
}