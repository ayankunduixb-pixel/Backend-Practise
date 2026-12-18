import { Router } from "express";
import express from "express"

let userRouter = express(Router());

userRouter.get("/",(req,res) => {
    res.send("hello");
})

userRouter.post("/create",async (req,res) => {
    try{
        let {name,age,email,userName} = req.body;
        const newUser = await User.create({
            name,
            age,
            email,
            userName
        })

        return res.status(201).json({
            message: "User created successfully"
        })

    } catch(error){
        return res.status(400).json({message:"error"})
    }
})

userRouter.get("/read",async(req,res) => {
    try{
        const users = await User.find()
        return res.status(200).json(users)
    } catch(error){
        return res.status(400).json({message:"user not found"})
    }
})

userRouter.get("/read/:userName",async(req,res) => {
    try{
        const users = await User.findOne({userName:req.params.userName})
        return res.status(200).json(users)
    } catch(error){
        return res.status(400).json({message:"user not found"})
    }
})

export default userRouter;