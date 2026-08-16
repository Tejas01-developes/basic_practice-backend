import {Request, Response } from "express";
import jwt, { JwtPayload } from 'jsonwebtoken';
import { access } from "./generatetoken";


export const refreshfilter=(req:Request,resp:Response)=>{
    const accesss=req.headers.authorization
    const token=accesss?.split(" ")[1]

    if(!token){
      return  resp.status(400).json({success:false,message:"access token is missing"})
    }
    try{
const decode=jwt.verify(token,process.env.REFRESH_SECRET as string) as JwtPayload
const accesstoken=access({id:decode.id as any})
return  resp.status(200).json({success:true,access:accesstoken})
}catch(err){
    console.log(err)
    return  resp.status(400).json({success:false,message:"access filter failed"})
}
}

