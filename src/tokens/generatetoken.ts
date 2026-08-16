import jwt from 'jsonwebtoken'
import dotenv from 'dotenv';
dotenv.config()

export const access=(id:string)=>{
return jwt.sign(
    {id},
    process.env.ACCESS_SECRET as string,
    {expiresIn:"15m"}
)
}


export const refresh=(id:string)=>{
    return jwt.sign(
        {id},
        process.env.REFRESH_SECRET as string,
        {expiresIn:"7d"}
    )
    }