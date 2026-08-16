import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from 'jsonwebtoken';

interface reqtype extends Request{
    id:string
}

export const accessfilter=(req:reqtype,resp:Response,next:NextFunction)=>{
    const access=req.headers.authorization
    const token=access?.split(" ")[1]

    if(!token){
      return  resp.status(400).json({success:false,message:"access token is missing"})
    }
    try{
    const decode=jwt.verify(token,process.env.ACCESS_SECRERT as string) as JwtPayload

    req.id=decode.id
    next()
}catch(err){
    console.log(err)
    return  resp.status(400).json({success:false,message:"access filter failed"})
}
}
