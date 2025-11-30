import "dotenv/config"
import express from 'express'
import cors from 'cors'
import { prisma } from "./db/singleton.js"
const app = express()
app.use(cors())
app.use(express.json())

app.get("/health", (req,res)=>{

    res.json({
        msg:"hello world"
    })
})


app.get("/users",async (req,res)=>{
    const users = await prisma.user.findMany()
    res.json({
        users
    })
})



app.post("/user",async (req,res)=>{

    const {username, age} = req.body

    if (!username || !age) {
        res.status(401).json({
            msg:"fields are empty."
        })
        return
    }

    const user = await prisma.user.create({
        data:{
            username,
            age
        }
    })
    res.json({
        user
    })
})

app.delete("/user",async (req,res)=>{

    const { id } = req.body

    if (!id) {
        res.status(401).json({
            msg:"fields are empty."
        })
        return
    }

    const user = await prisma.user.delete({
        where:{
            id
        }
    })
    res.json({
        msg:"doesnt matter, i am not using this."
    })
})

app.listen(3000, ()=>{console.log("Server started at 3000")})