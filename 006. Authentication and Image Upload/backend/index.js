import express from "express"
import dotenv from "dotenv"
dotenv.config();
import connectDB from "./config/db.js";
import authRouter from "./Routes/auth.routes.js";
import cookieParser from "cookie-parser";

let app = express()
let port = process.env.PORT || 3000

app.use(express.json())
app.use(cookieParser())

app.use("/api",authRouter)

app.get("/",(req,res) => {
    res.send("Hello");
})

app.listen(port, () => {
    connectDB();
    console.log(`Server is started at ${port}`);
})