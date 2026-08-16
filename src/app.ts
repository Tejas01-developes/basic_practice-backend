import express from 'express'
import dbconnection from './connection/dbconnection'
import route from './routes/authroutes'
import cookieParser from 'cookie-parser'
import cors from 'cors'

const app=express()

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:3000",
    methods:["GET","POST","PUT","DELETE","OPTIONS"],
    allowedHeaders:["Content-Type","Authorization"],
    credentials:true,
}))
app.use("/apis",route)




app.listen(4000,async()=>{
    await dbconnection.connect()
    console.log("Server started on the port 4000")
})