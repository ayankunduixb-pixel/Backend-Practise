import express from "express"
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js"
import userRouter from "./routes/user.route.js";
import User from "./models/user.model.js";

const app = express()
app.use(express.json())

app.use("/",userRouter)

const port = process.env.PORT || 3000

app.listen(port, () => {
    connectDB();
    console.log(`Server is started at ${port}`);
})