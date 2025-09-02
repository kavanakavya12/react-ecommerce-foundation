import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./config/db.js"
dotenv.config({ path: '../.env' })
connectDB()
const port = process.env.PORT || 5001

const app = express()
//middlewares
app.use(cors())
app.use(express.json())

app.get('/',(req,res)=>{
    res.send("Server is running succesfully")
})

app.listen(port,()=>{
    console.log(`Server is running on ${port}`);
})